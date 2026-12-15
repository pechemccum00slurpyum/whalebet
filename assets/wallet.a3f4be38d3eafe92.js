/* Minimal QR Code encoder: byte mode, error correction M, versions 1-10 (up to 213 bytes). Returns an array of rows of booleans. */
function wbQR(text) {
  'use strict';
  var data = Array.prototype.slice.call(new TextEncoder().encode(text));
  var ECC = [10, 16, 26, 18, 24, 16, 18, 22, 22, 26], NB = [1, 1, 1, 2, 2, 4, 4, 4, 5, 5];
  function raw(v) { var r = (16 * v + 128) * v + 64; if (v >= 2) { var n = Math.floor(v / 7) + 2; r -= (25 * n - 10) * n - 55; if (v >= 7) r -= 36; } return r; }
  var ver = 1;
  for (;; ver++) {
    if (ver > 10) throw new RangeError('text too long');
    var cap = Math.floor(raw(ver) / 8) - ECC[ver - 1] * NB[ver - 1];
    if (4 + (ver < 10 ? 8 : 16) + data.length * 8 <= cap * 8) break;
  }
  var bits = [];
  function put(val, len) { for (var i = len - 1; i >= 0; i--) bits.push((val >>> i) & 1); }
  put(4, 4); put(data.length, ver < 10 ? 8 : 16); data.forEach(function (b) { put(b, 8); });
  var capBits = (Math.floor(raw(ver) / 8) - ECC[ver - 1] * NB[ver - 1]) * 8;
  put(0, Math.min(4, capBits - bits.length)); while (bits.length % 8) bits.push(0);
  for (var pad = 0xEC; bits.length < capBits; pad ^= 0xEC ^ 0x11) put(pad, 8);
  var bytes = []; for (var i = 0; i < bits.length; i += 8) { var b = 0; for (var j = 0; j < 8; j++) b = (b << 1) | bits[i + j]; bytes.push(b); }
  /* Reed-Solomon over GF(256), polynomial 0x11D */
  function mul(x, y) { var z = 0; for (var i = 7; i >= 0; i--) { z = (z << 1) ^ ((z >>> 7) * 0x11D); z ^= ((y >>> i) & 1) * x; } return z; }
  function rsGen(d) { var r = []; for (var i = 0; i < d - 1; i++) r.push(0); r.push(1); var root = 1; for (i = 0; i < d; i++) { for (var j = 0; j < r.length; j++) { r[j] = mul(r[j], root); if (j + 1 < r.length) r[j] ^= r[j + 1]; } root = mul(root, 2); } return r; }
  function rsRem(dat, gen) { var r = gen.map(function () { return 0; }); dat.forEach(function (b) { var f = b ^ r.shift(); r.push(0); gen.forEach(function (c, i) { r[i] ^= mul(c, f); }); }); return r; }
  var nb = NB[ver - 1], el = ECC[ver - 1], rc = Math.floor(raw(ver) / 8), ns = nb - rc % nb, sl = Math.floor(rc / nb), gen = rsGen(el), blocks = [], k = 0;
  for (i = 0; i < nb; i++) { var d = bytes.slice(k, k + sl - el + (i < ns ? 0 : 1)); k += d.length; var e = rsRem(d, gen); if (i < ns) d.push(0); blocks.push(d.concat(e)); }
  var out = []; for (i = 0; i < blocks[0].length; i++) blocks.forEach(function (bl, j) { if (i !== sl - el || j >= ns) out.push(bl[i]); });
  /* matrix */
  var size = ver * 4 + 17, m = [], fn = [];
  for (i = 0; i < size; i++) { m.push(new Array(size).fill(false)); fn.push(new Array(size).fill(false)); }
  function setF(x, y, dark) { m[y][x] = dark; fn[y][x] = true; }
  for (i = 0; i < size; i++) { setF(6, i, i % 2 === 0); setF(i, 6, i % 2 === 0); }
  function finder(cx, cy) { for (var dy = -4; dy <= 4; dy++) for (var dx = -4; dx <= 4; dx++) { var dist = Math.max(Math.abs(dx), Math.abs(dy)), x = cx + dx, y = cy + dy; if (x >= 0 && x < size && y >= 0 && y < size) setF(x, y, dist !== 2 && dist !== 4); } }
  finder(3, 3); finder(size - 4, 3); finder(3, size - 4);
  var al = []; if (ver > 1) { var na = Math.floor(ver / 7) + 2, step = Math.ceil((ver * 4 + 4) / (na * 2 - 2)) * 2; al = [6]; for (var pos = size - 7; al.length < na; pos -= step) al.splice(1, 0, pos); }
  al.forEach(function (ax, a) { al.forEach(function (ay, b) { if ((a === 0 && b === 0) || (a === 0 && b === al.length - 1) || (a === al.length - 1 && b === 0)) return; for (var dy = -2; dy <= 2; dy++) for (var dx = -2; dx <= 2; dx++) setF(ax + dx, ay + dy, Math.max(Math.abs(dx), Math.abs(dy)) !== 1); }); });
  function format(mask) {
    var dta = mask, rem = dta; for (var i = 0; i < 10; i++) rem = (rem << 1) ^ ((rem >>> 9) * 0x537);
    var bt = ((dta << 10) | rem) ^ 0x5412; function bit(n) { return ((bt >>> n) & 1) !== 0; }
    for (i = 0; i <= 5; i++) setF(8, i, bit(i)); setF(8, 7, bit(6)); setF(8, 8, bit(7)); setF(7, 8, bit(8)); for (i = 9; i < 15; i++) setF(14 - i, 8, bit(i));
    for (i = 0; i < 8; i++) setF(size - 1 - i, 8, bit(i)); for (i = 8; i < 15; i++) setF(8, size - 15 + i, bit(i)); setF(8, size - 8, true);
  }
  format(0);
  if (ver >= 7) { var rem = ver; for (i = 0; i < 12; i++) rem = (rem << 1) ^ ((rem >>> 11) * 0x1F25); var vb = (ver << 12) | rem; for (i = 0; i < 18; i++) { var c = ((vb >>> i) & 1) !== 0, a2 = size - 11 + i % 3, b2 = Math.floor(i / 3); setF(a2, b2, c); setF(b2, a2, c); } }
  var n = 0;
  for (var right = size - 1; right >= 1; right -= 2) { if (right === 6) right = 5; for (var vert = 0; vert < size; vert++) for (j = 0; j < 2; j++) { var x = right - j, up = ((right + 1) & 2) === 0, y = up ? size - 1 - vert : vert; if (!fn[y][x] && n < out.length * 8) { m[y][x] = ((out[n >>> 3] >>> (7 - (n & 7))) & 1) !== 0; n++; } } }
  var MASK = [function (x, y) { return (x + y) % 2 === 0; }, function (x, y) { return y % 2 === 0; }, function (x) { return x % 3 === 0; }, function (x, y) { return (x + y) % 3 === 0; },
    function (x, y) { return (Math.floor(x / 3) + Math.floor(y / 2)) % 2 === 0; }, function (x, y) { return x * y % 2 + x * y % 3 === 0; }, function (x, y) { return (x * y % 2 + x * y % 3) % 2 === 0; }, function (x, y) { return ((x + y) % 2 + x * y % 3) % 2 === 0; }];
  function apply(mask) { for (var y = 0; y < size; y++) for (var x = 0; x < size; x++) if (!fn[y][x] && MASK[mask](x, y)) m[y][x] = !m[y][x]; }
  function penalty() {
    var p = 0, y, x, run, dark = 0;
    for (y = 0; y < size; y++) { run = 1; for (x = 1; x < size; x++) { if (m[y][x] === m[y][x - 1]) { run++; if (run === 5) p += 3; else if (run > 5) p++; } else run = 1; } }
    for (x = 0; x < size; x++) { run = 1; for (y = 1; y < size; y++) { if (m[y][x] === m[y - 1][x]) { run++; if (run === 5) p += 3; else if (run > 5) p++; } else run = 1; } }
    for (y = 0; y < size - 1; y++) for (x = 0; x < size - 1; x++) if (m[y][x] === m[y][x + 1] && m[y][x] === m[y + 1][x] && m[y][x] === m[y + 1][x + 1]) p += 3;
    for (y = 0; y < size; y++) for (x = 0; x < size; x++) if (m[y][x]) dark++;
    p += Math.floor(Math.abs(dark * 20 - size * size * 10) / (size * size)) * 10; return p;
  }
  var best = 0, bp = Infinity;
  for (var mk = 0; mk < 8; mk++) { apply(mk); format(mk); var pn = penalty(); if (pn < bp) { bp = pn; best = mk; } apply(mk); }
  apply(best); format(best);
  return m;
}
if (typeof module !== 'undefined') module.exports = wbQR;

