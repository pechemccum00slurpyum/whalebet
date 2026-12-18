/* v106: balances menu with currency logos (flags), local-currency balances, bonus row, "Hide zero balances" as the last row */
(function () {
  'use strict';
  var doc = document, NS = 'http://www.w3.org/2000/svg';
  function el(t, c, x) { var e = doc.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; }
  function es() { return (doc.documentElement.lang || '').indexOf('es') === 0; }
  function T(en, sp) { return es() ? sp : en; }
  function get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }

  /* ---- currency logos: simple round flags, drawn inline (no network, no brand marks) ---- */
  function R(x, y, w, h, f) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="' + f + '"/>'; }
  function C(x, y, r, f, extra) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + f + '"' + (extra || '') + '/>'; }
  function H3(a, b, c) { return R(0, 0, 24, 8, a) + R(0, 8, 24, 8, b) + R(0, 16, 24, 8, c); }
  function V3(a, b, c) { return R(0, 0, 8, 24, a) + R(8, 0, 8, 24, b) + R(16, 0, 8, 24, c); }
  function stars(n, r, rad, cx, cy, f) { var s = ''; for (var i = 0; i < n; i++) { var a = i / n * Math.PI * 2; s += C((cx + Math.sin(a) * rad).toFixed(2), (cy - Math.cos(a) * rad).toFixed(2), r, f); } return s; }
  function jack(x, y, w, h) {
    var m = '<g transform="translate(' + x + ' ' + y + ') scale(' + (w / 24) + ' ' + (h / 24) + ')">' + R(0, 0, 24, 24, '#012169') + '<path d="M0 0 24 24M24 0 0 24" stroke="#fff" stroke-width="5"/><path d="M0 0 24 24M24 0 0 24" stroke="#c8102e" stroke-width="2"/>' + R(9, 0, 6, 24, '#fff') + R(0, 9, 24, 6, '#fff') + R(10.2, 0, 3.6, 24, '#c8102e') + R(0, 10.2, 24, 3.6, '#c8102e') + '</g>';
    return m;
  }
  var STAR5 = 'M12 6.5l1.5 3.4 3.7.4-2.8 2.5.8 3.6L12 14.5 8.8 16.4l.8-3.6-2.8-2.5 3.7-.4z';
  var FLAG = {
    USD: function () { var s = ''; for (var i = 0; i < 7; i++) s += R(0, i * 24 / 7, 24, 24 / 7 + .05, i % 2 ? '#fff' : '#b22234'); return s + R(0, 0, 12, 13.7, '#3c3b6e') + C(3, 3.2, .8, '#fff') + C(6, 3.2, .8, '#fff') + C(9, 3.2, .8, '#fff') + C(4.5, 6.4, .8, '#fff') + C(7.5, 6.4, .8, '#fff') + C(3, 9.6, .8, '#fff') + C(6, 9.6, .8, '#fff') + C(9, 9.6, .8, '#fff'); },
    EUR: function () { return R(0, 0, 24, 24, '#003399') + stars(12, .95, 6.6, 12, 12, '#ffcc00'); },
    GBP: function () { return jack(0, 0, 24, 24); },
    CAD: function () { return R(0, 0, 24, 24, '#fff') + R(0, 0, 6, 24, '#d52b1e') + R(18, 0, 6, 24, '#d52b1e') + '<path d="M12 5l1.4 3 2.4-.8-.8 3.4 2.2-.6-1.6 2.6 1.2 1-4.2.9.2 3.5h-1.6l.2-3.5-4.2-.9 1.2-1-1.6-2.6 2.2.6-.8-3.4 2.4.8z" fill="#d52b1e"/>'; },
    AUD: function () { return R(0, 0, 24, 24, '#012169') + jack(0, 0, 12, 12) + '<path transform="translate(-1 5) scale(.8)" d="' + STAR5 + '" fill="#fff"/>' + C(18, 5, .9, '#fff') + C(20, 10, .9, '#fff') + C(16, 13, .9, '#fff') + C(19, 18, .9, '#fff'); },
    BRL: function () { return R(0, 0, 24, 24, '#009c3b') + '<path d="M12 3 22 12 12 21 2 12z" fill="#ffdf00"/>' + C(12, 12, 4.6, '#002776') + '<path d="M7.6 11.2c3-.8 6.2-.4 8.8 1.4" stroke="#fff" stroke-width="1" fill="none"/>'; },
    MXN: function () { return V3('#006847', '#fff', '#ce1126') + C(12, 12, 2.6, '#a97b44') + C(12, 12, 1.4, '#6b8e23'); },
    ARS: function () { return H3('#74acdf', '#fff', '#74acdf') + C(12, 12, 2.4, '#f6b40e'); },
    COP: function () { return R(0, 0, 24, 12, '#fcd116') + R(0, 12, 24, 6, '#003893') + R(0, 18, 24, 6, '#ce1126'); },
    PEN: function () { return V3('#d91023', '#fff', '#d91023'); },
    CLP: function () { return R(0, 0, 24, 12, '#fff') + R(0, 12, 24, 12, '#d52b1e') + R(0, 0, 10, 12, '#0039a6') + '<path transform="translate(-7 -4) scale(.9)" d="' + STAR5 + '" fill="#fff"/>'; },
    TRY: function () { return R(0, 0, 24, 24, '#e30a17') + C(10.4, 12, 5.6, '#fff') + C(12, 12, 4.5, '#e30a17') + C(15.6, 12, 1.5, '#fff'); },
    INR: function () { return H3('#ff9933', '#fff', '#138808') + C(12, 12, 2.5, 'none', ' stroke="#000080" stroke-width="1"'); },
    NGN: function () { return V3('#008751', '#fff', '#008751'); },
    BONUS: function () { return R(0, 0, 24, 24, '#f2b54a') + '<path d="M12 4.8l2.2 4.6 5 .6-3.7 3.4 1 5L12 16l-4.5 2.4 1-5L4.8 10l5-.6z" fill="#fff"/>'; }
  };
  function flagSvg(code, size) {
    var f = FLAG[code]; if (!f) return null;
    var s = doc.createElementNS(NS, 'svg'); s.setAttribute('viewBox', '0 0 24 24'); s.setAttribute('width', size || 24); s.setAttribute('height', size || 24); s.setAttribute('aria-hidden', 'true'); s.setAttribute('focusable', 'false'); s.setAttribute('class', 'w6-flag');
    s.innerHTML = f(); return s;
  }
  window.wbFlags = {
    has: function (c) { return !!FLAG[c]; },
    svg: flagSvg,
    el: function (c, cls) { var s = flagSvg(c, 24); if (!s) return null; var w = el('span', cls || 'wb-fiat-sym w6-logo'); w.appendChild(s); return w; }
  };

  /* ---- balances ---- */
  var F = window.wbFiat;
  var RATE = { USDT: 1, USDC: 1, BTC: 85000, ETH: 3000, BNB: 650, DOGE: 0.16, LTC: 85, TRX: 0.25 };
  var LOCAL = [['ARS', 'Argentine Peso', 45000], ['COP', 'Colombian Peso', 0], ['BRL', 'Brazilian real', 0], ['MXN', 'Mexican Peso', 0], ['PEN', 'Peruvian Sol', 0], ['CLP', 'Chilean Peso', 0]];
  var BONUS = 50;
  function g2(n) { return n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }); }
  function usd(n) { return F && F.has && F.has() ? F.fmt(n) : '$' + g2(n); }
  function rateOf(c) { return F && F.rate ? F.rate(c) : NaN; }

  function logoRow(code) { var w = el('span', 'wallet-coin w6-cur'); var s = flagSvg(code, 28); if (s) w.appendChild(s); return w; }
  function amountBox(top, bottom) { var b = el('span', 'w6-amt'); b.appendChild(el('strong', null, top)); b.appendChild(el('small', null, bottom)); return b; }
  function openWallet(pop) { var b = doc.querySelector('.wallet-primary'); var t = doc.querySelector('[class*=wallet-trigger]'); if (t && t.closest('button')) t.closest('button').click(); if (b) b.click(); }

  function fixCrypto(pop) {
    var opts = pop.querySelectorAll('.wallet-option');
    for (var i = 0; i < opts.length; i++) {
      var o = opts[i], c = o.getAttribute('data-coin'), st = o.querySelector('.wallet-row-amount strong'); if (!st) continue;
      var n = parseFloat(String(st.textContent).replace(/,/g, '')), box = o.querySelector('.w6-amt'), rate = RATE[c];
      if (!isFinite(n)) continue; if (rate == null) rate = 0;
      var top = usd(n * rate), bot = st.textContent + ' ' + c;
      if (!box) { box = amountBox(top, bot); o.insertBefore(box, o.querySelector('.wallet-row-amount').nextSibling); o.classList.add('w6-row'); }
      else { if (box.firstChild.textContent !== top) box.firstChild.textContent = top; if (box.lastChild.textContent !== bot) box.lastChild.textContent = bot; }
    }
  }
  function addLocal(pop) {
    var list = pop.querySelector('.wallet-list[aria-label="Local currency balances"]'); if (!list) return;
    var wantFiat = F && F.has && F.has();
    var rows = list.querySelectorAll('li[data-w6]');
    if (rows.length) { /* refresh amounts when the display currency changes */
      for (var i = 0; i < rows.length; i++) { var r = rows[i], code = r.getAttribute('data-w6'), v = parseFloat(r.getAttribute('data-v')), rt = code === 'BONUS' ? 1 : rateOf(code); var tx = usd(code === 'BONUS' ? v : v / rt); var tb = r.querySelector('.w6-amt strong'); if (tb && tb.textContent !== tx) tb.textContent = tx; }
      return;
    }
    LOCAL.forEach(function (l) {
      var rt = rateOf(l[0]); if (!isFinite(rt)) return;
      var li = el('li'), b = el('button', 'wallet-option w6-row'); b.type = 'button'; li.setAttribute('data-w6', l[0]); li.setAttribute('data-v', l[2]); li.setAttribute('data-zero', String(l[2] === 0));
      var as = el('span', 'wallet-asset'); as.appendChild(el('strong', null, l[0])); as.appendChild(el('small', null, l[1]));
      b.appendChild(logoRow(l[0])); b.appendChild(as); b.appendChild(amountBox(usd(l[2] / rt), g2(l[2]) + ' ' + l[0])); b.appendChild(el('span', 'wallet-check'));
      b.addEventListener('click', function (e) { e.preventDefault(); openWallet(pop); });
      li.appendChild(b); list.appendChild(li);
    });
    var li = el('li', 'w6-bonus'), b = el('button', 'wallet-option w6-row'); b.type = 'button'; li.setAttribute('data-w6', 'BONUS'); li.setAttribute('data-v', BONUS); li.setAttribute('data-zero', String(BONUS === 0));
    var as = el('span', 'wallet-asset'); as.appendChild(el('strong', null, T('Bonus Balance', 'Saldo de bono')));
    b.appendChild(logoRow('BONUS')); b.appendChild(as); b.appendChild(amountBox(usd(BONUS), g2(BONUS) + ' USD')); b.appendChild(el('span', 'wallet-check'));
    b.addEventListener('click', function (e) { e.preventDefault(); location.href = 'bonuses.html'; });
    li.appendChild(b); list.appendChild(li);
  }
  function moveZero(pop) {
    var z = pop.querySelector(':scope>.wb-zero'), foot = pop.querySelector(':scope>.wallet-settings-footer');
    if (z && foot && foot.nextSibling !== z) pop.appendChild(z);
  }
  var queued = false;
  function sync() {
    var pops = doc.querySelectorAll('.wallet-popover');
    for (var i = 0; i < pops.length; i++) { var p = pops[i]; if (!p.querySelector('.wallet-list[aria-label="Local currency balances"]')) continue; fixCrypto(p); addLocal(p); moveZero(p); }
  }
  new MutationObserver(function () { if (queued) return; queued = true; requestAnimationFrame(function () { queued = false; sync(); }); }).observe(doc.body, { childList: true, subtree: true, characterData: true });
  window.addEventListener('wb:fiat', function () { sync(); });
  sync();
})();
