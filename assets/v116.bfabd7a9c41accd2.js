/* v116 runtime: native emoji picker, support messenger, footer help links, leaderboard (weekly / monthly) */
(function () {
  'use strict';
  var ES = document.documentElement.lang === 'es';
  var D = {
    'Support': 'Soporte', 'Hi! How can we help you today?': '¡Hola! ¿En qué podemos ayudarte?', 'Close': 'Cerrar', 'Type a message…': 'Escribe un mensaje…', 'Send message': 'Enviar mensaje',
    'Deposits & withdrawals': 'Depósitos y retiros', 'Account access': 'Acceso a la cuenta', 'Responsible gaming': 'Juego responsable', 'Thanks. A support agent will join this chat shortly.': 'Gracias. Un agente de soporte se unirá al chat en breve.',
    'Replies from the WhaleBet team': 'Respuestas del equipo de WhaleBet', 'Help center': 'Centro de ayuda', 'Email support': 'Soporte por correo', 'Report a problem': 'Informar de un problema',
    'Leaderboard': 'Clasificación', 'Weekly': 'Semanal', 'Monthly': 'Mensual', 'Prize pool': 'Premio total', 'Ends in': 'Termina en', 'Score': 'Puntuación', 'Prize': 'Premio', 'Player': 'Jugador', 'You': 'Tú', 'Your rank': 'Tu puesto', 'pts': 'pts',
    'Exit full screen': 'Salir de pantalla completa', 'Back to game page': 'Volver a la página del juego', 'Full screen': 'Pantalla completa', 'Total Bets': 'Apuestas totales', 'Prize places': 'Puestos premiados', 'Prizes are paid to the top': 'Se pagan premios a los', 'players.': 'mejores jugadores.', 'Search emoji': 'Buscar emoji', 'Search': 'Buscar', 'Smileys & Emotion': 'Emoticonos y emociones', 'People & Body': 'Personas y cuerpo', 'Animals & Nature': 'Animales y naturaleza', 'Food & Drink': 'Comida y bebida', 'Activities': 'Actividades', 'Travel & Places': 'Viajes y lugares', 'Objects': 'Objetos', 'Symbols': 'Símbolos', 'Flags': 'Banderas', 'No emoji found': 'No se encontraron emoji', 'Recent': 'Recientes', 'Weekly standings': 'Clasificación semanal', 'Monthly standings': 'Clasificación mensual', 'Standings': 'Clasificación'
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
  var EM_ICON = { recent: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 7v5l3 2', smileys: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM8 14s1.5 2 4 2 4-2 4-2M9 9.5h.01M15 9.5h.01', people: 'M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21v-1a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6v1', animals: 'M4 4l4 3.5h8L20 4v9c0 4-3.5 7-8 7s-8-3-8-7zM9 12h.01M15 12h.01M10.500 16h3', food: 'M4 11a8 6 0 0 1 16 0zM3 14.500h18M5 14.500v1.500a3 3 0 0 0 3 3h8a3 3 0 0 0 3-3v-1.500', activities: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM3.500 9c5 1 12 1 17 0M3.500 15c5-1 12-1 17 0M12 3c-3 4-3 14 0 18', travel: 'M5 4h14a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1zM4 11h16M7 17v3M17 17v3M7.500 14h.01M16.500 14h.01', objects: 'M20.380 3.460 16 2a4 4 0 0 1-8 0L3.620 3.460a2 2 0 0 0-1.340 2.230l.580 3.470a1 1 0 0 0 .990.840H6v10c0 1.100.900 2 2 2h8a2 2 0 0 0 2-2V10h2.150a1 1 0 0 0 .990-.840l.580-3.470a2 2 0 0 0-1.340-2.230z', symbols: 'M9 18V5l12-2v13M9 18a3 3 0 1 1-6 0 3 3 0 0 1 6 0zM21 16a3 3 0 1 1-6 0 3 3 0 0 1 6 0z', flags: 'M4 22V4a1 1 0 0 1 .4-.8A6 6 0 0 1 8 2c3 0 5 2 7.300 2 1.300 0 2.200-.3 3.100-.8A1 1 0 0 1 20 4v10a1 1 0 0 1-.4.8A6 6 0 0 1 16 16c-3 0-5-2-8-2a6 6 0 0 0-4 1.500', search: 'M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM21 21l-4.300-4.300' };
  /* data order: 0 smileys, 1 people, 2 animals, 3 food, 4 travel, 5 activities, 6 objects, 7 symbols, 8 flags */
  var EM_SEC = [['recent', 'Recent', null], ['smileys', 'Smileys & Emotion', 0], ['people', 'People & Body', 1], ['animals', 'Animals & Nature', 2], ['food', 'Food & Drink', 3], ['activities', 'Activities', 5], ['travel', 'Travel & Places', 4], ['objects', 'Objects', 6], ['symbols', 'Symbols', 7], ['flags', 'Flags', 8]];
  function buildPicker(form) {
    var data = window.WB_EMOJI || [];
    var box = el('div'); box.hidden = true; box.setAttribute('role', 'group'); box.setAttribute('aria-label', 'Emoji');
    var sw = el('div', 'em-sw'), search = el('input', 'em-search'), tabs = el('div', 'em-tabs'), grid = el('div', 'em-grid'), built = false, secs = [], tabBtns = [];
    sw.appendChild(icon(EM_ICON.search)); search.type = 'search'; search.placeholder = t('Search'); search.setAttribute('aria-label', t('Search emoji')); search.autocomplete = 'off'; sw.appendChild(search);
    function section(key, title, list) {
      var sec = el('section', 'em-sec'); sec.setAttribute('data-k', key); sec.appendChild(el('h4', 'em-h', title));
      var g = el('div', 'em-cells'), f = document.createDocumentFragment();
      list.forEach(function (e) { var b = el('button', null, e); b.type = 'button'; b.setAttribute('data-e', e); f.appendChild(b); }); g.appendChild(f); sec.appendChild(g); return sec;
    }
    function build() {
      grid.textContent = ''; secs = [];
      EM_SEC.forEach(function (c, i) {
        var list = c[2] === null ? recent() : (data[c[2]] ? data[c[2]][2].map(function (x) { return x[0]; }) : []);
        if (!list.length) { secs.push(null); return; }
        var sec = section(c[0], t(c[1]), list); secs.push(sec); grid.appendChild(sec);
      });
      built = true; setActive(0);
    }
    function showSearch(q) {
      grid.textContent = ''; var list = [];
      data.forEach(function (c) { c[2].forEach(function (e) { if (e[1].indexOf(q) > -1) list.push(e[0]); }); });
      if (!list.length) { grid.appendChild(el('div', 'em-none', t('No emoji found'))); return; }
      grid.appendChild(section('search', t('Search emoji'), list.slice(0, 200)));
    }
    function setActive(i) { tabBtns.forEach(function (b, k) { b.setAttribute('aria-pressed', String(k === i)); }); }
    EM_SEC.forEach(function (c, i) {
      var b = el('button'); b.type = 'button'; b.title = t(c[1]); b.setAttribute('aria-label', t(c[1])); b.appendChild(icon(EM_ICON[c[0]]));
      b.addEventListener('click', function () { if (search.value) { search.value = ''; build(); } var sec = secs[i]; if (sec) grid.scrollTo({ top: sec.offsetTop - grid.offsetTop, behavior: calm ? 'auto' : 'smooth' }); });
      tabBtns.push(b); tabs.appendChild(b);
    });
    var spy = 0;
    grid.addEventListener('scroll', function () { if (spy || search.value) return; spy = requestAnimationFrame(function () { spy = 0; var cur = 0, y = grid.scrollTop + 8 + grid.offsetTop; secs.forEach(function (sec, i) { if (sec && sec.offsetTop <= y) cur = i; }); setActive(cur); }); });
    grid.addEventListener('click', function (e) { var b = e.target.closest('button[data-e]'); if (b) putEmoji(form, b.getAttribute('data-e')); });
    search.addEventListener('input', function () { var q = search.value.trim().toLowerCase(); if (q) { showSearch(q); setActive(-1); } else build(); });
    search.addEventListener('keydown', function (e) { if (e.key === 'Escape') { e.stopPropagation(); var tr = form.querySelector('.royal-emoji-trigger'); if (tr && tr.getAttribute('aria-expanded') === 'true') tr.click(); } });
    box.appendChild(sw); box.appendChild(tabs); box.appendChild(grid);
    box._open = function () { search.value = ''; build(); grid.scrollTop = 0; };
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
  function usd(n) { return '$' + fmt(n); }
  var calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  function countUp(node, to) { if (calm || !window.requestAnimationFrame) { node.textContent = usd(to); return; } var t0 = 0; function step(ts) { if (!document.body.contains(node)) return; if (!t0) t0 = ts; var k = Math.min(1, (ts - t0) / 1100); node.textContent = usd(to * (1 - Math.pow(1 - k, 3))); if (k < 1) requestAnimationFrame(step); } node.textContent = usd(0); requestAnimationFrame(step); }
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
    var weekly = { pool: num(pool) || 10000, paidPlaces: 100, rows: rows, youIndex: rows.indexOf(you) };
    var mp = [20000, 10000, 6000, 3000, 2000, 1500, 1000, 800, 600, 500, 300, 200];
    var ms = rows.map(function (r, i) { return { name: r.name, score: Math.round(r.score * (3.9 + (i % 4) * 0.07)), you: r === you }; }).sort(function (x, y) { return y.score - x.score; });
    var monthly = { pool: 50000, paidPlaces: 100, youIndex: ms.findIndex(function (r) { return r.you; }), rows: ms.map(function (r, i) { return { name: r.name, score: r.score, prize: mp[i] || 0 }; }) };
    return { weekly: weekly, monthly: monthly };
  }
  function buildLb() {
    var hero = document.querySelector('.koth-hero'); if (!hero || document.getElementById('wb-lb') || !document.querySelector('.koth-table tbody tr')) return;
    var data = window.WB_LEADERBOARD || readSample(), kind = lsGet('wb.lb.kind') === 'monthly' ? 'monthly' : 'weekly', timer = 0;
    var root = el('div'); root.id = 'wb-lb';
    function draw() {
      var d = data[kind], info = periodInfo(kind), paid = Math.max(1, d.paidPlaces || data.paidPlaces || 100); root.textContent = '';
      var top = el('div', 'lb-top'), tt = el('div'); tt.appendChild(el('h1', null, t('Leaderboard'))); tt.appendChild(el('p', null, info.label));
      var sw = el('div', 'lb-switch'); sw.setAttribute('role', 'group'); sw.setAttribute('aria-label', t('Leaderboard'));
      [['weekly', t('Weekly')], ['monthly', t('Monthly')]].forEach(function (k) { var b = el('button', null, k[1]); b.type = 'button'; b.setAttribute('aria-pressed', String(kind === k[0])); b.addEventListener('click', function () { if (kind !== k[0]) { kind = k[0]; lsSet('wb.lb.kind', kind); draw(); } }); sw.appendChild(b); });
      top.appendChild(tt); top.appendChild(sw); root.appendChild(top);
      var pool = el('div', 'lb-pool'), pl = el('div'); pl.appendChild(el('small', null, t('Prize pool')));
      var ps = el('strong'); ps.appendChild(el('i', null, '$')); var pv = el('span', 'lb-pv', usd(d.pool)); ps.appendChild(pv); pl.appendChild(ps); countUp(pv, d.pool);
      var en = el('div', 'lb-end'); en.appendChild(el('small', null, t('Ends in'))); var cd = el('b', 'lb-cd'); en.appendChild(cd); var sea = el('div', 'wb-sea wb-sea-detail'); sea.setAttribute('aria-hidden', 'true'); for (var q = 0; q < 3; q++) sea.appendChild(document.createElement('i')); var pp = el('div', 'lb-pp'); pp.appendChild(el('small', null, t('Prize places'))); pp.appendChild(el('b', null, t('Top') + ' ' + fmt(paid))); pool.appendChild(sea); pool.appendChild(pl); pool.appendChild(pp); pool.appendChild(en); root.appendChild(pool);
      function tick() { var ms = Math.max(0, info.end - Date.now()), s = Math.floor(ms / 1000), dd = Math.floor(s / 86400), hh = Math.floor(s % 86400 / 3600), mm = Math.floor(s % 3600 / 60), ss = s % 60; function p(n) { return String(n).padStart(2, '0'); } cd.textContent = (dd ? dd + 'd ' : '') + p(hh) + 'h ' + p(mm) + 'm ' + p(ss) + 's'; }
      tick(); clearInterval(timer); timer = setInterval(function () { if (!document.body.contains(cd)) { clearInterval(timer); return; } tick(); }, 1000);
      var pod = el('div', 'lb-podium'); pod.setAttribute('role', 'list');
      [1, 0, 2].forEach(function (i) {
        var r = d.rows[i]; if (!r) return; var c = el('div', 'lb-pc'); c.setAttribute('data-rank', String(i + 1)); c.setAttribute('role', 'listitem'); c.style.setProperty('--i', String(i === 0 ? 1 : i === 1 ? 0 : 2));
        c.appendChild(el('span', 'lb-rk', String(i + 1))); c.appendChild(avatar(r.name)); c.appendChild(el('h3', null, r.name));
        var dl = el('dl'); [[t('Score'), fmt(r.score), ''], [t('Prize'), usd(r.prize), 'pz']].forEach(function (p) { var row = el('div'); row.appendChild(el('dt', null, p[0])); row.appendChild(el('dd', p[2], p[1])); dl.appendChild(row); });
        c.appendChild(dl); pod.appendChild(c);
      });
      root.appendChild(pod);
      var you = d.rows[d.youIndex];
      if (you) { var y = el('div', 'lb-you'); y.appendChild(el('span', 'lb-n', String(d.youIndex + 1))); var yp = el('span', 'lb-pl'); yp.appendChild(avatar(you.name)); yp.appendChild(el('span', null, t('Your rank'))); y.appendChild(yp); y.appendChild(el('span', null, fmt(you.score))); y.appendChild(el('span', 'lb-pz', you.prize && d.youIndex < paid ? usd(you.prize) : '—')); root.appendChild(y); }
      var hd = el('div', 'lb-hd'); ['#', t('Player'), t('Score'), t('Prize')].forEach(function (h) { hd.appendChild(el('span', null, h)); }); root.appendChild(hd);
      var list = el('div', 'lb-list'); list.setAttribute('role', 'list');
      d.rows.slice(0, paid).forEach(function (r, i) {
        var row = el('div', 'lb-row'); row.setAttribute('role', 'listitem'); row.style.setProperty('--i', String(Math.min(i, 14))); if (i < 3) row.setAttribute('data-rank', String(i + 1));
        row.appendChild(el('span', 'lb-n', String(i + 1))); var p = el('span', 'lb-pl'); p.appendChild(avatar(r.name, 'sm')); p.appendChild(el('span', null, r.name)); if (i === d.youIndex) p.appendChild(el('small', null, t('You'))); row.appendChild(p);
        row.appendChild(el('span', null, fmt(r.score))); row.appendChild(el('span', 'lb-pz', r.prize ? usd(r.prize) : '—')); list.appendChild(row);
      });
      root.appendChild(list); root.appendChild(el('p', 'lb-note', t('Prizes are paid to the top') + ' ' + fmt(paid) + ' ' + t('players.')));
    }
    draw(); hero.parentNode.insertBefore(root, hero); hero.classList.add('wb-lb-hide'); document.querySelectorAll('.koth-board,.koth-rules,.koth-disclaimer').forEach(function (n) { n.classList.add('wb-lb-hide'); });
    addEventListener('wb:leaderboard', function () { if (window.WB_LEADERBOARD) { data = window.WB_LEADERBOARD; draw(); } });
  }


  /* ---------- message counter under the composer ---------- */
  function counters() {
    document.querySelectorAll('.sim-chat-composer').forEach(function (form) {
      if (form.parentElement && form.parentElement.querySelector('.wb-count')) return;
      var inp = form.querySelector('input'); if (!inp) return;
      var c = el('span', 'wb-count', '0 / ' + (inp.maxLength > 0 ? inp.maxLength : 280));
      var row = form.parentElement && form.parentElement.querySelector('.royal-chat-rules');
      (row && row.parentElement ? row.parentElement : form.parentElement).appendChild(c);
      c._i = inp;
    });
  }
  document.addEventListener('input', function (e) { var inp = e.target; if (!inp || inp.id !== 'sim-chat-message') return; var c = document.querySelector('.wb-count'); if (c) c.textContent = inp.value.length + ' / ' + (inp.maxLength > 0 ? inp.maxLength : 280); });
  document.addEventListener('submit', function () { setTimeout(function () { var c = document.querySelector('.wb-count'), i = document.getElementById('sim-chat-message'); if (c && i) c.textContent = i.value.length + ' / ' + (i.maxLength > 0 ? i.maxLength : 280); }, 0); }, true);


  /* game fullscreen: phones start immersive when a game starts; desktop only when the player switches it on */
  var gfsDone = false;
  function gameFs() {
    if (gfsDone) return; gfsDone = true;
    var root = document.documentElement, phone = window.matchMedia('(max-width: 820px)');
    var SEL = '.w2-play .w2-ctl [aria-label="Full screen"], .w2-play .w2-ctl [aria-label="Exit full screen"]';
    function isOn() { return root.classList.contains('wb-gfs') || !!document.fullscreenElement; }
    function sync() {
      var on = isOn();
      [].forEach.call(document.querySelectorAll(SEL), function (b) {
        b.setAttribute('aria-pressed', on ? 'true' : 'false');
        var l = on ? t('Exit full screen') : t('Full screen');
        if (b.getAttribute('aria-label') !== l) { b.setAttribute('aria-label', l); b.title = l; }
      });
    }
    var pushed = false;
    function tapLayer(play) {
      var view = play.querySelector('.w2-view'); if (!view || view.querySelector('.wb-gfs-tap')) return;
      var b = document.createElement('button'); b.type = 'button'; b.className = 'wb-gfs-tap'; b.setAttribute('aria-label', t('Full screen')); b.tabIndex = -1;
      b.addEventListener('click', function (e) { e.preventDefault(); e.stopPropagation(); if (!isOn()) enter(play); });
      view.appendChild(b);
    }
    function enter(play) {
      root.classList.add('wb-gfs');
      if (phone.matches) { if (!pushed) { try { history.pushState({ wbgfs: 1 }, ''); pushed = true; } catch (e) {} } }
      try { var r = play.requestFullscreen && play.requestFullscreen({ navigationUI: 'hide' }); if (r && r.catch) r.catch(function () {}); } catch (e) {}
      sync();
    }
    function leave(fromPop) {
      root.classList.remove('wb-gfs');
      try { if (document.fullscreenElement) { var r = document.exitFullscreen(); if (r && r.catch) r.catch(function () {}); } } catch (e) {}
      if (pushed) { pushed = false; if (fromPop !== true) { try { history.back(); } catch (e) {} } }
      sync();
    }
    window.addEventListener('popstate', function () { if (pushed && root.classList.contains('wb-gfs')) leave(true); else pushed = false; });
    document.addEventListener('click', function (e) {
      var b = e.target.closest && e.target.closest(SEL); if (!b) return;
      e.preventDefault(); e.stopImmediatePropagation();
      if (isOn()) leave(); else enter(b.closest('.w2-play'));
    }, true);
    document.addEventListener('fullscreenchange', function () { if (!document.fullscreenElement && root.classList.contains('wb-gfs') && phone.matches) { leave(); return; } if (!document.fullscreenElement) { root.classList.remove('wb-gfs'); } sync(); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && root.classList.contains('wb-gfs') && !document.fullscreenElement) leave(); });
    function check() {
      var cur = document.querySelector('.w2-play'); if (cur) tapLayer(cur);
      var play = document.querySelector('.w2-play:not([data-gfs])');
      if (!play) { sync(); return; }
      play.setAttribute('data-gfs', '1'); tapLayer(play);
      if (phone.matches) enter(play); else sync();
    }
    check();
    new MutationObserver(check).observe(document.body, { childList: true, subtree: true });
  }

  /* measure the classic scrollbar width once, so panes can keep equal padding */
  function sbw() {
    var d = document.createElement('div'); d.style.cssText = 'position:absolute;top:-99px;width:80px;height:80px;overflow:scroll;visibility:hidden';
    document.body.appendChild(d); var w = d.offsetWidth - d.clientWidth; d.remove();
    document.documentElement.style.setProperty('--wb-sbw', w + 'px');
  }
  function progress() { [].forEach.call(document.querySelectorAll('.account-link[data-prog]'), function (a) { var n = parseInt(a.getAttribute('data-prog'), 10); if (n >= 0) a.style.setProperty('--p', Math.min(100, n) + '%'); }); }
  /* collapsed rail: the Casino / Sports switch becomes two stacked icon tiles at the top of the rail */
  var MODE_ICON = {
    casino: 'M5.500 4h13A1.500 1.500 0 0 1 20 5.500v13a1.500 1.500 0 0 1-1.500 1.500h-13A1.500 1.500 0 0 1 4 18.500v-13A1.500 1.500 0 0 1 5.500 4zM8.500 8.500h.01M15.500 8.500h.01M12 12h.01M8.500 15.500h.01M15.500 15.500h.01',
    sports: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 8.200l3.600 2.600-1.400 4.200H9.800l-1.400-4.200zM12 3v5.200M3.500 10l4.900.8M20.500 10l-4.900.8M6.500 19l3.300-4M17.500 19l-3.300-4'
  };
  function railModes() {
    var side = document.getElementById('sidebar-nav'), src = document.querySelectorAll('.head-dock .mode-nav a');
    if (!side || src.length < 2) return;
    var box = side.querySelector(':scope > .wb-rail-modes');
    if (!box) {
      box = document.createElement('div'); box.className = 'wb-rail-modes';
      [].forEach.call(src, function (a, i) {
        var l = document.createElement('a'), key = i === 0 ? 'casino' : 'sports', ns = 'http://www.w3.org/2000/svg';
        var svg = document.createElementNS(ns, 'svg'), p = document.createElementNS(ns, 'path');
        svg.setAttribute('viewBox', '0 0 24 24'); svg.setAttribute('aria-hidden', 'true'); svg.setAttribute('fill', 'none'); svg.setAttribute('stroke', 'currentColor');
        svg.setAttribute('stroke-width', '1.8'); svg.setAttribute('stroke-linecap', 'round'); svg.setAttribute('stroke-linejoin', 'round'); p.setAttribute('d', MODE_ICON[key]); svg.appendChild(p); l.appendChild(svg);
        l.setAttribute('aria-label', (a.textContent || '').trim()); l.title = (a.textContent || '').trim(); box.appendChild(l);
      });
      side.insertBefore(box, side.firstChild);
    }
    [].forEach.call(box.children, function (l, i) { l.href = src[i].getAttribute('href'); if (src[i].getAttribute('aria-current')) l.setAttribute('aria-current', src[i].getAttribute('aria-current')); else l.removeAttribute('aria-current'); });
  }
  /* a mouse click on a card button (favourite, info) must not leave the card stuck in its hover state through :focus-within */
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('.game button'); if (!b || e.detail === 0) return;
    setTimeout(function () { if (b.blur) b.blur(); }, 0);
  }, true);

  /* ---------- pop-out games: floating, draggable windows that follow the player between pages ---------- */
  var POP = (function () {
    var cleaned = false, KEY = 'wb.pop.v1', MAX = 4, W = 400, z = 90, layer = null, wide = window.matchMedia('(min-width:821px)');
    function load() { try { var l = JSON.parse(sessionStorage.getItem(KEY) || '[]'); return Array.isArray(l) ? l : []; } catch (e) { return []; } }
    function save(l) { try { sessionStorage.setItem(KEY, JSON.stringify(l)); } catch (e) {} }
    function clamp(e) { e.x = Math.max(8, Math.min(Math.round(e.x), window.innerWidth - W - 8)); e.y = Math.max(8, Math.min(Math.round(e.y), window.innerHeight - 64)); }
    function mk(tag, cls, txt) { var n = document.createElement(tag); if (cls) n.className = cls; if (txt != null) n.textContent = txt; return n; }
    var ICO = {
      x: 'M6 6l12 12M18 6L6 18', chev: 'M6 9l6 6 6-6', exp: 'M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5',
      star: 'M12 3.5l2.6 5.3 5.9.9-4.250 4.100 1 5.800L12 16.800 6.750 19.600l1-5.800L3.500 9.700l5.900-.9z'
    };
    function ic(k) { var s = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); s.setAttribute('viewBox', '0 0 24 24'); s.setAttribute('width', '20'); s.setAttribute('height', '20'); s.setAttribute('fill', 'none'); s.setAttribute('stroke', 'currentColor'); s.setAttribute('stroke-width', '2'); s.setAttribute('stroke-linecap', 'round'); s.setAttribute('stroke-linejoin', 'round'); s.setAttribute('aria-hidden', 'true'); var p = document.createElementNS('http://www.w3.org/2000/svg', 'path'); p.setAttribute('d', ICO[k]); s.appendChild(p); return s; }
    function ib(label, k, fn) { var b = mk('button', 'wb-pop-ib'); b.type = 'button'; b.setAttribute('aria-label', label); b.title = label; b.appendChild(ic(k)); b.addEventListener('click', fn); return b; }
    function place(n, e, dock) { var x = e.x, y = e.y; if (e.min) { x = dock.x; y = (layer ? layer.clientHeight : window.innerHeight) - n.offsetHeight; } n.style.transform = 'translate3d(' + x + 'px,' + y + 'px,0)'; }
    function layout() {
      if (!layer) return; var l = load(), sb = document.querySelector('.sidebar'), sr = sb ? sb.getBoundingClientRect() : null, x0 = (sr && sr.width > 0 ? Math.round(sr.right) : 0) + 16, i = 0;
      l.forEach(function (e) { var n = layer.querySelector('[data-pop="' + e.id + '"]'); if (!n) return; n.classList.toggle('min', !!e.min); var b = n.querySelector('.wb-pop-head button[aria-expanded]'); if (b) b.setAttribute('aria-expanded', String(!e.min)); if (e.min) { place(n, e, { x: x0 + i * 268 }); i++; } else { clamp(e); place(n, e); } });
    }
    function drop(id) { var l = load().filter(function (x) { return x.id !== id; }); save(l); var n = layer && layer.querySelector('[data-pop="' + id + '"]'); if (n) n.remove(); layout(); }
    function favOn(id) { try { return !!(window.WB102 && window.WB102.isFav(id)); } catch (e) { return false; } }
    function build(e) {
      var n = mk('section', 'wb-pop'); n.setAttribute('data-pop', e.id); n.setAttribute('role', 'dialog'); n.setAttribute('aria-label', e.n + ' (pop-out)'); n.style.zIndex = ++z;
      var head = mk('header', 'wb-pop-head'), th = mk('img', 'wb-pop-thumb'); th.src = 'assets/' + e.id + '.webp'; th.alt = '';
      var ttl = mk('strong', 'wb-pop-title', e.n), sp = mk('span', 'wb-pop-grow');
      var col = ib('Minimise', 'chev', function () { e.min = true; store(e); layout(); });
      col.setAttribute('aria-expanded', String(!e.min));
      var cl = ib('Close', 'x', function () { drop(e.id); });
      head.appendChild(th); head.appendChild(ttl); head.appendChild(sp); head.appendChild(col); head.appendChild(cl);
      var view = mk('div', 'wb-pop-view'), bg = mk('img', 'wb-pop-bg'); bg.src = 'assets/' + e.id + '.webp'; bg.alt = ''; view.appendChild(bg);
      var box = mk('div', 'wb-pop-box'), cv = mk('img', 'wb-pop-cv'); cv.src = 'assets/' + e.id + '.webp'; cv.alt = e.n;
      var st = mk('strong', null, 'Starting ' + e.n), pr = mk('div', 'wb-pop-prog'); pr.appendChild(mk('i')); box.appendChild(cv); box.appendChild(st); box.appendChild(pr); view.appendChild(box);
      setTimeout(function () { box.textContent = ''; box.appendChild(cv); box.appendChild(mk('span', 'wb-pop-chip', e.mode === 'demo' ? 'Demo session' : 'Session active')); }, 1400);
      var foot = mk('footer', 'wb-pop-foot');
      var fav = ib('Add to favorites', 'star', function () { try { var on = window.WB102.toggleFav(e.id); fav.setAttribute('aria-pressed', String(on)); fav.setAttribute('aria-label', on ? 'Remove from favorites' : 'Add to favorites'); fav.title = fav.getAttribute('aria-label'); } catch (x) {} });
      var on = favOn(e.id); fav.setAttribute('aria-pressed', String(on)); if (on) fav.setAttribute('aria-label', 'Remove from favorites');
      var ex = ib('Open game page', 'exp', function () { drop(e.id); location.href = 'game.html?title=' + encodeURIComponent(e.id) + '&play=1' + (e.mode === 'demo' ? '&demo=1' : ''); });
      foot.appendChild(fav); foot.appendChild(ex); foot.appendChild(mk('span', 'wb-pop-grow')); foot.appendChild(mk('span', 'wb-pop-mode', e.mode === 'demo' ? 'Demo' : 'Real mode'));
      n.appendChild(head); n.appendChild(view); n.appendChild(foot); if (e.min) n.classList.add('min');
      // drag by the header
      var sx, sy, ox, oy, drag = false;
      head.addEventListener('pointerdown', function (ev) {
        n.style.zIndex = ++z; if (ev.target.closest('button') || e.min) return;
        drag = true; sx = ev.clientX; sy = ev.clientY; ox = e.x; oy = e.y; head.setPointerCapture(ev.pointerId); n.classList.add('drag'); ev.preventDefault();
      });
      head.addEventListener('pointermove', function (ev) { if (!drag) return; e.x = ox + ev.clientX - sx; e.y = oy + ev.clientY - sy; clamp(e); place(n, e); });
      function end(ev) { if (!drag) return; drag = false; n.classList.remove('drag'); try { head.releasePointerCapture(ev.pointerId); } catch (x) {} store(e); }
      head.addEventListener('pointerup', end); head.addEventListener('pointercancel', end);
      n.addEventListener('pointerdown', function () { n.style.zIndex = ++z; });
      head.addEventListener('click', function (ev) { if (!e.min || ev.target.closest('button')) return; e.min = false; store(e); layout(); });
      head.addEventListener('keydown', function (ev) { if (e.min && (ev.key === 'Enter' || ev.key === ' ') && !ev.target.closest('button')) { ev.preventDefault(); e.min = false; store(e); layout(); } });
      head.tabIndex = 0; head.setAttribute('aria-label', e.n);
      return n;
    }
    function store(e) { var l = load(); l.forEach(function (x) { if (x.id === e.id) { x.x = e.x; x.y = e.y; x.min = !!e.min; } }); save(l); }
    function ensureLayer() { if (layer && layer.isConnected) return layer; layer = document.getElementById('wb-pop-layer'); if (!layer) { layer = mk('div'); layer.id = 'wb-pop-layer'; document.body.appendChild(layer); } return layer; }
    function render() {
      var l = load();
      // a game that is open on its own page leaves the pop-out layer
      var m = !cleaned && /[?&]title=([^&]+)/.exec(location.search); cleaned = true; if (m && /game\.html$/.test(location.pathname)) { var id = decodeURIComponent(m[1]); var k = l.filter(function (x) { return x.id !== id; }); if (k.length !== l.length) { l = k; save(l); } }
      if (!wide.matches || !l.length) { if (layer && layer.isConnected) layer.textContent = ''; return; }
      ensureLayer();
      var have = {}; [].forEach.call(layer.children, function (c) { have[c.getAttribute('data-pop')] = c; });
      l.forEach(function (e) { if (!have[e.id]) { var nd = build(e); nd.classList.add('wb-pop-new'); layer.appendChild(nd); } });
      layout();
      requestAnimationFrame(function () { [].forEach.call(layer.querySelectorAll('.wb-pop-new'), function (nd) { nd.classList.remove('wb-pop-new'); }); });
    }
    function open(g) {
      var l = load().filter(function (x) { return x.id !== g.id; }), i = l.length;
      var e = { id: g.id, n: g.n, p: g.p, mode: g.mode === 'demo' ? 'demo' : 'real', x: Math.round(window.innerWidth / 2 - W / 2 + i * 32), y: 96 + i * 32, min: false };
      l.push(e); while (l.length > MAX) l.shift(); save(l);
      location.href = 'casino.html';
    }
    window.addEventListener('resize', layout);
    wide.addEventListener && wide.addEventListener('change', render);
    return { open: open, render: render, close: drop };
  })();
  window.wbPop = POP;

  /* ---------- bet activity: simple table with a live total (Gamdom-style) ---------- */
  var betTotal = 14226951652 + Math.floor(Math.random() * 90000), betTimer = 0;
  function betsBar() {
    var tb = document.querySelector('.bet-activity .activity-toolbar'); if (!tb) return;
    var el = tb.querySelector('.wb-bets-total');
    if (!el) {
      el = document.createElement('span'); el.className = 'wb-bets-total'; var n = document.createElement('b'); n.textContent = betTotal.toLocaleString('en-US'); el.appendChild(n); el.appendChild(document.createTextNode(' ' + t('Total Bets'))); tb.appendChild(el);
    }
    if (!betTimer) betTimer = setInterval(function () { var b = document.querySelector('.wb-bets-total b'); if (!b || document.hidden) return; betTotal += 1 + Math.floor(Math.random() * 5); b.textContent = betTotal.toLocaleString('en-US'); }, 1200);
  }
  function mount() { betsBar(); POP.render(); railModes(); progress(); gameFs(); counters(); mountEmoji(); footerLinks(); helpAnchor(); buildLb(); }
  var pend = 0; new MutationObserver(function () { if (pend) return; pend = requestAnimationFrame(function () { pend = 0; mount(); }); }).observe(document.documentElement, { childList: true, subtree: true });
  sbw();
  /* coming back (history / bfcache) must not leave a card focused or hovered */
  window.addEventListener('pageshow', function () { var a = document.activeElement; if (a && a !== document.body && a.closest && a.closest('.game')) a.blur(); });
  mount();
})();