/* v97 wallet: Deposit / Withdraw / Vault. Crypto and Cash are separate; crypto first, then network, then address, step by step. */
(function () {
  'use strict';
  var dialog = document.getElementById('wb-cashier');
  if (!dialog || !dialog.showModal) return;
  var doc = document, root = doc.documentElement;
  function es() { return (root.lang || '').indexOf('es') === 0; }
  function T(en, sp) { return es() ? sp : en; }
  function get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function put(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  function el(tag, cls, text) { var e = doc.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
  function add(p) { for (var i = 1; i < arguments.length; i++) if (arguments[i]) p.appendChild(arguments[i]); return p; }
  function attr(e, o) { for (var k in o) e.setAttribute(k, o[k]); return e; }
  var NS = 'http://www.w3.org/2000/svg';
  function icon(d, cls) {
    var s = doc.createElementNS(NS, 'svg'); attr(s, { viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', 'stroke-width': '2', 'stroke-linecap': 'round', 'stroke-linejoin': 'round', 'aria-hidden': 'true' });
    if (cls) s.setAttribute('class', cls);
    d.split('|').forEach(function (p) { var n = doc.createElementNS(NS, 'path'); n.setAttribute('d', p); s.appendChild(n); }); return s;
  }
  var I = { chev: 'm6 9 6 6 6-6', check: 'M20 6 9 17l-5-5', copy: 'M9 9h10v10H9z|M5 15V5h10', search: 'm21 21-4.3-4.3|M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14z', lock: 'M6 11h12v9H6z|M8 11V8a4 4 0 0 1 8 0v3',
    coins: 'M12 6c4.4 0 8 1.1 8 2.5S16.4 11 12 11 4 9.9 4 8.5 7.6 6 12 6z|M4 8.5v4C4 13.9 7.6 15 12 15s8-1.1 8-2.5v-4|M4 12.5v4C4 17.9 7.6 19 12 19s8-1.1 8-2.5v-4',
    card: 'M3 6h18v12H3z|M3 10h18', bank: 'M3 10 12 4l9 6|M5 10v8|M10 10v8|M14 10v8|M19 10v8|M3 20h18', pay: 'M7 4h10v16H7z|M11 17h2', swap: 'M7 7h13l-3-3|M17 17H4l3 3', alert: 'M12 9v4|M12 17h.01|M10.3 3.9 2.4 18a2 2 0 0 0 1.7 3h15.8a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z', wallet: 'M4 7h14a2 2 0 0 1 2 2v9H4z|M4 7V6a2 2 0 0 1 2-2h10|M16 13h.01', down: 'M12 3v12|m7 10 5 5 5-5|M5 21h14', up: 'M12 21V9|m7 14 5-5 5 5|M5 3h14', gift: 'M20 12v9H4v-9|M2 7h20v5H2z|M12 22V7|M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z|M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z', cash: 'M2 6h20v12H2z|M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z|M6 12h.01|M18 12h.01', buy: 'M4 7h16v10H4z|M4 11h16|M8 15h2', vault: 'M5 11h14v9H5z|M8 11V8a4 4 0 0 1 8 0v3|M12 15v2' };

  /* ---------- data ---------- */
  var RATE = { USDT: 1, USDC: 1, BTC: 85000, ETH: 3000, BNB: 650, DOGE: 0.16, LTC: 85, TRX: 0.25, SOL: 0, XRP: 0, BCH: 0, DASH: 0, XLM: 0, XMR: 0, ZEC: 0 };
  var HELD = { USDT: 250, USDC: 75, BTC: 0.0015, ETH: 0.035, BNB: 0.18, DOGE: 240, LTC: 1.2, TRX: 125.5 };
  var ICONS = { USDT: 1, USDC: 1, BTC: 1, ETH: 1, BNB: 1, DOGE: 1, LTC: 1, TRX: 1, BCH: 1, DASH: 1, XLM: 1, XMR: 1, ZEC: 1 };
  var TINT = { SOL: '#9b6bff', XRP: '#9aa7b8' };
  var COINS = [
    { c: 'BTC', n: 'Bitcoin', g: 1, nets: [['Bitcoin', 'BTC', 'btc']] },
    { c: 'ETH', n: 'Ethereum', g: 1, nets: [['Ethereum', 'ERC20', 'evm'], ['Arbitrum One', 'ARB', 'evm'], ['Optimism', 'OP', 'evm'], ['Base', 'BASE', 'evm']] },
    { c: 'USDT', n: 'Tether', g: 1, nets: [['Tron', 'TRC20', 'tron'], ['Ethereum', 'ERC20', 'evm'], ['BNB Smart Chain', 'BEP20', 'evm'], ['Solana', 'SPL', 'sol'], ['Polygon', 'POLYGON', 'evm']] },
    { c: 'USDC', n: 'USD Coin', g: 1, nets: [['Ethereum', 'ERC20', 'evm'], ['Solana', 'SPL', 'sol'], ['Polygon', 'POLYGON', 'evm'], ['Base', 'BASE', 'evm']] },
    { c: 'LTC', n: 'Litecoin', g: 1, nets: [['Litecoin', 'LTC', 'ltc']] },
    { c: 'SOL', n: 'Solana', g: 1, nets: [['Solana', 'SOL', 'sol']] },
    { c: 'DOGE', n: 'Dogecoin', g: 2, nets: [['Dogecoin', 'DOGE', 'doge']] },
    { c: 'XRP', n: 'XRP', g: 2, nets: [['XRP Ledger', 'XRPL', 'xrp']] },
    { c: 'BNB', n: 'BNB', g: 2, nets: [['BNB Smart Chain', 'BEP20', 'evm']] },
    { c: 'TRX', n: 'TRON', g: 2, nets: [['Tron', 'TRC20', 'tron']] },
    { c: 'BCH', n: 'Bitcoin Cash', g: 3, nets: [['Bitcoin Cash', 'BCH', 'bch']] },
    { c: 'DASH', n: 'Dash', g: 3, nets: [['Dash', 'DASH', 'dash']] },
    { c: 'XLM', n: 'Stellar', g: 3, nets: [['Stellar', 'XLM', 'xlm']] },
    { c: 'XMR', n: 'Monero', g: 3, nets: [['Monero', 'XMR', 'xmr']] },
    { c: 'ZEC', n: 'Zcash', g: 3, nets: [['Zcash', 'ZEC', 'zec']] }];
  var BY = {}; COINS.forEach(function (c) { BY[c.c] = c; });
  var FIATS = [['USD', '$'], ['EUR', '€'], ['GBP', '£'], ['CAD', 'C$'], ['AUD', 'A$'], ['BRL', 'R$'], ['TRY', '₺'], ['INR', '₹'], ['NGN', '₦']];
  var WD_METHODS = [['Bank transfer', 'Transferencia bancaria', 'bank'], ['Card', 'Tarjeta', 'card'], ['Swapped', 'Swapped', 'swap']];
  var METHODS = [['Card', 'Tarjeta', 'card'], ['Apple Pay', 'Apple Pay', 'pay'], ['Google Pay', 'Google Pay', 'pay'], ['Bank transfer', 'Transferencia bancaria', 'bank'], ['Swapped', 'Swapped', 'swap']];

  function vaultOf(c) { return window.wbVault ? window.wbVault.amount(c) : 0; }
  /* in the wallet, not in the vault (the app's USDT balance already excludes the vault) */
  function held(c) { if (c === 'USDT' && typeof window.wbUSDT === 'function') { var v = window.wbUSDT(); if (v != null && isFinite(v)) return v; } return Math.max(0, (HELD[c] || 0) - vaultOf(c)); }
  function amt(v, c) { var d = v >= 1000 ? 2 : v >= 1 ? 2 : 4; if (c === 'BTC' || c === 'ETH') d = 4; return v === 0 ? '0' : v.toLocaleString(undefined, { maximumFractionDigits: d }); }
  var FX = window.wbFiat || { code: 'USD', rate: function (c) { return c === 'USD' ? 1 : NaN; }, fmt: function (v) { return '$' + v.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 }); } };
  function usd(v) { return FX.fmt(v); }

  /* Placeholder addresses until the payment provider issues real ones: same shape as the real thing, stable per coin and network. */
  function rng(seed) { var h = 2166136261; for (var i = 0; i < seed.length; i++) { h ^= seed.charCodeAt(i); h = Math.imul(h, 16777619); } return function () { h ^= h << 13; h ^= h >>> 17; h ^= h << 5; return (h >>> 0) / 4294967296; }; }
  var B58 = '123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz', B32 = 'qpzry9x8gf2tvdw0s3jn54khce6mua7l', HEX = '0123456789abcdef', XB = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ234567';
  function pick(r, set, n) { var s = ''; for (var i = 0; i < n; i++) s += set[Math.floor(r() * set.length)]; return s; }
  function address(type, seed) {
    var r = rng('wb|' + seed);
    switch (type) {
      case 'btc': return 'bc1q' + pick(r, B32, 38); case 'ltc': return 'ltc1q' + pick(r, B32, 38); case 'evm': return '0x' + pick(r, HEX, 40);
      case 'tron': return 'T' + pick(r, B58, 33); case 'sol': return pick(r, B58, 44); case 'doge': return 'D' + pick(r, B58, 33); case 'xrp': return 'r' + pick(r, B58, 33);
      case 'bch': return 'bitcoincash:q' + pick(r, B32, 41); case 'dash': return 'X' + pick(r, B58, 33); case 'xlm': return 'G' + pick(r, XB, 55);
      case 'xmr': return '4' + pick(r, B58, 94); default: return 't1' + pick(r, B58, 33);
    }
  }

  /* ---------- shell ---------- */
  var TABS = [['deposit', 'Deposit', 'Depositar', 'down'], ['withdraw', 'Withdraw', 'Retirar', 'up'], ['vault', 'Vault', 'Bóveda', 'vault']];
  var S = { tab: 'deposit',
    deposit: { mode: 'crypto', coin: null, net: null, open: true, q: '', fiat: null, method: null, amount: '' },
    withdraw: { mode: 'crypto', coin: null, net: null, open: true, q: '', addr: '', amount: '', fiat: null, method: null, holder: '', iban: '' },
    vault: { dir: 'in', coin: null, open: true, q: '', amount: '', msg: null } };
  var opener = null, panes = {}, tabBtns = {}, sectionTitle = null;

  function build() {
    dialog.textContent = '';
    dialog.className = 'wb-cashier wb-cashier-old wb-cx';
    attr(dialog, { 'aria-labelledby': 'wb-cashier-title' });
    var shell = el('div', 'cx-shell'), rail = el('aside', 'cx-rail');
    var h = el('h2', 'cx-title'); h.id = 'wb-cashier-title'; add(h, icon(I.wallet), el('span', null, T('Wallet', 'Cartera')));
    var nav = attr(el('div', 'cx-tabs'), { role: 'tablist', 'aria-label': T('Wallet sections', 'Secciones de la cartera') });
    TABS.forEach(function (t) {
      var b = attr(el('button', 'cx-tab'), { type: 'button', role: 'tab', 'data-wallet-tab': t[0], 'aria-selected': 'false', id: 'cx-tab-' + t[0], 'aria-controls': 'cx-pane-' + t[0] }); add(b, icon(I[t[3]]), el('span', null, T(t[1], t[2])));
      tabBtns[t[0]] = b; nav.appendChild(b);
    });
    add(rail, h, nav);
    var close = attr(el('button', 'wb-cashier-close cx-close'), { type: 'button', 'data-wallet-close': '', 'aria-label': T('Close wallet', 'Cerrar cartera') });
    close.appendChild(icon('M18 6 6 18|M6 6l12 12'));
    var mh = el('header', 'cx-mhead'); sectionTitle = el('h3', 'cx-section'); add(mh, sectionTitle, el('span', 'cx-brand-m', T('Wallet', 'Cartera')), close);
    var body = el('div', 'wb-cashier-body cx-body'); body.setAttribute('data-modal-scroll', ''); /* the site's modal lock only lets wheel and touch scrolling through inside [data-modal-scroll] */
    TABS.forEach(function (t) { var p = attr(el('section', 'cx-pane'), { role: 'tabpanel', id: 'cx-pane-' + t[0], 'aria-labelledby': 'cx-tab-' + t[0], 'data-wallet-pane': t[0], hidden: '' }); panes[t[0]] = p; body.appendChild(p); });
    add(shell, rail, mh, body); dialog.appendChild(shell);
  }

  function select(key, focusTab) {
    if (!panes[key]) return; S.tab = key;
    TABS.forEach(function (t) { if (t[0] === key && sectionTitle) sectionTitle.textContent = T(t[1], t[2]); });
    TABS.forEach(function (t) { var on = t[0] === key; tabBtns[t[0]].setAttribute('aria-selected', String(on)); tabBtns[t[0]].tabIndex = on ? 0 : -1; panes[t[0]].hidden = !on; });
    drawPane(key); var body = dialog.querySelector('.cx-body'); if (body) body.scrollTop = 0; if (focusTab) tabBtns[key].focus();
  }
  function drawPane(key) {
    var p = panes[key]; p.textContent = '';
    if (key === 'deposit') drawDeposit(p); else if (key === 'withdraw') drawWithdraw(p); else drawVault(p);
  }

  /* ---------- pieces ---------- */
  function coinIcon(c, size) {
    var w = el('span', 'cx-coin'); if (size) w.style.setProperty('--cx-coin', size + 'px');
    if (ICONS[c]) { var i = attr(doc.createElement('img'), { src: 'assets/coin-' + c.toLowerCase() + '.svg', alt: '', width: size || 28, height: size || 28 }); w.appendChild(i); }
    else { w.classList.add('cx-coin-glyph'); w.style.setProperty('--cx-tint', TINT[c] || '#7f91ab'); w.textContent = c.charAt(0); }
    return w;
  }
  function segmented(label, items, current, on) {
    var g = attr(el('div', 'cx-seg'), { role: 'group', 'aria-label': label });
    items.forEach(function (it) {
      var b = attr(el('button', 'cx-seg-btn'), { type: 'button', 'aria-pressed': String(it[0] === current) });
      add(b, it[2] ? icon(it[2]) : null, el('span', null, it[1])); b.addEventListener('click', function () { on(it[0]); }); g.appendChild(b);
    });
    return g;
  }
  /* what was drawn last time, so only something new animates */
  var SEEN = {};
  /* steps: each is {title, state:'open'|'locked'|'done', body:Node, hint, aside} */
  function stepper(list, scope) {
    var ol = el('ol', 'cx-steps');
    list.forEach(function (s, i) {
      var li = attr(el('li', 'cx-step'), { 'data-state': s.state });
      var mark = el('span', 'cx-num'); if (s.state === 'done') mark.appendChild(icon(I.check)); else mark.textContent = String(i + 1);
      var main = el('div', 'cx-step-main'), top = el('div', 'cx-step-top');
      add(top, el('h3', 'cx-step-title', s.title)); if (s.aside) top.appendChild(s.aside);
      var content = el('div', 'cx-step-body'), inner = el('div', 'cx-step-inner');
      var unlocked = s.state !== 'locked', was = SEEN[scope + i]; SEEN[scope + i] = unlocked; if (unlocked && was === false) inner.classList.add('cx-enter');
      if (s.state === 'locked') { var lk = el('p', 'cx-locked'); add(lk, icon(I.lock), el('span', null, s.hint)); inner.appendChild(lk); }
      else inner.appendChild(s.body);
      content.appendChild(inner); add(main, top, content); add(li, mark, main); ol.appendChild(li);
    });
    return ol;
  }
  function total() { var t = 0; COINS.forEach(function (c) { t += held(c.c) * RATE[c.c]; }); return t; }
  function vaultTotal() { var t = 0; COINS.forEach(function (c) { t += vaultOf(c.c) * RATE[c.c]; }); return t; }
  function balanceCard(kind) {
    var c = el('div', 'cx-balance'), l = el('div', 'cx-balance-l'), ic = el('span', 'cx-balance-ic'); ic.appendChild(icon(I.wallet));
    add(l, ic, (function () { var d = el('div'); add(d, el('small', null, kind === 'withdraw' ? T('Available to withdraw', 'Disponible para retirar') : T('Your balance', 'Tu saldo')), el('strong', null, usd(total()))); return d; })());
    var stack = el('div', 'cx-balance-coins'); ['USDT', 'USDC', 'BTC', 'ETH'].forEach(function (k) { stack.appendChild(coinIcon(k, 24)); });
    add(c, l, stack); return c;
  }

  /* ---------- crypto picker: one scrollable list, no popups ---------- */
  /* opts: { scope, balance(code) → number | null, zero: show the hide-zero switch, vault: use vault balances } */
  function coinPicker(st, opts, redraw) {
    var wrap = el('div', 'cx-chooser');
    function pick(c) { st.coin = c; var nets = BY[c].nets; if ('net' in st) st.net = nets.length === 1 ? nets[0][1] : null; st.open = false; st.q = ''; if (st.msg) st.msg = null; S.scrollTo = true; redraw(true); }
    if (st.coin && !st.open) {
      var c = BY[st.coin], sum = el('div', 'cx-chosen');
      var info = el('span', 'cx-chosen-n'); add(info, el('strong', null, c.n), el('small', null, c.c));
      var ch = attr(el('button', 'cx-link'), { type: 'button' }); ch.textContent = T('Change', 'Cambiar'); ch.addEventListener('click', function () { st.open = true; redraw(); });
      add(sum, coinIcon(c.c, 36), info, ch); wrap.appendChild(sum); return wrap;
    }
    var bar = el('div', 'cx-toolbar'), f = el('label', 'cx-search'), inp = attr(el('input'), { type: 'search', placeholder: T('Search crypto', 'Buscar cripto'), 'aria-label': T('Search crypto', 'Buscar cripto'), autocomplete: 'off' });
    inp.value = st.q; add(f, icon(I.search), inp); bar.appendChild(f);
    var box = el('div', 'cx-scroll'), fill = function () {
      box.textContent = '';
      var hide = opts.zero && get('wb.wallet.hidezero') !== '0', q = st.q.trim().toLowerCase(), n = 0, ul = attr(el('ul', 'cx-list'), { role: 'list' });
      [[1, T('Popular', 'Populares')], [2, T('More popular', 'Más populares')], [3, T('All cryptos', 'Todas las criptos')]].forEach(function (g) {
        var items = COINS.filter(function (c) {
          if (c.g !== g[0]) return false;
          if (hide && opts.balance(c.c) <= 0) return false;
          return !q || c.c.toLowerCase().indexOf(q) >= 0 || c.n.toLowerCase().indexOf(q) >= 0;
        });
        if (!items.length) return;
        var sec = el('li', 'cx-sec', g[1]); sec.setAttribute('role', 'presentation'); ul.appendChild(sec);
        items.forEach(function (c) {
          n++; var li = el('li'), b = attr(el('button', 'cx-row'), { type: 'button', 'aria-pressed': String(st.coin === c.c), 'data-coin': c.c });
          var nm = el('span', 'cx-row-n'); add(nm, el('strong', null, c.n), el('small', null, c.c));
          var right = null;
          if (opts.balance) { var v = opts.balance(c.c); right = el('span', 'cx-row-r'); add(right, el('strong', null, amt(v, c.c)), el('small', null, usd(v * RATE[c.c]))); }
          else { right = el('span', 'cx-row-r'); right.appendChild(el('small', null, c.nets.length > 1 ? c.nets.length + T(' networks', ' redes') : c.nets[0][1])); }
          add(b, coinIcon(c.c, 32), nm, right, st.coin === c.c ? icon(I.check, 'cx-row-tick') : null);
          b.addEventListener('click', function () { pick(c.c); }); li.appendChild(b); ul.appendChild(li);
        });
      });
      if (!n) box.appendChild(el('p', 'cx-none', T('No crypto found.', 'No se encontró ninguna cripto.'))); else box.appendChild(ul);
    };
    if (opts.zero) bar.appendChild(zeroSwitch(fill));
    inp.addEventListener('input', function () { st.q = inp.value; fill(); });
    fill(); add(wrap, bar, box);
    if (st.focusSearch) { st.focusSearch = false; setTimeout(function () { inp.focus({ preventScroll: true }); }, 30); }
    return wrap;
  }
  function zeroSwitch(onChange) {
    var l = el('label', 'cx-switch'), b = attr(el('button', 'cx-toggle'), { type: 'button', role: 'switch', 'aria-checked': String(get('wb.wallet.hidezero') !== '0') });
    b.appendChild(el('i'));
    b.addEventListener('click', function () { var on = b.getAttribute('aria-checked') !== 'true'; put('wb.wallet.hidezero', on ? '1' : '0'); b.setAttribute('aria-checked', String(on)); onChange(); });
    add(l, el('span', null, T('Hide zero balances', 'Ocultar saldos en cero')), b); return l;
  }

  function networks(st, redraw) {
    var list = el('div', 'cx-nets'), c = BY[st.coin];
    c.nets.forEach(function (n) {
      var b = attr(el('button', 'cx-net'), { type: 'button', 'aria-pressed': String(st.net === n[1]) });
      add(b, el('strong', null, n[0]), el('span', 'cx-tag', n[1])); b.addEventListener('click', function () { st.net = n[1]; S.scrollTo = true; redraw(true); }); list.appendChild(b);
    });
    return list;
  }

  function reveal() {
    var body = dialog.querySelector('.cx-body'), pane = body && body.querySelector('.cx-pane:not([hidden])'); if (!pane) return;
    var open = pane.querySelectorAll('.cx-step[data-state=open]'), last = open[open.length - 1]; if (!last || !S.scrollTo) return; S.scrollTo = false;
    var b = body.getBoundingClientRect(), r = last.getBoundingClientRect();
    if (r.bottom > b.bottom - 12 || r.top < b.top) body.scrollTo({ top: body.scrollTop + (r.top - b.top) - 12, behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' });
  }
  /* ---------- QR ---------- */
  function qrNode(text) {
    var box = el('div', 'cx-qr'), m;
    try { m = window.wbQR(text); } catch (e) { return box; }
    var n = m.length, q = 3, s = doc.createElementNS(NS, 'svg'); attr(s, { viewBox: '0 0 ' + (n + q * 2) + ' ' + (n + q * 2), role: 'img', 'aria-label': T('QR code of the deposit address', 'Código QR de la dirección de depósito'), 'shape-rendering': 'crispEdges' });
    var bg = doc.createElementNS(NS, 'rect'); attr(bg, { width: n + q * 2, height: n + q * 2, fill: '#fff' }); s.appendChild(bg);
    var d = '', y, x; for (y = 0; y < n; y++) { x = 0; while (x < n) { if (m[y][x]) { var st = x; while (x < n && m[y][x]) x++; d += 'M' + (st + q) + ' ' + (y + q) + 'h' + (x - st) + 'v1h-' + (x - st) + 'z'; } else x++; } }
    var p = doc.createElementNS(NS, 'path'); attr(p, { d: d, fill: '#0b1020' }); s.appendChild(p); box.appendChild(s); return box;
  }
  function copyBtn(getText) {
    var b = attr(el('button', 'cx-copy'), { type: 'button', 'aria-label': T('Copy address', 'Copiar dirección') }), t;
    b.appendChild(icon(I.copy));
    b.addEventListener('click', function () {
      var v = getText(), done = function () { b.setAttribute('data-done', ''); b.textContent = ''; add(b, icon(I.check), el('span', null, T('Copied', 'Copiado'))); clearTimeout(t); t = setTimeout(function () { b.removeAttribute('data-done'); b.textContent = ''; b.appendChild(icon(I.copy)); }, 1800); };
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(v).then(done, function () { fallback(v); done(); }); else { fallback(v); done(); }
    });
    return b;
  }
  function fallback(v) { var a = el('textarea'); a.value = v; a.setAttribute('readonly', ''); a.style.cssText = 'position:fixed;opacity:0;top:0'; doc.body.appendChild(a); a.select(); try { doc.execCommand('copy'); } catch (e) {} a.remove(); }

  /* ---------- Deposit / Withdraw ---------- */
  function drawDeposit(pane) {
    var st = S.deposit; pane.textContent = '';
    pane.appendChild(balanceCard('deposit'));
    var top = el('div', 'cx-top');
    top.appendChild(segmented(T('Deposit type', 'Tipo de depósito'), [['crypto', T('Crypto', 'Cripto'), I.coins], ['fiat', T('Cash', 'Efectivo'), I.cash]], st.mode, function (m) { st.mode = m; drawDeposit(pane); }));
    pane.appendChild(top);
    var again = function () { var y = dialog.querySelector('.cx-body').scrollTop; drawDeposit(pane); dialog.querySelector('.cx-body').scrollTop = y; };
    pane.appendChild(st.mode === 'crypto' ? cryptoSteps(st, 'deposit', again) : cashSteps(st, 'deposit', again));
  }
  function drawWithdraw(pane) {
    var st = S.withdraw; pane.textContent = '';
    pane.appendChild(balanceCard('withdraw'));
    var top = el('div', 'cx-top');
    top.appendChild(segmented(T('Withdraw type', 'Tipo de retiro'), [['crypto', T('Crypto', 'Cripto'), I.coins], ['fiat', T('Cash', 'Efectivo'), I.cash]], st.mode, function (m) { st.mode = m; drawWithdraw(pane); }));
    pane.appendChild(top);
    var again = function () { var y = dialog.querySelector('.cx-body').scrollTop; drawWithdraw(pane); dialog.querySelector('.cx-body').scrollTop = y; };
    pane.appendChild(st.mode === 'crypto' ? cryptoSteps(st, 'withdraw', again) : cashSteps(st, 'withdraw', again));
  }
  function cryptoSteps(st, kind, redraw) {
    setTimeout(function () { reveal(); }, 60);
    var chosen = !!(st.coin && !st.open), c = chosen ? BY[st.coin] : null, ready = c && st.net;
    var s1 = { title: T('Select crypto', 'Selecciona una cripto'), state: chosen ? 'done' : 'open', body: coinPicker(st, kind === 'withdraw' ? { scope: kind + 'c', balance: held, zero: true } : { scope: kind + 'c' }, redraw) };
    var s2 = { title: T('Select network', 'Selecciona la red'), state: !c ? 'locked' : st.net ? 'done' : 'open', hint: T('Choose a crypto first.', 'Elige primero una cripto.'), body: c ? networks(st, redraw) : null };
    var s3;
    if (kind === 'deposit') {
      var body = null;
      if (ready) { var net = c.nets.filter(function (n) { return n[1] === st.net; })[0], addr = address(net[2], st.coin + '|' + net[1]); body = depositBody(c, net, addr); }
      s3 = { title: T('Deposit address', 'Dirección de depósito'), state: ready ? 'open' : 'locked', hint: c ? T('Choose a network to see your address.', 'Elige una red para ver tu dirección.') : T('Choose a crypto and a network first.', 'Elige primero una cripto y una red.'), body: body };
    } else {
      s3 = { title: T('Withdrawal details', 'Datos del retiro'), state: ready ? 'open' : 'locked', hint: c ? T('Choose a network to continue.', 'Elige una red para continuar.') : T('Choose a crypto and a network first.', 'Elige primero una cripto y una red.'), body: ready ? withdrawBody(st, c) : null };
    }
    return stepper([s1, s2, s3], kind + 'c');
  }
  function depositBody(c, net, addr) {
    var w = el('div', 'cx-addr');
    var field = el('div', 'cx-field'), val = attr(el('output', 'cx-addr-val', addr), { 'aria-label': T('Deposit address', 'Dirección de depósito') });
    add(field, val, copyBtn(function () { return addr; })); w.appendChild(field);
    var row = el('div', 'cx-addr-row'), info = el('div', 'cx-addr-info');
    var facts = el('dl', 'cx-facts');
    [[T('Crypto', 'Cripto'), c.c + ' · ' + c.n], [T('Network', 'Red'), net[0] + (c.nets.length > 1 ? ' (' + net[1] + ')' : '')]].forEach(function (r) { add(facts, el('dt', null, r[0]), el('dd', null, r[1])); });
    var warn = el('p', 'cx-warn'); add(warn, icon(I.alert), el('span', null, T('Send only ' + c.c + ' on the ' + net[0] + ' network to this address. Anything else may be lost.', 'Envía solo ' + c.c + ' por la red ' + net[0] + ' a esta dirección. Cualquier otra cosa podría perderse.')));
    add(info, facts, warn, el('p', 'cx-hint', T('Your balance updates once the network confirms the transfer.', 'Tu saldo se actualiza cuando la red confirma la transferencia.')));
    add(row, qrNode(addr), info); w.appendChild(row); return w;
  }

  function withdrawBody(st, c) {
    var w = el('div', 'cx-wd'), bal = held(c.c), note;
    var a = el('label', 'cx-input'), ai = attr(el('input'), { type: 'text', placeholder: T('Paste the ' + c.c + ' address', 'Pega la dirección de ' + c.c), autocomplete: 'off', spellcheck: 'false', 'aria-label': T('Withdrawal address', 'Dirección de retiro') }); ai.value = st.addr;
    add(a, el('span', 'cx-in-label', T('Address', 'Dirección')), ai);
    var m = el('label', 'cx-input'), mi = attr(el('input'), { type: 'text', inputmode: 'decimal', placeholder: '0.00', autocomplete: 'off', 'aria-label': T('Amount', 'Importe') }); mi.value = st.amount;
    var max = attr(el('button', 'cx-max', T('Max', 'Máx.')), { type: 'button' });
    add(m, el('span', 'cx-in-label', T('Amount', 'Importe')), (function () { var r = el('span', 'cx-in-row'); add(r, mi, el('span', 'cx-unit', c.c), max); return r; })());
    var avail = el('p', 'cx-hint', T('Available: ', 'Disponible: ') + amt(bal, c.c) + ' ' + c.c);
    var go = attr(el('button', 'cx-primary', T('Withdraw', 'Retirar')), { type: 'button' });
    note = attr(el('p', 'cx-note'), { role: 'status', hidden: '' });
    function ok() { var v = parseFloat(mi.value.replace(',', '.')); go.disabled = !(ai.value.trim().length >= 14 && v > 0 && v <= bal); }
    ai.addEventListener('input', function () { st.addr = ai.value; ok(); }); mi.addEventListener('input', function () { st.amount = mi.value; ok(); });
    max.addEventListener('click', function () { mi.value = String(bal); st.amount = mi.value; ok(); });
    go.addEventListener('click', function () { note.hidden = false; note.textContent = T('Withdrawals are unavailable.', 'Los retiros no están disponibles.'); });
    add(w, a, m, avail, go, note); ok(); return w;
  }

  /* ---------- Fiat ---------- */
  function cashSteps(st, kind, again) {
    var wd = kind === 'withdraw', list = wd ? WD_METHODS : METHODS;
    var code = st.fiat || FX.code, cur = FIATS.filter(function (f) { return f[0] === code; })[0] || FIATS[0];
    if (st.method && !list.some(function (m) { return m[0] === st.method; })) st.method = null;
    var chips = el('div', 'cx-more cx-fiats');
    FIATS.forEach(function (f) { var b = attr(el('button', 'cx-chip'), { type: 'button', 'aria-pressed': String(code === f[0]) }); add(b, el('b', 'cx-sym', f[1]), el('span', null, f[0])); b.addEventListener('click', function () { st.fiat = f[0]; again(); }); chips.appendChild(b); });
    var s1 = { title: T('Select currency', 'Selecciona la moneda'), state: 'done', body: chips };
    var tiles = el('div', 'cx-methods');
    list.forEach(function (m) { var b = attr(el('button', 'cx-tile cx-method'), { type: 'button', 'aria-pressed': String(st.method === m[0]) }); add(b, (function () { var x = el('span', 'cx-mi'); x.appendChild(icon(I[m[2]])); return x; })(), el('strong', null, T(m[0], m[1]))); b.addEventListener('click', function () { st.method = m[0]; again(); }); tiles.appendChild(b); });
    var s2 = { title: wd ? T('Payout method', 'Método de cobro') : T('Payment method', 'Método de pago'), state: st.method ? 'done' : 'open', body: tiles };
    var w = el('div', 'cx-wd'), inp = attr(el('input'), { type: 'text', inputmode: 'decimal', placeholder: '0.00', autocomplete: 'off', 'aria-label': T('Amount', 'Importe') }); inp.value = st.amount;
    var fields = [];
    if (wd && st.method === 'Bank transfer') {
      var h = el('label', 'cx-input'), hi = attr(el('input'), { type: 'text', placeholder: T('Name on the account', 'Nombre del titular'), autocomplete: 'off', 'aria-label': T('Account holder', 'Titular de la cuenta') }); hi.value = st.holder; add(h, el('span', 'cx-in-label', T('Account holder', 'Titular de la cuenta')), hi);
      var ib = el('label', 'cx-input'), ii = attr(el('input'), { type: 'text', placeholder: 'IBAN', autocomplete: 'off', spellcheck: 'false', 'aria-label': 'IBAN' }); ii.value = st.iban; add(ib, el('span', 'cx-in-label', T('IBAN or account number', 'IBAN o número de cuenta')), ii);
      hi.addEventListener('input', function () { st.holder = hi.value; ok(); }); ii.addEventListener('input', function () { st.iban = ii.value; ok(); });
      fields.push(h, ib);
    } else if (wd) fields.push(el('p', 'cx-hint', st.method === 'Card' ? T('Payouts go back to the card you deposited with.', 'Los cobros vuelven a la tarjeta con la que depositaste.') : T('You will continue with Swapped to complete the payout.', 'Continuarás con Swapped para completar el cobro.')));
    var lab = el('label', 'cx-input'), row = el('span', 'cx-in-row'); add(row, el('b', 'cx-sym', cur[1]), inp, el('span', 'cx-unit', cur[0])); add(lab, el('span', 'cx-in-label', T('Amount', 'Importe')), row);
    var presets = el('div', 'cx-more'); [25, 50, 100, 250].forEach(function (v) { var b = attr(el('button', 'cx-chip'), { type: 'button' }); b.appendChild(el('span', null, cur[1] + v)); b.addEventListener('click', function () { inp.value = String(v); st.amount = inp.value; ok(); }); presets.appendChild(b); });
    var go = attr(el('button', 'cx-primary', wd ? T('Withdraw', 'Retirar') : T('Continue', 'Continuar')), { type: 'button' }), note = attr(el('p', 'cx-note'), { role: 'status', hidden: '' });
    var limit = total() * FX.rate(cur[0]);
    function ok() {
      var v = parseFloat(inp.value.replace(',', '.')), good = v > 0;
      if (wd) { if (v > limit) good = false; if (st.method === 'Bank transfer') good = good && st.holder.trim().length > 2 && st.iban.replace(/\s/g, '').length >= 8; }
      go.disabled = !good;
    }
    inp.addEventListener('input', function () { st.amount = inp.value; ok(); });
    go.addEventListener('click', function () { note.hidden = false; note.textContent = wd ? T('Withdrawals are unavailable.', 'Los retiros no están disponibles.') : ((window.WBLang && WBLang.walletStatus) ? WBLang.walletStatus(st.method) : T('This payment option is unavailable.', 'Esta opción de pago no está disponible.')); });
    fields.forEach(function (f) { w.appendChild(f); });
    add(w, lab, presets); if (wd) w.appendChild(el('p', 'cx-hint', T('Available: ', 'Disponible: ') + FX.fmt(total(), cur[0])));
    add(w, go, note); ok();
    var s3 = { title: wd ? T('Withdrawal details', 'Datos del retiro') : T('Amount', 'Importe'), state: st.method ? 'open' : 'locked', hint: wd ? T('Choose a payout method first.', 'Elige primero un método de cobro.') : T('Choose a payment method first.', 'Elige primero un método de pago.'), body: w };
    return stepper([s1, s2, s3], kind + 'f');
  }

  /* ---------- Vault ---------- */
  function ago(t) {
    var s = Math.max(0, (Date.now() - t) / 1000);
    if (s < 60) return T('Just now', 'Ahora'); if (s < 3600) return Math.floor(s / 60) + T(' min ago', ' min'); if (s < 86400) return Math.floor(s / 3600) + T(' h ago', ' h');
    return new Date(t).toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
  }
  function drawVault(pane) {
    var st = S.vault; pane.textContent = '';
    var hero = el('div', 'cx-vault'), ic = el('span', 'cx-vault-ic'); ic.appendChild(icon(I.vault));
    var main = el('div', 'cx-vault-main'); add(main, el('small', null, T('In your vault', 'En tu bóveda')), el('strong', null, usd(vaultTotal())), el('p', null, T('Safe from betting and withdrawals until you move it back. Transfers are instant and free.', 'A salvo de apuestas y retiros hasta que lo devuelvas. Las transferencias son instantáneas y gratuitas.')));
    var side = el('div', 'cx-vault-side'); add(side, el('small', null, T('In wallet', 'En cartera')), el('strong', null, usd(total())));
    add(hero, ic, main, side); pane.appendChild(hero);
    var top = el('div', 'cx-top');
    top.appendChild(segmented(T('Direction', 'Dirección'), [['in', T('Move to vault', 'A la bóveda'), I.down], ['out', T('Move to wallet', 'A la cartera'), I.up]], st.dir, function (d) { st.dir = d; st.coin = null; st.open = true; st.q = ''; st.amount = ''; st.msg = null; drawVault(pane); }));
    pane.appendChild(top);
    var again = function () { var y = dialog.querySelector('.cx-body').scrollTop; drawVault(pane); dialog.querySelector('.cx-body').scrollTop = y; };
    setTimeout(function () { reveal(); }, 60);
    var from = st.dir === 'in' ? held : vaultOf, chosen = !!(st.coin && !st.open);
    var s1 = { title: T('Select crypto', 'Selecciona una cripto'), state: chosen ? 'done' : 'open', body: coinPicker(st, { scope: 'v' + st.dir, balance: from, zero: true }, again) };
    var s2 = { title: T('Amount', 'Importe'), state: chosen ? 'open' : 'locked', hint: T('Choose a crypto first.', 'Elige primero una cripto.'), body: chosen ? vaultBody(st, again) : null };
    pane.appendChild(stepper([s1, s2], 'v' + st.dir));
    var hist = window.wbVault ? window.wbVault.history().slice(0, 6) : [], hs = el('section', 'cx-hist'); hs.appendChild(el('h3', 'cx-hist-t', T('Recent transfers', 'Transferencias recientes')));
    if (!hist.length) hs.appendChild(el('p', 'cx-empty', T('No transfers yet.', 'Aún no hay transferencias.')));
    else { var ul = attr(el('ul', 'cx-hist-l'), { role: 'list' }); hist.forEach(function (h) { var li = el('li'), dot = el('span', 'cx-hist-i'); dot.appendChild(icon(h.d === 'in' ? I.down : I.up)); var tx = el('span', 'cx-hist-n'); add(tx, el('strong', null, (h.d === 'in' ? T('To vault', 'A la bóveda') : T('To wallet', 'A la cartera'))), el('small', null, ago(h.t))); var r = el('span', 'cx-hist-r'); add(r, el('strong', null, (h.d === 'in' ? '-' : '+') + amt(h.a, h.c) + ' ' + h.c), el('small', null, usd(h.a * (RATE[h.c] || 0)))); add(li, dot, tx, r); ul.appendChild(li); }); hs.appendChild(ul); }
    pane.appendChild(hs);
  }
  function vaultBody(st, again) {
    var c = BY[st.coin], inn = st.dir === 'in', avail = inn ? held(c.c) : vaultOf(c.c), w = el('div', 'cx-wd');
    var mi = attr(el('input'), { type: 'text', inputmode: 'decimal', placeholder: '0.00', autocomplete: 'off', 'aria-label': T('Amount', 'Importe') }); mi.value = st.amount;
    var max = attr(el('button', 'cx-max', T('Max', 'Máx.')), { type: 'button' }), lab = el('label', 'cx-input'), row = el('span', 'cx-in-row');
    add(row, mi, el('span', 'cx-unit', c.c), max); add(lab, el('span', 'cx-in-label', inn ? T('Amount to move to the vault', 'Importe a mover a la bóveda') : T('Amount to move to your wallet', 'Importe a mover a la cartera')), row);
    var chips = el('div', 'cx-more'); [25, 50, 75].forEach(function (p) { var b = attr(el('button', 'cx-chip'), { type: 'button' }); b.textContent = p + '%'; b.addEventListener('click', function () { mi.value = trim8(avail * p / 100); st.amount = mi.value; ok(); }); chips.appendChild(b); });
    var hint = el('p', 'cx-hint', (inn ? T('Available in wallet: ', 'Disponible en la cartera: ') : T('In vault: ', 'En la bóveda: ')) + amt(avail, c.c) + ' ' + c.c);
    var go = attr(el('button', 'cx-primary', inn ? T('Move to vault', 'Mover a la bóveda') : T('Move to wallet', 'Mover a la cartera')), { type: 'button' });
    var note = attr(el('p', 'cx-note'), { role: 'status' }); if (st.msg) note.textContent = st.msg; else note.hidden = true;
    function trim8(v) { return String(Math.floor(v * 1e8) / 1e8); }
    function ok() { var v = parseFloat(mi.value.replace(',', '.')); go.disabled = !(v > 0 && v <= avail + 1e-9); }
    mi.addEventListener('input', function () { st.amount = mi.value; ok(); });
    max.addEventListener('click', function () { mi.value = trim8(avail); st.amount = mi.value; ok(); });
    go.addEventListener('click', function () {
      var v = parseFloat(mi.value.replace(',', '.')), r = window.wbVault ? window.wbVault.move(st.dir, c.c, v, avail) : { error: 'x' };
      if (r.ok) { st.msg = (inn ? T('Moved ', 'Movidos ') : T('Moved ', 'Movidos ')) + amt(r.amount, c.c) + ' ' + c.c + (inn ? T(' to your vault.', ' a tu bóveda.') : T(' to your wallet.', ' a tu cartera.')); st.amount = ''; again(); }
      else { note.hidden = false; note.textContent = T('That amount is not available.', 'Ese importe no está disponible.'); }
    });
    add(w, note, lab, chips, hint, go); ok(); return w;
  }
  /* ---------- open / close ---------- */
  doc.addEventListener('click', function (event) {
    var link = event.target instanceof Element && event.target.closest('.wallet-primary, .wallet-state-link');
    if (!link || event.defaultPrevented || event.button || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    event.preventDefault(); if (dialog.open) return;
    opener = link.classList.contains('wallet-state-link') ? doc.querySelector('.wallet-primary') : link;
    var d = link.closest('.wallet-assembly'); if (d) { var o = d.querySelector('details[open]'); if (o) o.removeAttribute('open'); }
    var chat = doc.querySelector('#chat-dialog'); if (chat && chat.matches(':modal')) chat.close();
    S.deposit.open = !S.deposit.coin; S.withdraw.open = !S.withdraw.coin; S.vault.open = !S.vault.coin; SEEN = {}; select('deposit');
    dialog.showModal(); var t = tabBtns.deposit; if (t) t.focus({ preventScroll: true });
  });
  var down = false;
  dialog.addEventListener('pointerdown', function (e) { down = e.target === dialog; });
  dialog.addEventListener('click', function (e) {
    var b = e.target instanceof Element && e.target.closest('button');
    if ((down && e.target === dialog) || (b && b.hasAttribute('data-wallet-close'))) { dialog.close(); return; }
    if (b && b.dataset.walletTab) select(b.dataset.walletTab);
  });
  dialog.addEventListener('keydown', function (e) {
    var b = e.target instanceof Element && e.target.closest('.cx-tab'); if (!b || (['ArrowRight', 'ArrowLeft', 'ArrowDown', 'ArrowUp'].indexOf(e.key) < 0)) return;
    var keys = TABS.map(function (t) { return t[0]; }), i = keys.indexOf(b.dataset.walletTab), n = keys[(i + (e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1 : keys.length - 1)) % keys.length]; e.preventDefault(); select(n, true);
  });
  dialog.addEventListener('close', function () { if (opener) opener.focus({ preventScroll: true }); });
  var decorate = function () { doc.querySelectorAll('.wallet-primary,.wallet-state-link').forEach(function (b) { b.setAttribute('aria-haspopup', 'dialog'); b.setAttribute('aria-controls', dialog.id); }); };
  var rootEl = doc.getElementById('root'); if (rootEl) new MutationObserver(decorate).observe(rootEl, { childList: true, subtree: true }); decorate();
  build();
  new MutationObserver(function () { build(); S.deposit.open = !S.deposit.coin; select(S.tab); }).observe(root, { attributes: true, attributeFilter: ['lang'] });
  window.WBWallet = { open: function (tab) { select(tab || 'deposit'); if (!dialog.open) dialog.showModal(); } };
})();
