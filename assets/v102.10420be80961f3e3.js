/* v102: shared components (toast, empty / error / loading states, offline banner), menu badges, bell counter and notification list,
   game-card Favorite, guest header, and the sign-in / registration / recovery / KYC dialogs. Copy is English; route it through the i18n table before launch. */
(function () {
  'use strict';
  var doc = document, root = doc.documentElement;
  function $(s, c) { return (c || doc).querySelector(s); }
  function $$(s, c) { return Array.prototype.slice.call((c || doc).querySelectorAll(s)); }
  function el(tag, cls, text) { var e = doc.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
  function add(p) { for (var i = 1; i < arguments.length; i++) if (arguments[i]) p.appendChild(arguments[i]); return p; }
  function attr(e, o) { for (var k in o) e.setAttribute(k, o[k]); return e; }
  function get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function put(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  var NS = 'http://www.w3.org/2000/svg';
  var P = {
    check: 'M20 6 9 17l-5-5', x: 'M18 6 6 18|M6 6l12 12', alert: 'M12 9v4|M12 17h.01|M10.3 3.9 2.4 18a2 2 0 0 0 1.7 3h15.8a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z',
    info: 'M12 8h.01|M11 12h1v5h1|M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z', bell: 'M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9|M10.3 21a1.9 1.9 0 0 0 3.4 0',
    gift: 'M20 12v9H4v-9|M2 7h20v5H2z|M12 22V7|M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z|M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z',
    down: 'M12 3v12|M7 10l5 5 5-5|M5 21h14', up: 'M12 15V3|M7 8l5-5 5 5|M5 21h14', vip: 'M3 8l4 4 5-7 5 7 4-4v11H3z', shield: 'M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z',
    lock: 'M6 11h12v9H6z|M8 11V8a4 4 0 0 1 8 0v3', eye: 'M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z|M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z',
    eyeoff: 'M3 3l18 18|M10.6 6.1A9.8 9.8 0 0 1 12 6c6 0 10 6 10 6a17 17 0 0 1-3.2 3.8|M6.6 6.6C3.7 8.4 2 12 2 12s4 7 10 7c1.5 0 2.8-.3 4-.9',
    mail: 'M3 5h18v14H3z|M3 7l9 6 9-6', user: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8z|M4 21a8 8 0 0 1 16 0', copy: 'M9 9h10v10H9z|M5 15V5h10',
    star: 'M12 3l2.8 5.7 6.2.9-4.5 4.4 1.1 6.2L12 17.3 6.4 20.2l1.1-6.2L3 9.6l6.2-.9z', upload: 'M12 16V4|M7 9l5-5 5 5|M4 20h16', camera: 'M4 8h4l2-3h4l2 3h4v12H4z|M12 17a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7z',
    doc: 'M7 3h7l5 5v13H7z|M14 3v5h5', device: 'M4 5h16v11H4z|M9 20h6|M12 16v4', phone: 'M8 3h8v18H8z|M11 18h2', refresh: 'M20 12a8 8 0 1 1-2.3-5.7|M20 4v5h-5',
    back: 'M19 12H5|M11 18l-6-6 6-6', globe: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z|M3 12h18|M12 3a14 14 0 0 1 0 18|M12 3a14 14 0 0 0 0 18', clock: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z|M12 7v5l3 2',
    play: 'M8 5v14l11-7z', full: 'M4 9V4h5|M20 9V4h-5|M4 15v5h5|M20 15v5h-5', inbox: 'M3 13l3-8h12l3 8v6H3z|M3 13h5l1 3h6l1-3h5', wifi: 'M3 3l18 18|M5 12.5a10 10 0 0 1 3-2|M2 8.8a15 15 0 0 1 4-2.8|M12 19h.01|M8.5 16a5 5 0 0 1 4-1.3',
    tools: 'M14.7 6.3a4 4 0 0 1-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-3 3-2.4-.6-.6-2.4z', logout: 'M9 21H5V3h4|M16 17l5-5-5-5|M21 12H9', edit: 'M4 20h4L19 9l-4-4L4 16z',
    search: 'm21 21-4.3-4.3|M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14z', theater: 'M3 6h18v12H3z|M7 18v2|M17 18v2', hash: 'M5 9h14|M5 15h14|M10 4 8 20|M16 4l-2 16'
  };
  function ic(n, cls) {
    var s = doc.createElementNS(NS, 'svg'); attr(s, { viewBox: '0 0 24 24', 'aria-hidden': 'true' }); s.setAttribute('class', 'w2-i' + (cls ? ' ' + cls : ''));
    (P[n] || '').split('|').forEach(function (d) { var p = doc.createElementNS(NS, 'path'); p.setAttribute('d', d); s.appendChild(p); }); return s;
  }
  function btn(cls, text, fn, iconName) { var b = el('button', 'w2-btn ' + (cls || '')); b.type = 'button'; if (iconName) b.appendChild(ic(iconName, 'sm')); if (text) b.appendChild(doc.createTextNode(text)); if (fn) b.addEventListener('click', fn); return b; }
  function link(text, fn) { var b = el('button', 'w2-link', text); b.type = 'button'; b.addEventListener('click', fn); return b; }
  var WB = window.WB102 = window.WB102 || {}; WB.ic = ic; WB.el = el; WB.add = add; WB.btn = btn;

  /* ---------- toast ---------- */
  var toasts;
  WB.toast = function (o) {
    o = o || {}; if (!toasts || !toasts.isConnected) { toasts = el('div'); toasts.id = 'w2-toasts'; toasts.setAttribute('role', 'region'); toasts.setAttribute('aria-label', 'Notifications'); doc.body.appendChild(toasts); }
    var type = o.type || 'info', t = el('div', 'w2-toast ' + type); t.setAttribute('role', type === 'error' ? 'alert' : 'status');
    var x = el('button', 'w2-icon-btn'); x.type = 'button'; x.setAttribute('aria-label', 'Close'); x.appendChild(ic('x', 'sm'));
    function out() { if (!t.isConnected) return; t.classList.add('out'); setTimeout(function () { t.remove(); }, 180); }
    x.addEventListener('click', out);
    add(t, ic(type === 'success' ? 'check' : type === 'error' ? 'alert' : type === 'warn' ? 'alert' : 'info'), add(el('div'), el('strong', null, o.title || ''), o.text ? el('p', null, o.text) : null), x);
    while (toasts.children.length >= 3) toasts.firstChild.remove();
    toasts.appendChild(t); if (o.sticky !== true) setTimeout(out, o.ms || 4500); return t;
  };

  /* ---------- states ---------- */
  WB.empty = function (o) {
    var s = el('div', 'w2-state ' + (o.tone || '') + (o.bare ? ' bare' : '')); s.setAttribute('role', o.tone === 'error' ? 'alert' : 'status');
    add(s, add(el('span', 'ic'), ic(o.icon || 'inbox')), el('h3', null, o.title), o.text ? el('p', null, o.text) : null);
    if (o.actions && o.actions.length) { var a = el('div', 'acts'); o.actions.forEach(function (n) { a.appendChild(n); }); s.appendChild(a); } return s;
  };
  WB.errorState = function (o) {
    o = o || {}; var acts = []; if (o.onRetry) acts.push(btn('', 'Try again', o.onRetry, 'refresh'));
    return WB.empty({ tone: 'error', icon: o.icon || 'alert', title: o.title || 'Something went wrong', text: o.text || 'We could not load this. Check your connection and try again.', actions: acts, bare: o.bare });
  };
  WB.skeleton = function (kind, n) {
    n = n || 4; var w;
    if (kind === 'cards') { w = el('div', 'w2-skel-cards'); for (var i = 0; i < n; i++) w.appendChild(el('span', 'w2-skel w2-skel-card')); w.setAttribute('aria-hidden', 'true'); return w; }
    w = el('div', 'w2-skel-rows'); w.setAttribute('aria-busy', 'true'); w.setAttribute('aria-label', 'Loading');
    for (var j = 0; j < n; j++) add(w, add(el('div', 'w2-skel-row'), el('span', 'w2-skel c'), add(el('div', 't'), el('span', 'w2-skel l1'), el('span', 'w2-skel l2')), el('span', 'w2-skel r'))); return w;
  };
  var offBar;
  function net() {
    if (navigator.onLine === false) { if (!offBar) { offBar = el('div', 'w2-banner'); offBar.setAttribute('role', 'alert'); add(offBar, ic('wifi'), el('span', null, 'You are offline. Changes will sync when you reconnect.')); doc.body.appendChild(offBar); } }
    else if (offBar) { offBar.remove(); offBar = null; WB.toast({ type: 'success', title: 'Back online' }); }
  }
  addEventListener('offline', net); addEventListener('online', net);

  /* ---------- menu badges and bell counter ---------- */
  var BADGES = { 'Promotions': { get text() { return window.WBPromoCount ? String(window.WBPromoCount() || '') : ''; } } };
  WB.badges = BADGES;
  function rowText(a) { var l = $('span,strong', a); return (l ? l.textContent : a.textContent).trim(); }
  addEventListener('wb:promocount', function () { badges(); }); addEventListener('wb:bonuses', function () { badges(); });
  function badges() {
    $$('aside.sidebar a, .bottom-nav a, .bottom-nav button').forEach(function (a) {
      var key = (a.getAttribute('aria-label') && a.closest('.bottom-nav') ? rowText(a) : rowText(a)).replace(/\s+/g, ' '); if (key === 'Promos') key = 'Promotions'; var b = BADGES[key]; if (!b || !b.text) { var old = b && $(':scope>.w2-badge', a); if (old) old.remove(); return; }
      var host = a.closest('.bottom-nav') ? ($('.nav-motion', a) || a) : a, cur = $(':scope>.w2-badge', host);
      if (cur) { if (cur.textContent !== b.text) cur.textContent = b.text; return; }
      host.classList.add('w2-has-badge'); host.appendChild(el('span', 'w2-badge ' + (b.cls || ''), b.text));
    });
  }
  /* ---------- notifications ---------- */
  var NOTES = [
    { id: 'n1', t: 'Deposit confirmed', b: '100.00 USDT (TRC20) has arrived in your wallet.', ago: '5 min ago', icon: 'down', tone: 'pos', st: ['pos', 'Success'] },
    { id: 'n2', t: 'Withdrawal in review', b: '60.00 USDT to TXk3…9fA2 is being checked. This usually takes under 30 minutes.', ago: '2 h ago', icon: 'up', tone: 'warn', st: ['warn', 'Pending'] },
    { id: 'n3', t: 'Weekly cashback is ready', b: '$18.40 is waiting for you in Promotions.', ago: '1 d ago', icon: 'gift', tone: '', st: ['info', 'New'] },
    { id: 'n4', t: 'You reached Viperfish II', b: 'Your weekly cashback rate went up. See what is next in the VIP Club.', ago: '3 d ago', icon: 'vip', tone: 'pos', st: ['pos', 'Level up'], read: 1 },
    { id: 'n5', t: 'Withdrawal failed', b: 'The address does not match the TRC20 network. The funds are back in your wallet.', ago: '4 d ago', icon: 'alert', tone: 'neg', st: ['neg', 'Failed'], read: 1 },
    { id: 'n6', t: 'New sign-in', b: 'Chrome on Windows, Tbilisi (GE). If this was not you, change your password.', ago: '5 d ago', icon: 'shield', tone: 'warn', st: ['warn', 'Security'], read: 1 }];
  function readSet() { try { return JSON.parse(get('wb.notices.read.v1') || '[]'); } catch (e) { return []; } }
  function isRead(n) { return !!n.read || readSet().indexOf(n.id) > -1; }
  WB.unread = function () { return NOTES.filter(function (n) { return !isRead(n); }).length; };
  function markRead(ids) { var s = readSet(); ids.forEach(function (i) { if (s.indexOf(i) < 0) s.push(i); }); put('wb.notices.read.v1', JSON.stringify(s)); }
  function counter() {
    var n = WB.unread();
    $$('.notification-trigger').forEach(function (b) {
      var c = $(':scope>.w2-count', b);
      if (!n) { if (c) c.remove(); return; }
      if (!c) { c = el('span', 'w2-count'); c.setAttribute('aria-hidden', 'true'); b.appendChild(c); }
      c.textContent = n > 9 ? '9+' : String(n); b.setAttribute('aria-label', 'Notifications, ' + n + ' unread');
    });
  }
  var nFilter = 'all';
  function notes(dlg) {
    var empty = $('.notice-empty', dlg), box = $(':scope>.w2-notes', dlg);
    if (!box) { box = el('div', 'w2-notes'); box.setAttribute('data-modal-scroll', ''); dlg.appendChild(box); }
    if (empty) empty.classList.add('w2-hide');
    box.textContent = '';
    var list = NOTES.filter(function (n) { return nFilter === 'all' || !isRead(n); });
    var seg = el('div', 'w2-seg'); seg.setAttribute('role', 'group');
    [['all', 'All'], ['unread', 'Unread (' + WB.unread() + ')']].forEach(function (f) {
      var b = el('button', null, f[1]); b.type = 'button'; b.setAttribute('aria-pressed', String(nFilter === f[0])); b.addEventListener('click', function () { nFilter = f[0]; notes(dlg); }); seg.appendChild(b);
    });
    var mark = link('Mark all as read', function () { markRead(NOTES.map(function (n) { return n.id; })); counter(); notes(dlg); }); if (!WB.unread()) mark.disabled = true;
    add(box, add(el('div', 'w2-notes-bar'), seg, mark));
    if (!list.length) add(box, WB.empty({ icon: 'bell', title: 'You are all caught up', text: nFilter === 'unread' ? 'No unread notifications.' : 'Deposits, bonuses and account alerts will show up here.', bare: true }));
    list.forEach(function (n) {
      var it = el('div', 'w2-note-item' + (isRead(n) ? '' : ' unread')); it.tabIndex = 0; it.setAttribute('role', 'button');
      var top = add(el('div', 'top'), el('strong', null, n.t), el('span', 'w2-chip ' + n.st[0], n.st[1]));
      var done = function () { markRead([n.id]); counter(); notes(dlg); };
      it.addEventListener('click', done); it.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); done(); } });
      add(it, add(el('span', 'ic ' + n.tone), ic(n.icon)), add(el('div'), top, el('p', null, n.b), add(el('div', 'meta'), isRead(n) ? null : el('i', 'w2-dot'), doc.createTextNode(n.ago))));
      box.appendChild(it);
    });
    var foot = el('a', 'w2-link', 'Notification settings'); foot.href = 'account.html#settings'; foot.style.justifySelf = 'center'; box.appendChild(foot);
  }
  function watchNotes() {
    var d = $('#notification-dialog'); if (!d || d.getAttribute('data-w2')) return; d.setAttribute('data-w2', '1');
    new MutationObserver(function () { if (d.open) notes(d); }).observe(d, { attributes: true, attributeFilter: ['open'] });
    if (d.open) notes(d);
  }
  WB.notes = NOTES;

  /* ---------- game card: Favorite lives in the hover menu ---------- */
  function idOf(h) { var m = /[?&]title=([^&]+)/.exec(h || ''); if (m) return decodeURIComponent(m[1]); m = /\/game\/([^?#]+)/.exec(h || ''); return m ? m[1].replace('/', '-') : ''; }
  function favList() { try { return window.wbFav && window.wbFav.list ? window.wbFav.list : null; } catch (e) { return null; } }
  function isFav(id) { var l = favList(); if (l) return l.some(function (h) { return idOf(h) === id; }); try { return (JSON.parse(get('wb.fav.v1') || '[]')).indexOf(id) > -1; } catch (e) { return false; } }
  function toggleFav(id) {
    var l = favList(), on = !isFav(id);
    if (l && window.wbFav.toggle) { var h = l.filter(function (x) { return idOf(x) === id; })[0] || ('https://whalebet.gg/game/' + id.replace('-', '/')); window.wbFav.toggle(h); }
    else { var s = []; try { s = JSON.parse(get('wb.fav.v1') || '[]'); } catch (e) {} s = on ? s.concat(id) : s.filter(function (x) { return x !== id; }); put('wb.fav.v1', JSON.stringify(s)); }
    return on;
  }
  WB.isFav = isFav; WB.toggleFav = toggleFav;
  doc.addEventListener('pointerover', function (e) {
    var li = e.target.closest && e.target.closest('li.game'); if (!li) return; var b = $('.wb-qp-fav', li); if (!b) return;
    var a = $(':scope>a[href*="title="]', li); if (a) b.setAttribute('aria-pressed', String(isFav(idOf(a.getAttribute('href')))));
  }, true);
  doc.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('.wb-qp-fav'); if (!b) return; e.preventDefault(); e.stopPropagation();
    var li = b.closest('li.game'), a = $(':scope>a[href*="title="]', li); if (!a) return; var on = toggleFav(idOf(a.getAttribute('href')));
    b.setAttribute('aria-pressed', String(on)); b.setAttribute('aria-label', on ? 'Remove from favorites' : 'Add to favorites');
    WB.toast({ type: 'success', title: on ? 'Added to favorites' : 'Removed from favorites', ms: 2200 });
  }, true);

  /* ---------- guest state (preview of the signed-out header) ---------- */
  function guest() { return root.hasAttribute('data-w2-guest'); }
  function setGuest(on) { try { sessionStorage.setItem('wb.guest', on ? '1' : '0'); } catch (e) {} if (on) root.setAttribute('data-w2-guest', ''); else root.removeAttribute('data-w2-guest'); }
  try { if (sessionStorage.getItem('wb.guest') === '1') root.setAttribute('data-w2-guest', ''); } catch (e) {}
  function guestBar() {
    var h = $('.header .head-actions'); if (!h || $(':scope>.w2-guest-actions', h)) return;
    var g = el('div', 'w2-guest-actions'); add(g, btn('quiet', 'Log in', function () { WB.open('login'); }), btn('', 'Sign up', function () { WB.open('register'); })); h.appendChild(g);
  }
  doc.addEventListener('click', function (e) {
    var t = e.target.closest && e.target.closest('#profile-menu a, #profile-menu button'); if (!t || !/^\s*Log out\s*$/i.test(t.textContent)) return;
    e.preventDefault(); e.stopPropagation(); e.stopImmediatePropagation();
    var pm = $('#profile-menu'); if (pm && pm.close) pm.close();
    setGuest(true); WB.toast({ type: 'info', title: 'You are logged out', text: 'See you soon.' }); if (/account/.test(location.pathname)) setTimeout(function () { location.reload(); }, 600);
  }, true);

  /* ---------- dialogs ---------- */
  function dlg(id, wide) {
    var d = $('#' + id); if (d) return d;
    d = el('dialog', 'w2-dlg' + (wide ? ' wide' : '')); d.id = id; d.setAttribute('aria-labelledby', id + '-t');
    d.addEventListener('click', function (e) { if (e.target === d) d.close(); }); doc.body.appendChild(d); return d;
  }
  function shell(d, title, opts) {
    opts = opts || {}; d.textContent = '';
    var h = el('h2', null, title); h.id = d.id + '-t';
    var x = el('button', 'w2-icon-btn'); x.type = 'button'; x.setAttribute('aria-label', 'Close'); x.appendChild(ic('x')); x.addEventListener('click', function () { d.close(); });
    var head = el('div', 'w2-dlg-head');
    if (opts.back) { var b = el('button', 'w2-icon-btn back'); b.type = 'button'; b.setAttribute('aria-label', 'Back'); b.appendChild(ic('back')); b.addEventListener('click', opts.back); head.appendChild(b); }
    var t = el('div'); t.style.flex = '1'; t.appendChild(h); head.appendChild(t); head.appendChild(x);
    var body = el('div', 'w2-dlg-body'); body.setAttribute('data-modal-scroll', '');
    add(d, add(el('div', 'w2-dlg-in'), head, body)); return body;
  }
  function field(o) {
    var f = el('div', 'w2-field'), id = 'f' + Math.random().toString(36).slice(2, 8), box = el('div', 'w2-input'), i;
    if (o.select) { i = el('select'); o.select.forEach(function (v) { var arr = typeof v !== 'string', op = el('option', null, arr ? v[1] : v); op.value = arr ? v[0] : v; i.appendChild(op); }); }
    else { i = el('input'); i.type = o.type || 'text'; if (o.ph) i.placeholder = o.ph; }
    i.id = id; if (o.name) i.name = o.name; if (o.auto) i.autocomplete = o.auto; if (o.max) i.maxLength = o.max; if (o.value) i.value = o.value;
    var lab = el('label'); lab.htmlFor = id; lab.appendChild(el('span', null, o.label));
    if (o.aside) lab.appendChild(o.aside);
    var msg = el('p', 'w2-msg'); msg.hidden = true; msg.id = id + '-e'; i.setAttribute('aria-describedby', msg.id);
    if (o.icon) box.appendChild(ic(o.icon)); box.appendChild(i);
    if (o.type === 'password') {
      var t = el('button', 'w2-icon-btn'); t.type = 'button'; t.setAttribute('aria-label', 'Show password'); t.appendChild(ic('eye'));
      t.addEventListener('click', function () { var s = i.type === 'password'; i.type = s ? 'text' : 'password'; t.textContent = ''; t.appendChild(ic(s ? 'eyeoff' : 'eye')); t.setAttribute('aria-label', s ? 'Hide password' : 'Show password'); }); box.appendChild(t);
    }
    add(f, lab, box, msg, o.hint ? el('p', 'w2-hint', o.hint) : null);
    f.input = i; f.fail = function (m) { f.classList.add('err'); i.setAttribute('aria-invalid', 'true'); msg.textContent = ''; msg.appendChild(ic('alert', 'sm')); msg.appendChild(doc.createTextNode(m)); msg.hidden = false; };
    f.clear = function () { f.classList.remove('err'); i.removeAttribute('aria-invalid'); msg.hidden = true; };
    i.addEventListener('input', f.clear); return f;
  }
  function busy(b, ms, fn) { b.setAttribute('aria-busy', 'true'); setTimeout(function () { b.removeAttribute('aria-busy'); fn(); }, ms || 800); }
  function codeBoxes(onDone) {
    var w = el('div', 'w2-code'), ins = [];
    for (var i = 0; i < 6; i++) (function (k) {
      var n = el('input'); n.inputMode = 'numeric'; n.maxLength = 1; n.autocomplete = k ? 'off' : 'one-time-code'; n.setAttribute('aria-label', 'Digit ' + (k + 1)); ins.push(n);
      n.addEventListener('input', function () { n.value = n.value.replace(/\D/g, ''); w.classList.remove('err'); if (n.value && ins[k + 1]) ins[k + 1].focus(); if (ins.every(function (x) { return x.value; })) onDone(ins.map(function (x) { return x.value; }).join('')); });
      n.addEventListener('keydown', function (e) { if (e.key === 'Backspace' && !n.value && ins[k - 1]) ins[k - 1].focus(); });
      n.addEventListener('paste', function (e) { var t = (e.clipboardData || window.clipboardData).getData('text').replace(/\D/g, '').slice(0, 6); if (!t) return; e.preventDefault(); t.split('').forEach(function (c, j) { ins[j].value = c; }); (ins[Math.min(t.length, 5)]).focus(); if (t.length === 6) onDone(t); }); w.appendChild(n);
    })(i);
    w.fail = function () { w.classList.add('err'); ins.forEach(function (x) { x.value = ''; }); ins[0].focus(); }; return w;
  }
  function resend(sec) {
    var b = link('Resend code', function () { if (b.disabled) return; WB.toast({ type: 'success', title: 'Code sent', ms: 2200 }); start(30); }); var t;
    function start(n) { b.disabled = true; var s = n; b.textContent = 'Resend code in ' + s + 's'; clearInterval(t); t = setInterval(function () { s--; if (s <= 0) { clearInterval(t); b.disabled = false; b.textContent = 'Resend code'; } else b.textContent = 'Resend code in ' + s + 's'; }, 1000); }
    start(sec || 30); b.style.justifySelf = 'center'; return b;
  }
  function score(p) { var s = 0; if (p.length >= 8) s++; if (/\d/.test(p)) s++; if (/[a-z]/.test(p) && /[A-Z]/.test(p)) s++; if (p.length >= 12 && /[^A-Za-z0-9]/.test(p)) s++; return p ? Math.max(1, s) : 0; }
  function success(title, text, actions) { return WB.empty({ tone: 'success', icon: 'check', title: title, text: text, actions: actions, bare: true }); }

  /* ----- sign in / register / recover ----- */
  var A;
  function auth(view, data) {
    A = dlg('w2-auth'); var fn = ({ login: vLogin, register: vRegister, verify: vVerify, welcome: vWelcome, forgot: vForgot, newpass: vNewPass, done: vDone })[view] || vLogin; fn(data || {});
    if (!A.open) A.showModal();
  }
  function vLogin() {
    var b = shell(A, 'Welcome back'), id = field({ label: 'Email or username', icon: 'user', ph: 'name@example.com', auto: 'username' }), pw = field({ label: 'Password', icon: 'lock', type: 'password', ph: 'Your password', auto: 'current-password', aside: link('Forgot password?', function () { auth('forgot'); }) });
    var rem = el('label', 'w2-check'), cb = el('input'); cb.type = 'checkbox'; cb.checked = true; add(rem, cb, el('span', null, 'Keep me signed in on this device'));
    var note = el('div'), go = btn('block', 'Log in'); go.type = 'submit';
    var f = el('form', 'w2-form'); f.noValidate = true; add(f, id, pw, rem, note, go);
    f.addEventListener('submit', function (e) {
      e.preventDefault(); note.textContent = ''; var bad = 0;
      if (!id.input.value.trim()) { id.fail('Enter your email or username'); bad++; } if (!pw.input.value) { pw.fail('Enter your password'); bad++; } if (bad) return;
      busy(go, 900, function () {
        if (pw.input.value === 'wrong') { add(note, add(el('div', 'w2-note err'), ic('alert'), el('span', null, 'Email or password is incorrect. You have 4 attempts left.'))); return; }
        setGuest(false); A.close(); WB.toast({ type: 'success', title: 'Welcome back, ReefRunner', text: 'You are signed in.' }); if (/account/.test(location.pathname)) setTimeout(function () { location.reload(); }, 700);
      });
    });
    var alt = el('div', 'w2-alt'); ['Google', 'Apple', 'Telegram'].forEach(function (n) { alt.appendChild(btn('quiet', n, function () { WB.toast({ type: 'info', title: n + ' sign-in', text: 'Opens the provider’s own consent screen.' }); })); });
    add(b, f, el('div', 'w2-or', 'or continue with'), alt, add(el('p', 'w2-foot-line'), doc.createTextNode('New to WhaleBet? '), link('Create an account', function () { auth('register'); })));
  }
  function vRegister() {
    var b = shell(A, 'Create your account'), em = field({ label: 'Email', icon: 'mail', type: 'email', ph: 'name@example.com', auto: 'email' }), un = field({ label: 'Username', icon: 'user', ph: '3–16 letters or numbers', auto: 'username', max: 16, hint: 'Shown in chat and on leaderboards. You cannot change it later.' });
    var pw = field({ label: 'Password', icon: 'lock', type: 'password', ph: 'At least 8 characters', auto: 'new-password' });
    var st = el('div', 'w2-strength'); st.dataset.s = '0'; add(st, el('i'), el('i'), el('i'), el('i'));
    var rules = el('ul', 'w2-rules'), RL = [['8 or more characters', function (p) { return p.length >= 8; }], ['A number', function (p) { return /\d/.test(p); }], ['Upper and lower case letters', function (p) { return /[a-z]/.test(p) && /[A-Z]/.test(p); }]];
    RL.forEach(function (r) { var li = el('li'); add(li, ic('check', 'sm'), el('span', null, r[0])); rules.appendChild(li); });
    pw.input.addEventListener('input', function () { st.dataset.s = String(score(pw.input.value)); $$('li', rules).forEach(function (li, i) { li.classList.toggle('ok', RL[i][1](pw.input.value)); }); });
    var promo = el('div'), pf = field({ label: 'Promo code (optional)', icon: 'gift', ph: 'Enter code' }); pf.hidden = true;
    var pl = link('Have a promo code?', function () { pf.hidden = false; pl.remove(); pf.input.focus(); }); pl.style.justifySelf = 'start'; add(promo, pl, pf);
    var age = el('label', 'w2-check'), cb = el('input'); cb.type = 'checkbox'; var ageT = el('span'); ageT.appendChild(doc.createTextNode('I am 18 or older and I accept the ')); var t1 = el('a', null, 'Terms'); t1.href = 'terms.html'; t1.target = '_blank'; var t2 = el('a', null, 'Privacy Notice'); t2.href = 'privacy.html'; t2.target = '_blank'; add(ageT, t1, doc.createTextNode(' and '), t2, doc.createTextNode('.')); add(age, cb, ageT);
    var ageErr = el('p', 'w2-msg'); ageErr.hidden = true; ageErr.appendChild(ic('alert', 'sm')); ageErr.appendChild(doc.createTextNode('You must accept to continue'));
    cb.addEventListener('change', function () { ageErr.hidden = true; });
    var go = btn('block', 'Create account'); go.type = 'submit';
    var f = el('form', 'w2-form'); f.noValidate = true; add(f, em, un, add(el('div', 'w2-field'), pw, st, rules), promo, age, ageErr, go);
    f.addEventListener('submit', function (e) {
      e.preventDefault(); var bad = 0;
      if (!/^\S+@\S+\.\S+$/.test(em.input.value)) { em.fail('Enter a valid email address'); bad++; }
      if (!/^[A-Za-z0-9_]{3,16}$/.test(un.input.value)) { un.fail('Use 3–16 letters, numbers or underscores'); bad++; } else if (un.input.value.toLowerCase() === 'reefrunner') { un.fail('That username is taken. Try another.'); bad++; }
      if (score(pw.input.value) < 3) { pw.fail('Choose a stronger password'); bad++; } if (!cb.checked) { ageErr.hidden = false; bad++; } if (bad) return;
      busy(go, 900, function () { auth('verify', { email: em.input.value, next: 'welcome' }); });
    });
    var alt = el('div', 'w2-alt'); ['Google', 'Apple', 'Telegram'].forEach(function (n) { alt.appendChild(btn('quiet', n, function () { WB.toast({ type: 'info', title: n + ' sign-up', text: 'Opens the provider’s own consent screen.' }); })); });
    add(b, f, el('div', 'w2-or', 'or sign up with'), alt, add(el('p', 'w2-foot-line'), doc.createTextNode('Already have an account? '), link('Log in', function () { auth('login'); })));
  }
  function vVerify(d) {
    var b = shell(A, 'Check your email', { back: function () { auth(d.next === 'newpass' ? 'forgot' : 'register'); } });
    var note = el('div'); var c = codeBoxes(function (v) {
      note.textContent = ''; if (v === '000000') { c.fail(); add(note, add(el('div', 'w2-note err'), ic('alert'), el('span', null, 'That code is not right. Check the email and try again.'))); return; }
      busy(go, 700, function () { auth(d.next === 'newpass' ? 'newpass' : 'welcome', d); });
    });
    var go = btn('block', 'Verify'); go.addEventListener('click', function () { c.querySelector('input').focus(); });
    add(b, el('p', 'w2-lead', 'We sent a 6-digit code to ' + (d.email || 'your email') + '. It is valid for 10 minutes.'), c, note, go, resend(30));
    setTimeout(function () { var f = $('input', c); if (f) f.focus(); }, 50);
  }
  function vWelcome() {
    var b = shell(A, 'You are in'); add(b, success('Welcome to WhaleBet', 'Your account is ready. Make a first deposit to start with the +500% welcome bonus.', [btn('', 'Make a deposit', function () { A.close(); setGuest(false); if (window.WBWallet) window.WBWallet.open('deposit'); }), btn('quiet', 'Explore the lobby', function () { A.close(); setGuest(false); })]),
      add(el('div', 'w2-note'), ic('shield'), el('span', null, 'Verify your identity any time to unlock withdrawals. It takes about five minutes.')));
    setGuest(false);
  }
  function vForgot() {
    var b = shell(A, 'Reset your password', { back: function () { auth('login'); } }), em = field({ label: 'Email', icon: 'mail', type: 'email', ph: 'name@example.com', auto: 'email' }), go = btn('block', 'Send reset code'); go.type = 'submit';
    var f = el('form', 'w2-form'); f.noValidate = true; add(f, em, go);
    f.addEventListener('submit', function (e) { e.preventDefault(); if (!/^\S+@\S+\.\S+$/.test(em.input.value)) { em.fail('Enter a valid email address'); return; } busy(go, 800, function () { auth('verify', { email: em.input.value, next: 'newpass' }); }); });
    add(b, el('p', 'w2-lead', 'Enter the email you signed up with. If it matches an account, we will send a 6-digit code.'), f);
  }
  function vNewPass(d) {
    var b = shell(A, 'Choose a new password'), pw = field({ label: 'New password', icon: 'lock', type: 'password', ph: 'At least 8 characters', auto: 'new-password' }), p2 = field({ label: 'Repeat password', icon: 'lock', type: 'password', ph: 'Repeat the password', auto: 'new-password' });
    var st = el('div', 'w2-strength'); st.dataset.s = '0'; add(st, el('i'), el('i'), el('i'), el('i')); pw.input.addEventListener('input', function () { st.dataset.s = String(score(pw.input.value)); });
    var go = btn('block', 'Update password'); go.type = 'submit'; var f = el('form', 'w2-form'); f.noValidate = true; add(f, add(el('div', 'w2-field'), pw, st), p2, go);
    f.addEventListener('submit', function (e) { e.preventDefault(); var bad = 0; if (score(pw.input.value) < 3) { pw.fail('Use 8+ characters with a number and both letter cases'); bad++; } if (p2.input.value !== pw.input.value) { p2.fail('Passwords do not match'); bad++; } if (bad) return; busy(go, 800, function () { auth('done'); }); });
    add(b, f);
  }
  function vDone() { var b = shell(A, 'Password updated'); add(b, success('All set', 'Your password was changed. We signed you out on your other devices.', [btn('', 'Log in', function () { auth('login'); })])); }
  WB.auth = auth;

  /* ----- KYC ----- */
  var K, KS = { step: 1, doc: 'Passport', files: {}, data: {} };
  function kycState() { return get('wb.kyc.v1') || 'none'; }
  WB.kycState = kycState;
  function kycSteps(n) { var o = el('ol', 'w2-steps'); ['Details', 'Document', 'Selfie', 'Review'].forEach(function (s, i) { var li = el('li', i + 1 < n ? 'done' : i + 1 === n ? 'on' : '', (i + 1) + '. ' + s); o.appendChild(li); }); return o; }
  function kyc(view) {
    K = dlg('w2-kyc', true);
    if (view === 'review' || view === 'verified' || view === 'rejected') kStatus(view); else if (kycState() === 'review' || kycState() === 'verified') kStatus(kycState()); else kStep(KS.step || 1);
    if (!K.open) K.showModal();
  }
  function dropzone(key, label, hint, icon) {
    var z = el('label', 'w2-drop' + (KS.files[key] ? ' has' : '')), inp = el('input'); inp.type = 'file'; inp.accept = 'image/*,application/pdf';
    var line = KS.files[key] ? add(el('span'), el('strong', null, KS.files[key])) : el('strong', null, label);
    add(z, ic(KS.files[key] ? 'check' : icon || 'upload'), line, el('small', null, KS.files[key] ? 'Click to replace' : hint), inp);
    inp.addEventListener('change', function () { if (inp.files && inp.files[0]) { KS.files[key] = inp.files[0].name; kStep(KS.step); } });
    z.addEventListener('keydown', function (e) { if (e.key === 'Enter') inp.click(); }); z.tabIndex = 0; z.dataset.key = key; return z;
  }
  function kStep(n) {
    KS.step = n; var b = shell(K, 'Verify your identity', { back: n > 1 ? function () { kStep(n - 1); } : null }); b.appendChild(kycSteps(n));
    var f = el('form', 'w2-form'); f.noValidate = true; var next = btn('block', n === 4 ? 'Submit for review' : 'Continue'); next.type = 'submit'; var errs = [];
    if (n === 1) {
      var fn = field({ label: 'First name', ph: 'As on your document', value: KS.data.fn }), ln = field({ label: 'Last name', ph: 'As on your document', value: KS.data.ln }), dob = field({ label: 'Date of birth', type: 'date', value: KS.data.dob }), co = field({ label: 'Country of residence', select: ['Georgia', 'Armenia', 'Brazil', 'Canada', 'Germany', 'India', 'Nigeria', 'Türkiye', 'United Kingdom'] }), ad = field({ label: 'Address', ph: 'Street and number', value: KS.data.ad }), ci = field({ label: 'City', ph: 'City', value: KS.data.ci }), zp = field({ label: 'Postcode', ph: 'Postcode', value: KS.data.zp });
      add(f, add(el('div', 'w2-two'), fn, ln), add(el('div', 'w2-two'), dob, co), ad, add(el('div', 'w2-two'), ci, zp), add(el('div', 'w2-note'), ic('lock'), el('span', null, 'We use this only to verify who you are. It is encrypted and never shown to other players.')), next);
      errs = [[fn, 'Enter your first name'], [ln, 'Enter your last name'], [dob, 'Enter your date of birth'], [ad, 'Enter your address'], [ci, 'Enter your city'], [zp, 'Enter your postcode']];
      f.addEventListener('submit', function (e) { e.preventDefault(); var bad = 0; errs.forEach(function (x) { if (!x[0].input.value.trim()) { x[0].fail(x[1]); bad++; } }); var d = new Date(dob.input.value); if (dob.input.value && (Date.now() - d.getTime()) / 31557600000 < 18) { dob.fail('You must be 18 or older'); bad++; } if (bad) return; KS.data = { fn: fn.input.value, ln: ln.input.value, dob: dob.input.value, ad: ad.input.value, ci: ci.input.value, zp: zp.input.value, co: co.input.value }; kStep(2); });
    } else if (n === 2) {
      var seg = el('div', 'w2-seg'); ['Passport', 'ID card', 'Driver’s licence'].forEach(function (t) { var s = el('button', null, t); s.type = 'button'; s.setAttribute('aria-pressed', String(KS.doc === t)); s.addEventListener('click', function () { KS.doc = t; kStep(2); }); seg.appendChild(s); });
      var err = el('p', 'w2-msg'); err.hidden = true; err.appendChild(ic('alert', 'sm')); err.appendChild(doc.createTextNode('Upload every side of your document'));
      add(f, seg, dropzone('front', KS.doc === 'Passport' ? 'Photo page' : 'Front side', 'JPG, PNG or PDF, up to 10 MB', 'doc'), KS.doc === 'Passport' ? null : dropzone('back', 'Back side', 'JPG, PNG or PDF, up to 10 MB', 'doc'), err,
        add(el('ul', 'w2-rules'), add(el('li'), ic('check', 'sm'), el('span', null, 'All four corners and all text are visible')), add(el('li'), ic('check', 'sm'), el('span', null, 'Not expired, in colour, no glare')), add(el('li'), ic('check', 'sm'), el('span', null, 'No edits or filters'))), next);
      f.addEventListener('submit', function (e) { e.preventDefault(); if (!KS.files.front || (KS.doc !== 'Passport' && !KS.files.back)) { err.hidden = false; return; } kStep(3); });
    } else if (n === 3) {
      var e3 = el('p', 'w2-msg'); e3.hidden = true; e3.appendChild(ic('alert', 'sm')); e3.appendChild(doc.createTextNode('Add a selfie to continue'));
      add(f, el('p', 'w2-lead', 'Take a clear photo of your face next to nothing else. We compare it with your document.'), dropzone('selfie', 'Take or upload a selfie', 'Face the camera, good light, no hat or glasses', 'camera'), e3,
        add(el('ul', 'w2-rules'), add(el('li'), ic('check', 'sm'), el('span', null, 'Your whole face is in the frame')), add(el('li'), ic('check', 'sm'), el('span', null, 'Plain background, even light'))), next);
      f.addEventListener('submit', function (e) { e.preventDefault(); if (!KS.files.selfie) { e3.hidden = false; return; } kStep(4); });
    } else {
      var kv = el('ul', 'w2-kv'), d = KS.data;
      [['Name', (d.fn || '') + ' ' + (d.ln || '')], ['Date of birth', d.dob || ''], ['Address', [d.ad, d.ci, d.zp, d.co].filter(Boolean).join(', ')], ['Document', KS.doc + ' · ' + (KS.files.front || '')], ['Selfie', KS.files.selfie || '']].forEach(function (r) { add(kv, add(el('li'), add(el('div'), el('small', null, r[0]), el('strong', null, r[1])))); });
      var cb = el('input'); cb.type = 'checkbox'; var ck = add(el('label', 'w2-check'), cb, el('span', null, 'I confirm these documents are mine and the details are correct.')); var e4 = el('p', 'w2-msg'); e4.hidden = true; e4.appendChild(ic('alert', 'sm')); e4.appendChild(doc.createTextNode('Please confirm to submit'));
      add(f, kv, ck, e4, next); f.addEventListener('submit', function (e) { e.preventDefault(); if (!cb.checked) { e4.hidden = false; return; } busy(next, 1000, function () { put('wb.kyc.v1', 'review'); window.dispatchEvent(new Event('wb:kyc')); kStatus('review'); }); });
    }
    b.appendChild(f);
  }
  function kStatus(state) {
    var b = shell(K, 'Identity verification');
    if (state === 'verified') { put('wb.kyc.v1', 'verified'); add(b, success('You are verified', 'Level 2 is unlocked: higher withdrawal limits and faster payouts.', [btn('', 'Done', function () { K.close(); })])); window.dispatchEvent(new Event('wb:kyc')); return; }
    if (state === 'rejected') { put('wb.kyc.v1', 'rejected'); add(b, WB.empty({ tone: 'error', icon: 'alert', title: 'We could not verify you', text: 'The document photo was too blurry to read. Upload a sharper photo and try again.', actions: [btn('', 'Try again', function () { KS = { step: 2, doc: 'Passport', files: {}, data: KS.data }; put('wb.kyc.v1', 'none'); kStep(2); }), btn('quiet', 'Contact support', function () { location.href = 'support.html'; })], bare: true })); window.dispatchEvent(new Event('wb:kyc')); return; }
    var tl = el('ul', 'w2-timeline'); [['done', 'check', 'Submitted', 'We received your documents.'], ['now', 'clock', 'In review', 'A specialist is checking them. This usually takes 10 minutes to 24 hours.'], ['', 'check', 'Decision', 'We will email you and notify you here.']].forEach(function (s) { add(tl, add(el('li', s[0]), add(el('span', 'd'), ic(s[1])), add(el('div'), el('strong', null, s[2]), doc.createTextNode(s[3])))); });
    add(b, add(el('div', 'w2-state bare'), add(el('span', 'ic'), ic('clock')), el('h3', null, 'Your documents are under review'), el('p', null, 'You can keep playing while we check. Withdrawals above the Level 1 limit unlock after approval.')), tl, btn('quiet block', 'Close', function () { K.close(); }));
  }
  WB.kyc = kyc;

  WB.open = function (name) {
    if (/^kyc/.test(name)) return kyc(name.split('-')[1]);
    if (name === 'login' || name === 'register' || name === 'forgot') { if (!guest()) setGuest(true); } auth(name);
  };

  /* ---------- boot ---------- */
  function sweep() { badges(); counter(); watchNotes(); guestBar(); }
  var q = false; function tick() { if (q) return; q = true; requestAnimationFrame(function () { q = false; sweep(); }); }
  new MutationObserver(tick).observe(doc.body, { childList: true, subtree: true });
  sweep();
  var navUrl = ''; try { navUrl = performance.getEntriesByType('navigation')[0].name; } catch (e) {}
  var m = /[?&]modal=([a-z]+)/.exec(navUrl + '&' + location.search);
  if (m && /^(login|register|forgot|kyc)$/.test(m[1])) setTimeout(function () { WB.open(m[1]); }, 400);
})();
