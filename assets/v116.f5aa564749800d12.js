/* v116 runtime: native emoji picker, support messenger, footer help links, leaderboard (weekly / monthly) */
(function () {
  'use strict';
  var ES = document.documentElement.lang === 'es';
  var D = {
    'Support': 'Soporte', 'Hi! How can we help you today?': '¡Hola! ¿En qué podemos ayudarte?', 'Close': 'Cerrar', 'Type a message…': 'Escribe un mensaje…', 'Send message': 'Enviar mensaje',
    'Deposits & withdrawals': 'Depósitos y retiros', 'Account access': 'Acceso a la cuenta', 'Responsible gaming': 'Juego responsable', 'Thanks. A support agent will join this chat shortly.': 'Gracias. Un agente de soporte se unirá al chat en breve.',
    'Replies from the WhaleBet team': 'Respuestas del equipo de WhaleBet', 'Help center': 'Centro de ayuda', 'Email support': 'Soporte por correo', 'Report a problem': 'Informar de un problema',
    'Leaderboard': 'Clasificación', 'Weekly': 'Semanal', 'Monthly': 'Mensual', 'Prize pool': 'Premio total', 'Ends in': 'Termina en', 'Score': 'Puntuación', 'Prize': 'Premio', 'Player': 'Jugador', 'You': 'Tú', 'Your rank': 'Tu puesto', 'pts': 'pts',
    'Search emoji': 'Buscar emoji', 'No emoji found': 'No se encontraron emoji', 'Recent': 'Recientes', 'Weekly standings': 'Clasificación semanal', 'Monthly standings': 'Clasificación mensual', 'Standings': 'Clasificación'
  };
  function t(s) { return ES && D[s] ? D[s] : s; }
  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
  function lsGet(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function lsSet(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  var NS = 'http://www.w3.org/2000/svg';
  function icon(d) { var s = document.createElementNS(NS, 'svg'); s.setAttribute('viewBox', '0 0 24 24'); s.setAttribute('fill', 'none'); s.setAttribute('stroke', 'currentColor'); s.setAttribute('stroke-width', '2'); s.setAttribute('stroke-linecap', 'round'); s.setAttribute('stroke-linejoin', 'round'); s.setAttribute('aria-hidden', 'true'); var p = document.createElementNS(NS, 'path'); p.setAttribute('d', d); s.appendChild(p); return s; }
  var I_X = 'M18 6 6 18M6 6l12 12', I_SEND = 'm22 2-7 20-4-9-9-4zM22 2 11 13', I_HEAD = 'M4 15v-3a8 8 0 0 1 16 0v3M4 14h3v6H5a1 1 0 0 1-1-1zM20 14h-3v6h2a1 1 0 0 0 1-1z';

  /* ---------- emoji picker ---------- */
  var RKEY = 'wb.emoji.recent';
  function recent() { try { var r = JSON.parse(lsGet(RKEY) || '[]'); return Array.isArray(r) ? r.slice(0, 16) : []; } catch (e) { return []; } }
  function pushRecent(e) { var r = recent().filter(function (x) { return x !== e; }); r.unshift(e); lsSet(RKEY, JSON.stringify(r.slice(0, 16))); }
  function putEmoji(form, em) {
    var inp = form.querySelector('input'); if (!inp || inp.disabled) return;
    var max = inp.maxLength > 0 ? inp.maxLength : 1e9; var start = inp.selectionStart == null ? inp.value.length : inp.selectionStart, end = inp.selectionEnd == null ? start : inp.selectionEnd;
    var v = inp.value.slice(0, start) + em + inp.value.slice(end); if (v.length > max) return;
    var set = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set; set.call(inp, v);
    inp.dispatchEvent(new Event('input', { bubbles: true })); inp.focus(); var pos = start + em.length; try { inp.setSelectionRange(pos, pos); } catch (e) {}
    pushRecent(em);
  }
  function buildPicker(form) {
    var data = window.WB_EMOJI || [];
    var box = el('div'); box.id = 'wb-emoji'; box.hidden = true; box.setAttribute('role', 'group'); box.setAttribute('aria-label', 'Emoji');
    var tabs = el('div', 'em-tabs'), search = el('input', 'em-search'), grid = el('div', 'em-grid');
    search.type = 'search'; search.placeholder = t('Search emoji'); search.setAttribute('aria-label', t('Search emoji')); search.autocomplete = 'off';
    var cats = [[t('Recent'), '🕘', null]].concat(data), cur = 1;
    function paint() {
      grid.textContent = ''; var q = search.value.trim().toLowerCase(), list;
      if (q) { list = []; data.forEach(function (c) { c[2].forEach(function (e) { if (e[1].indexOf(q) > -1) list.push(e[0]); }); }); list = list.slice(0, 160); }
      else if (cur === 0) { list = recent(); if (!list.length) { cur = 1; return paint(); } }
      else list = cats[cur][2].map(function (e) { return e[0]; });
      if (!list.length) { grid.appendChild(el('div', 'em-none', t('No emoji found'))); return; }
      var h = el('div', 'em-h', q ? t('Search emoji') : cats[cur][0]); grid.appendChild(h);
      var f = document.createDocumentFragment();
      list.forEach(function (e) { var b = el('button', null, e); b.type = 'button'; b.setAttribute('data-e', e); f.appendChild(b); }); grid.appendChild(f);
      Array.prototype.forEach.call(tabs.children, function (b, i) { b.setAttribute('aria-pressed', String(!q && i === cur)); });
    }
    cats.forEach(function (c, i) { var b = el('button', null, c[1]); b.type = 'button'; b.setAttribute('aria-label', c[0]); b.title = c[0]; b.addEventListener('click', function () { cur = i; search.value = ''; grid.scrollTop = 0; paint(); }); tabs.appendChild(b); });
    grid.addEventListener('click', function (e) { var b = e.target.closest('button[data-e]'); if (b) putEmoji(form, b.getAttribute('data-e')); });
    search.addEventListener('input', paint); search.addEventListener('keydown', function (e) { if (e.key === 'Escape') { e.stopPropagation(); var tr = form.querySelector('.royal-emoji-trigger'); if (tr && tr.getAttribute('aria-expanded') === 'true') tr.click(); } });
    box.appendChild(tabs); box.appendChild(search); box.appendChild(grid);
    box._open = function () { cur = recent().length ? 0 : 1; search.value = ''; paint(); };
    return box;
  }
  function mountEmoji() {
    document.querySelectorAll('.sim-chat-composer').forEach(function (form) {
      var tr = form.querySelector('.royal-emoji-trigger'); if (!tr || form.querySelector('#wb-emoji,.wb-emoji')) return;
      var box = buildPicker(form); box.removeAttribute('id'); box.classList.add('wb-emoji'); form.appendChild(box);
      var cs = getComputedStyle(form); if (cs.position === 'static') form.style.position = 'relative';
      function sync() { var on = tr.getAttribute('aria-expanded') === 'true'; if (on && box.hidden) { box.hidden = false; box._open(); } else if (!on && !box.hidden) box.hidden = true; }
      new MutationObserver(sync).observe(tr, { attributes: true, attributeFilter: ['aria-expanded'] }); sync();
    });
  }

  /* ---------- support messenger ---------- */
  var sc = null;
  function placeSupport() {
    if (!sc || sc.hidden) return;
    if (matchMedia('(max-width:640px)').matches) { sc.style.right = sc.style.bottom = ''; return; }
    var dock = document.querySelector('.wb-dock'), r = dock && dock.getClientRects().length ? dock.getBoundingClientRect() : null;
    sc.style.right = (r ? Math.max(8, innerWidth - r.right) : 24) + 'px';
    sc.style.bottom = (r ? Math.max(8, innerHeight - r.top + 8) : 24) + 'px';
    sc.style.left = 'auto'; sc.style.top = 'auto';
  }
  function say(feed, text, who) { var m = el('div', 'sc-m ' + who, text); feed.appendChild(m); feed.scrollTop = feed.scrollHeight; return m; }
  function buildSupport() {
    sc = el('section'); sc.id = 'wb-support-chat'; sc.hidden = true; sc.setAttribute('role', 'dialog'); sc.setAttribute('aria-label', t('Support'));
    var head = el('div', 'sc-head'), av = el('span', 'sc-av'); av.appendChild(icon(I_HEAD));
    var tt = el('div', 'sc-t'); tt.appendChild(el('strong', null, t('Support'))); tt.appendChild(el('span', null, t('Replies from the WhaleBet team')));
    var x = el('button', 'sc-x'); x.type = 'button'; x.setAttribute('aria-label', t('Close')); x.appendChild(icon(I_X)); x.addEventListener('click', closeSupport);
    head.appendChild(av); head.appendChild(tt); head.appendChild(x);
    var feed = el('div', 'sc-feed'); feed.setAttribute('aria-live', 'polite');
    say(feed, t('Hi! How can we help you today?'), 'bot');
    var q = el('div', 'sc-q');
    [t('Deposits & withdrawals'), t('Account access'), t('Responsible gaming')].forEach(function (s) { var b = el('button', null, s); b.type = 'button'; b.addEventListener('click', function () { send(s); }); q.appendChild(b); });
    feed.appendChild(q);
    var form = el('form'), inp = el('input'), go = el('button'); inp.placeholder = t('Type a message…'); inp.maxLength = 500; inp.autocomplete = 'off'; inp.setAttribute('aria-label', t('Type a message…'));
    go.type = 'submit'; go.disabled = true; go.setAttribute('aria-label', t('Send message')); go.appendChild(icon(I_SEND));
    inp.addEventListener('input', function () { go.disabled = !inp.value.trim(); });
    function send(text) { text = String(text || '').trim(); if (!text) return; if (q.parentNode) q.remove(); say(feed, text, 'me'); inp.value = ''; go.disabled = true; setTimeout(function () { say(feed, t('Thanks. A support agent will join this chat shortly.'), 'bot'); }, 700); }
    form.addEventListener('submit', function (e) { e.preventDefault(); send(inp.value); });
    form.appendChild(inp); form.appendChild(go);
    sc.appendChild(head); sc.appendChild(feed); sc.appendChild(form); sc._inp = inp; document.body.appendChild(sc);
  }
  function setFab(on) { var f = document.querySelector('.wb-dock-fab[data-wb-dock="support-panel"]'); if (f) f.setAttribute('aria-expanded', String(on)); }
  function openSupport() {
    if (typeof window.Intercom === 'function') { window.Intercom('show'); return; }
    if (!sc) buildSupport(); sc.hidden = false; placeSupport(); setFab(true); setTimeout(function () { sc._inp.focus(); }, 0);
  }
  function closeSupport() { if (sc) sc.hidden = true; setFab(false); var f = document.querySelector('.wb-dock-fab[data-wb-dock="support-panel"]'); if (f) f.focus(); }
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('.wb-dock-fab[data-wb-dock="support-panel"],[aria-controls="support-panel"]'); if (!b) return;
    e.stopImmediatePropagation(); e.preventDefault(); if (sc && !sc.hidden) closeSupport(); else openSupport();
  }, true);
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && sc && !sc.hidden) { e.stopPropagation(); closeSupport(); return; }
    if ((e.key === 's' || e.key === 'S') && !e.ctrlKey && !e.metaKey && !e.altKey) {
      var a = document.activeElement, tag = a && a.tagName; if (a && (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || a.isContentEditable)) return;
      if (document.querySelector('.wb-dock-fab[data-wb-dock="support-panel"]')) { e.stopImmediatePropagation(); e.preventDefault(); openSupport(); }
    }
  }, true);
  addEventListener('resize', placeSupport);

  /* ---------- footer help links ---------- */
  function footerLinks() {
    var nav = document.querySelector('nav[aria-label="Support links"]'); if (!nav || nav.querySelector('a[data-wb116]')) return;
    var first = nav.querySelector('a'); if (!first) return;
    var defs = [[t('Help center'), 'support.html#help'], [t('Email support'), 'mailto:support@whalebet.gg'], [t('Report a problem'), 'mailto:support@whalebet.gg?subject=Problem%20report']];
    var after = first;
    defs.forEach(function (d) { var a = first.cloneNode(false); a.textContent = d[0]; a.setAttribute('href', d[1]); a.setAttribute('data-wb116', ''); after.after(a); after = a; });
  }
  function helpAnchor() { document.querySelectorAll('main h2').forEach(function (h) { if (/common questions/i.test(h.textContent) && !h.id) h.id = 'help'; }); if (location.hash === '#help') { var h = document.getElementById('help'); if (h && !h._wb) { h._wb = 1; h.scrollIntoView(); } } }

  /* ---------- leaderboard ---------- */
  function num(s) { return Number(String(s).replace(/[^0-9.]/g, '')) || 0; }
  function fmt(n) { return Math.round(n).toLocaleString('en-US'); }
  function hue(s) { var h = 0; for (var i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) % 360; return h; }
  function avatar(name, cls) { var a = el('span', 'lb-av' + (cls ? ' ' + cls : ''), name === 'Hidden player' ? '?' : name.charAt(0).toUpperCase()); a.style.background = name === 'Hidden player' ? '#3a4560' : 'hsl(' + hue(name) + ' 42% 36%)'; return a; }
  function utcDate(d, o) { return new Intl.DateTimeFormat(ES ? 'es' : 'en-US', Object.assign({ timeZone: 'UTC' }, o)).format(d); }
  function periodInfo(kind) {
    var n = new Date(), y = n.getUTCFullYear(), m = n.getUTCMonth(), s, e;
    if (kind === 'weekly') { var dow = (n.getUTCDay() + 6) % 7; s = new Date(Date.UTC(y, m, n.getUTCDate() - dow)); e = new Date(s.getTime() + 7 * 864e5); }
    else { s = new Date(Date.UTC(y, m, 1)); e = new Date(Date.UTC(y, m + 1, 1)); }
    var last = new Date(e.getTime() - 864e5);
    return { end: e, label: kind === 'weekly' ? utcDate(s, { month: 'short', day: 'numeric' }) + ' – ' + utcDate(last, { month: 'short', day: 'numeric', year: 'numeric' }) + ' · UTC' : utcDate(s, { month: 'long', year: 'numeric' }) + ' · UTC' };
  }
  function readSample() {
    var rows = [], you = null;
    document.querySelectorAll('.koth-table tbody tr').forEach(function (tr) {
      var c = tr.children, name = c[1].childNodes[0].textContent.trim(), o = { name: name, score: num(c[2].textContent), prize: num(c[3].textContent) };
      rows.push(o); if (tr.getAttribute('data-self') === 'true') you = o;
    });
    var pool = (document.querySelector('.koth-hero-stats strong') || {}).textContent; 
    var weekly = { pool: num(pool) || 10000, rows: rows, youIndex: rows.indexOf(you) };
    var mp = [20000, 10000, 6000, 3000, 2000, 1500, 1000, 800, 600, 500, 300, 200];
    var ms = rows.map(function (r, i) { return { name: r.name, score: Math.round(r.score * (3.9 + (i % 4) * 0.07)), you: r === you }; }).sort(function (x, y) { return y.score - x.score; });
    var monthly = { pool: 50000, youIndex: ms.findIndex(function (r) { return r.you; }), rows: ms.map(function (r, i) { return { name: r.name, score: r.score, prize: mp[i] || 0 }; }) };
    return { weekly: weekly, monthly: monthly };
  }
  function buildLb() {
    var hero = document.querySelector('.koth-hero'); if (!hero || document.getElementById('wb-lb') || !document.querySelector('.koth-table tbody tr')) return;
    var data = window.WB_LEADERBOARD || readSample(), kind = lsGet('wb.lb.kind') === 'monthly' ? 'monthly' : 'weekly', timer = 0;
    var root = el('div'); root.id = 'wb-lb';
    function draw() {
      var d = data[kind], info = periodInfo(kind); root.textContent = '';
      var top = el('div', 'lb-top'), tt = el('div'); tt.appendChild(el('h1', null, t('Leaderboard'))); tt.appendChild(el('p', null, info.label));
      var sw = el('div', 'lb-switch'); sw.setAttribute('role', 'group'); sw.setAttribute('aria-label', t('Leaderboard'));
      [['weekly', t('Weekly')], ['monthly', t('Monthly')]].forEach(function (k) { var b = el('button', null, k[1]); b.type = 'button'; b.setAttribute('aria-pressed', String(kind === k[0])); b.addEventListener('click', function () { if (kind !== k[0]) { kind = k[0]; lsSet('wb.lb.kind', kind); draw(); } }); sw.appendChild(b); });
      top.appendChild(tt); top.appendChild(sw); root.appendChild(top);
      var pool = el('div', 'lb-pool'), pl = el('div'); pl.appendChild(el('small', null, t('Prize pool')));
      var ps = el('strong'); ps.appendChild(el('i', null, 'W')); ps.appendChild(document.createTextNode(fmt(d.pool))); ps.appendChild(el('em', null, t('pts'))); pl.appendChild(ps);
      var en = el('div', 'lb-end'); en.appendChild(el('small', null, t('Ends in'))); var cd = el('b', 'lb-cd'); en.appendChild(cd); pool.appendChild(pl); pool.appendChild(en); root.appendChild(pool);
      function tick() { var ms = Math.max(0, info.end - Date.now()), s = Math.floor(ms / 1000), dd = Math.floor(s / 86400), hh = Math.floor(s % 86400 / 3600), mm = Math.floor(s % 3600 / 60), ss = s % 60; function p(n) { return String(n).padStart(2, '0'); } cd.textContent = (dd ? dd + 'd ' : '') + p(hh) + 'h ' + p(mm) + 'm ' + p(ss) + 's'; }
      tick(); clearInterval(timer); timer = setInterval(function () { if (!document.body.contains(cd)) { clearInterval(timer); return; } tick(); }, 1000);
      var pod = el('div', 'lb-podium'); pod.setAttribute('role', 'list');
      [1, 0, 2].forEach(function (i) {
        var r = d.rows[i]; if (!r) return; var c = el('div', 'lb-pc'); c.setAttribute('data-rank', String(i + 1)); c.setAttribute('role', 'listitem');
        c.appendChild(el('span', 'lb-rk', String(i + 1))); c.appendChild(avatar(r.name)); c.appendChild(el('h3', null, r.name));
        var dl = el('dl'); [[t('Score'), fmt(r.score), ''], [t('Prize'), fmt(r.prize) + ' ' + t('pts'), 'pz']].forEach(function (p) { var row = el('div'); row.appendChild(el('dt', null, p[0])); row.appendChild(el('dd', p[2], p[1])); dl.appendChild(row); });
        c.appendChild(dl); pod.appendChild(c);
      });
      root.appendChild(pod);
      var you = d.rows[d.youIndex];
      if (you) { var y = el('div', 'lb-you'); y.appendChild(el('span', 'lb-n', String(d.youIndex + 1))); var yp = el('span', 'lb-pl'); yp.appendChild(avatar(you.name)); yp.appendChild(el('span', null, t('Your rank'))); y.appendChild(yp); y.appendChild(el('span', null, fmt(you.score))); y.appendChild(el('span', 'lb-pz', you.prize ? fmt(you.prize) : '—')); root.appendChild(y); }
      var hd = el('div', 'lb-hd'); ['#', t('Player'), t('Score'), t('Prize')].forEach(function (h) { hd.appendChild(el('span', null, h)); }); root.appendChild(hd);
      var list = el('div', 'lb-list'); list.setAttribute('role', 'list');
      d.rows.forEach(function (r, i) {
        var row = el('div', 'lb-row'); row.setAttribute('role', 'listitem'); if (i < 3) row.setAttribute('data-rank', String(i + 1));
        row.appendChild(el('span', 'lb-n', String(i + 1))); var p = el('span', 'lb-pl'); p.appendChild(avatar(r.name, 'sm')); p.appendChild(el('span', null, r.name)); if (i === d.youIndex) p.appendChild(el('small', null, t('You'))); row.appendChild(p);
        row.appendChild(el('span', null, fmt(r.score))); row.appendChild(el('span', 'lb-pz', r.prize ? fmt(r.prize) : '—')); list.appendChild(row);
      });
      root.appendChild(list);
    }
    draw(); hero.parentNode.insertBefore(root, hero); hero.classList.add('wb-lb-hide'); var board = document.querySelector('.koth-board'); if (board) board.classList.add('wb-lb-hide');
    addEventListener('wb:leaderboard', function () { if (window.WB_LEADERBOARD) { data = window.WB_LEADERBOARD; draw(); } });
  }

  function mount() { mountEmoji(); footerLinks(); helpAnchor(); buildLb(); }
  var pend = 0; new MutationObserver(function () { if (pend) return; pend = requestAnimationFrame(function () { pend = 0; mount(); }); }).observe(document.documentElement, { childList: true, subtree: true });
  mount();
})();
