/* v90 VIP programme: tiers, thresholds and perks from the "VIP Levels" document.
   Real player data: set window.WB_VIP = { wagered: <lifetime eligible settled USD> } and dispatch "wb:vip".
   Show the level-up moment with window.dispatchEvent(new CustomEvent('wb:level-up',{detail:{level:4}})) (0-29), or ?levelup=1. */
(function () {
  var doc = document, root = doc.documentElement;
  var $ = function (s, c) { return (c || doc).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || doc).querySelectorAll(s)); };
  /* ranks, levels, rewards and perks come from assets/vip-config.js */
  var CFG = window.WB_VIP_CONFIG;
  if (!CFG || !CFG.ranks || CFG.ranks.length !== 10) { if (window.console) console.error('vip-config.js needs 10 ranks'); return; }
  var IDS = ['Fangtooth', 'Viperfish', 'Barracuda', 'Razorfin', 'Octopus', 'Mako', 'Megalodon', 'Kraken', 'Whale', 'Leviathan'];
  var NAMES = CFG.ranks.map(function (r) { return r.name; });
  var AT = CFG.ranks.reduce(function (all, r) { return all.concat(r.levels); }, []);
  var ROMAN = ['I', 'II', 'III'];
  var ICONS = {
    cashback: 'M20 12a8 8 0 1 1-2.5-5.8M20 4v5h-5M12 8v8M14.5 9.5h-3.2a1.4 1.4 0 0 0 0 2.8h1.4a1.4 1.4 0 0 1 0 2.8H9.5',
    rakeback: 'M4 12a8 8 0 1 1 2.5 5.800M4 18v-5h5', levelUp: 'M12 20V5M6 11l6-6 6 6',
    weekly: 'M5 6h14v14H5zM5 10h14M9 3v5M15 3v5M9 15h6', monthly: 'M5 6h14v14H5zM5 10h14M9 3v5M15 3v5M9 14h.1M12 14h.1M15 14h.1M9 17h.1M12 17h.1',
    daily: 'M13 3L5 14h6l-1 7 8-11h-6z', promos: 'M12 3l2.7 5.8 6.3.8-4.6 4.3 1.2 6.200-5.600-3.100-5.600 3.100 1.200-6.200L3 9.600l6.300-.8z'
  };
  var PERKS = CFG.perks.map(function (p) { return { id: p.id, en: p.label, es: p.labelEs || p.label, from: Math.max(0, p.fromRank - 1), icon: ICONS[p.id] || ICONS.promos }; });
  function reward(rank, id) { var r = CFG.ranks[rank].rewards; return (r && r[id]) || ''; }
  var SAMPLE = 24600;
  function es() { return (root.lang || '').indexOf('es') === 0; }
  function T(en, sp) { return es() ? sp : en; }
  function el(tag, cls, text) { var e = doc.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
  function add(p) { for (var i = 1; i < arguments.length; i++) if (arguments[i]) p.appendChild(arguments[i]); return p; }
  function art(i, cls, label) { var s = el('span', cls || 'wb-art'); s.innerHTML = window.WBCreature(i, label); return s; }
  function money(v) { return '$' + Math.round(v).toLocaleString('en-US'); }
  function short(v) { return v >= 1e9 ? '$' + v / 1e9 + 'B' : v >= 1e6 ? '$' + v / 1e6 + 'M' : v >= 1e3 ? '$' + v / 1e3 + 'K' : '$' + v; }
  function name(level) { return NAMES[Math.floor(level / 3)] + ' ' + ROMAN[level % 3]; }
  function wagered() {
    if (window.WB_VIP && isFinite(window.WB_VIP.wagered)) return Math.max(0, +window.WB_VIP.wagered);
    var shell = $('.app-shell'); return shell && shell.getAttribute('data-sandbox') === 'true' ? SAMPLE : null;
  }
  function me() {
    var w = wagered(); if (w == null) return null;
    var level = AT.reduce(function (at, v, i) { return w >= v ? i : at; }, 0), next = level < AT.length - 1 ? level + 1 : null;
    return { wagered: w, level: level, tier: Math.floor(level / 3), next: next, span: next == null ? 1 : (w - AT[level]) / (AT[next] - AT[level]) };
  }
  window.WBVIP = { names: NAMES, thresholds: AT, me: me, name: name };

  function bar(span, label) {
    var b = el('div', 'wb-xp'); b.setAttribute('role', 'progressbar'); b.setAttribute('aria-valuemin', '0'); b.setAttribute('aria-valuemax', '100'); b.setAttribute('aria-valuenow', String(Math.round(span * 100))); b.setAttribute('aria-label', label);
    var fill = el('i'); fill.style.setProperty('--span', Math.max(.04, span).toFixed(3)); add(fill, el('b')); return add(b, fill);
  }

  /* ---------- the scene at the top: light shafts, drifting snow, your creature ---------- */
  function scene(tier) {
    var s = el('div', 'wb-scene'); s.setAttribute('aria-hidden', 'true');
    var i;
    for (i = 0; i < 5; i++) { var ray = el('i', 'wb-ray'); ray.style.cssText = '--x:' + (8 + i * 20) + '%;--w:' + (26 + (i * 17) % 40) + 'px;--d:' + (-i * 3.1) + 's'; s.appendChild(ray); }
    for (i = 0; i < 38; i++) { var f = el('i', 'wb-snow'); f.style.cssText = '--x:' + ((i * 53) % 100) + '%;--y:' + ((i * 29) % 100) + '%;--s:' + (1 + (i % 3)) + 'px;--t:' + (14 + (i % 7) * 3) + 's;--d:' + (-(i * 1.7) % 24).toFixed(1) + 's'; s.appendChild(f); }
    return s;
  }
  function swimmer(tier) {
    var b = el('button', 'wb-swimmer'); b.type = 'button'; b.setAttribute('aria-label', NAMES[tier] + '. ' + T('Tap to make it dive', 'Toca para que se sumerja'));
    var halo = el('i', 'wb-halo'); add(b, halo, art(tier));
    for (var i = 0; i < 9; i++) { var u = el('u'); u.style.cssText = '--x:' + (18 + (i * 31) % 66) + '%;--s:' + (4 + (i % 4) * 2) + 'px;--t:' + (4.5 + (i % 4)) + 's;--d:' + (-i * .8).toFixed(1) + 's'; b.appendChild(u); }
    b.addEventListener('click', function () { b.classList.remove('wb-dart'); void b.offsetWidth; b.classList.add('wb-dart'); });
    b.addEventListener('animationend', function (e) { if (e.animationName === 'wb-dart') b.classList.remove('wb-dart'); });
    return b;
  }
  function hero(m) {
    var tier = m ? m.tier : 9;
    var h = el('section', 'wb-vip-hero'); h.style.setProperty('--tone', window.WBCreature.tones[tier][0]);
    var copy = el('div', 'wb-vip-copy');
    if (m) {
      add(copy, el('p', 'wb-eyebrow', T('Your rank', 'Tu rango')), el('h1', null, name(m.level)),
        add(el('p', 'wb-wagered'), el('strong', null, money(m.wagered)), doc.createTextNode(' ' + T('lifetime wagered', 'apostado en total'))));
      if (m.next != null) add(copy, bar(m.span, T('Progress to ', 'Progreso a ') + name(m.next)),
        add(el('p', 'wb-xp-ends'), el('span', null, name(m.level)), el('span', null, name(m.next) + ' · ' + money(AT[m.next]))),
        add(el('p', 'wb-togo'), el('strong', null, money(AT[m.next] - m.wagered)), doc.createTextNode(' ' + T('to your next level', 'para tu siguiente nivel'))));
      else add(copy, el('p', 'wb-togo', T('You are at the highest rank.', 'Estás en el rango más alto.')));
    } else {
      add(copy, el('p', 'wb-eyebrow', T('VIP Club', 'Club VIP')), el('h1', null, T('From ', 'De ') + NAMES[0] + T(' to ', ' a ') + NAMES[9]),
        el('p', 'wb-wagered', T('10 ranks and 30 levels. Every eligible wager takes you deeper.', '10 rangos y 30 niveles. Cada apuesta válida te lleva más profundo.')));
      var join = $('.header [class*=sign-up], .header a[href*="register"], .header a[href*="signup"]') || $$('.header a,.header button').filter(function (a) { return /sign up|regist/i.test(a.textContent); })[0];
      if (join) { var go = el('button', 'wb-btn', T('Sign up', 'Registrarse')); go.type = 'button'; go.addEventListener('click', function () { join.click(); }); copy.appendChild(go); }
    }
    return add(h, scene(tier), copy, swimmer(tier));
  }

  /* ---------- the ten ranks: a track to pick from, and the chosen rank in detail ---------- */
  function ranks(m) {
    var box = el('section', 'wb-card wb-ranks');
    add(box, add(el('div', 'wb-card-head'), el('h2', null, T('The ten ranks', 'Los diez rangos')), el('span', 'wb-hint', T('Choose a rank to see its levels', 'Elige un rango para ver sus niveles'))));
    var rail = el('div', 'wb-rail'); rail.setAttribute('role', 'tablist'); rail.setAttribute('aria-label', T('VIP ranks', 'Rangos VIP'));
    var track = el('i', 'wb-track'); var done = el('b'); track.appendChild(done); track.setAttribute('aria-hidden', 'true'); rail.appendChild(track);
    done.style.setProperty('--done', m ? Math.min(1, (m.tier + (m.level % 3 + m.span) / 3) / 9).toFixed(3) : '0');
    var panel = el('div', 'wb-detail'); panel.setAttribute('role', 'tabpanel'); panel.id = 'wb-rank-panel';
    var tabs = NAMES.map(function (n, i) {
      var t = el('button', 'wb-node'); t.type = 'button'; t.setAttribute('role', 'tab'); t.setAttribute('aria-controls', panel.id);
      t.style.setProperty('--tone', window.WBCreature.tones[i][0]); t.style.setProperty('--i', i);
      if (m) t.setAttribute('data-state', i < m.tier ? 'done' : i === m.tier ? 'here' : 'ahead');
      add(t, add(el('span', 'wb-medal'), art(i)), el('strong', null, n), el('small', null, short(AT[i * 3]) + '+'));
      t.addEventListener('click', function () { show(i, true); });
      rail.appendChild(t); return t;
    });
    rail.addEventListener('keydown', function (e) {
      var i = tabs.indexOf(doc.activeElement); if (i < 0) return;
      var n = e.key === 'ArrowRight' ? i + 1 : e.key === 'ArrowLeft' ? i - 1 : e.key === 'Home' ? 0 : e.key === 'End' ? 9 : null;
      if (n == null) return; e.preventDefault(); n = (n + 10) % 10; show(n, true); tabs[n].focus();
    });
    function show(i, moved) {
      tabs.forEach(function (t, k) { t.setAttribute('aria-selected', String(k === i)); t.tabIndex = k === i ? 0 : -1; });
      if (moved && rail.scrollWidth > rail.clientWidth) rail.scrollTo({ left: tabs[i].offsetLeft - (rail.clientWidth - tabs[i].offsetWidth) / 2, behavior: 'smooth' });
      panel.textContent = ''; panel.style.setProperty('--tone', window.WBCreature.tones[i][0]); panel.setAttribute('aria-label', NAMES[i]);
      panel.classList.remove('wb-enter'); void panel.offsetWidth; panel.classList.add('wb-enter');
      var face = add(el('div', 'wb-detail-art'), art(i, 'wb-art', NAMES[i]));
      add(face, el('strong', null, NAMES[i]), el('small', null, T('Rank ', 'Rango ') + (i + 1) + T(' of 10', ' de 10')));
      var levels = el('ol', 'wb-levels');
      for (var s = 0; s < 3; s++) {
        var lv = i * 3 + s, li = el('li'); li.style.setProperty('--i', s);
        var state = !m ? '' : lv < m.level ? 'done' : lv === m.level ? 'here' : 'ahead';
        if (state) li.setAttribute('data-state', state);
        add(li, el('span', 'wb-pip', ROMAN[s]), add(el('span', 'wb-level-name'), el('strong', null, NAMES[i] + ' ' + ROMAN[s]), el('small', null, money(AT[lv]) + ' ' + T('wagered', 'apostado'))),
          state ? el('em', null, state === 'done' ? T('Reached', 'Alcanzado') : state === 'here' ? T('You are here', 'Estás aquí') : money(AT[lv] - m.wagered) + ' ' + T('to go', 'restante')) : null);
        levels.appendChild(li);
      }
      var perks = el('ul', 'wb-chips');
      PERKS.forEach(function (p, k) {
        var on = i >= p.from, fresh = i === p.from, li = el('li'); li.style.setProperty('--i', k); li.setAttribute('data-on', String(on));
        li.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="' + (on ? p.icon : 'M7 11V8a5 5 0 0 1 10 0v3M6 11h12v9H6z') + '"/></svg>';
        add(li, el('span', null, T(p.en, p.es)), fresh ? el('b', null, T('New', 'Nuevo')) : null,
          on ? (reward(i, p.id) ? el('small', 'wb-reward-value', reward(i, p.id)) : null) : el('small', null, T('from ', 'desde ') + NAMES[p.from]));
        perks.appendChild(li);
      });
      add(panel, face, levels, add(el('div', 'wb-detail-perks'), el('h3', null, T('Perks at this rank', 'Ventajas de este rango')), perks));
    }
    show(m ? m.tier : 0);
    add(box, rail, panel);
    if (m) setTimeout(function () { var t = tabs[m.tier]; if (rail.scrollWidth > rail.clientWidth) rail.scrollLeft = t.offsetLeft - (rail.clientWidth - t.offsetWidth) / 2; }, 60);
    return box;
  }

  function perkTable(m) {
    /* one column per group of ranks that share the same perks and rewards */
    var sig = function (i) { return PERKS.map(function (p) { return i >= p.from ? '1' + reward(i, p.id) : '0'; }).join('|'); };
    var cols = [];
    for (var i = 0; i < 10; i++) { var last = cols[cols.length - 1]; if (last && sig(last[0]) === sig(i)) last[1] = i; else cols.push([i, i]); }
    cols.forEach(function (c) {
      c[2] = c[0] === c[1] ? NAMES[c[0]] : NAMES[c[0]] + ' – ' + NAMES[c[1]];
      c[3] = c[0] === c[1] ? T('Rank ', 'Rango ') + (c[0] + 1) : T('Ranks ', 'Rangos ') + (c[0] + 1) + '–' + (c[1] + 1);
    });
    var mine = -1; if (m) cols.forEach(function (c, i) { if (m.tier >= c[0] && m.tier <= c[1]) mine = i; });
    var t = el('table', 'wb-perk-table'), head = el('tr'); head.appendChild(el('th', null, T('Benefit', 'Ventaja')));
    cols.forEach(function (c, i) { var th = el('th'); th.scope = 'col'; add(th, el('strong', null, c[3]), el('small', null, c[2])); if (i === mine) { th.className = 'wb-mine'; th.appendChild(el('em', null, T('You', 'Tú'))); } head.appendChild(th); });
    var body = el('tbody');
    PERKS.forEach(function (p, r) {
      var tr = el('tr'); tr.style.setProperty('--i', r); var th = el('th', null, T(p.en, p.es)); th.scope = 'row'; tr.appendChild(th);
      cols.forEach(function (c, i) {
        var on = c[0] >= p.from, td = el('td', i === mine ? 'wb-mine' : null);
        var value = on ? reward(c[0], p.id) : '';
        if (value) { td.appendChild(el('strong', 'wb-reward-value', value)); tr.appendChild(td); return; }
        td.innerHTML = on ? '<svg viewBox="0 0 24 24" role="img" aria-label="' + T('Included', 'Incluido') + '"><path pathLength="1" d="M5 12.5l4.500 4.500L19 7.500"/></svg>' : '<span aria-label="' + T('Not included', 'No incluido') + '">—</span>';
        tr.appendChild(td);
      });
      body.appendChild(tr);
    });
    add(t, add(el('thead'), head), body);
    return add(el('section', 'wb-card wb-perks-card'), add(el('div', 'wb-card-head'), el('h2', null, T('Perks by rank', 'Ventajas por rango')), el('span', 'wb-hint', T('Perks carry forward as you climb', 'Las ventajas se mantienen al subir'))), t);
  }

  function allLevels(m, open) {
    var d = el('details', 'wb-card wb-all'); d.open = open;
    add(d, add(el('summary'), el('h2', null, T('All 30 levels', 'Los 30 niveles'))));
    var t = el('table'), head = el('tr'); [T('Rank', 'Rango'), 'I', 'II', 'III'].forEach(function (h) { var th = el('th', null, h); th.scope = 'col'; head.appendChild(th); });
    var body = el('tbody');
    NAMES.forEach(function (n, i) {
      var tr = el('tr'), th = el('th'); th.scope = 'row'; add(th, art(i, 'wb-mini'), el('span', null, n)); tr.appendChild(th);
      for (var s = 0; s < 3; s++) { var lv = i * 3 + s, td = el('td', m && lv === m.level ? 'wb-mine' : m && lv < m.level ? 'wb-done' : null, money(AT[lv])); tr.appendChild(td); }
      body.appendChild(tr);
    });
    add(t, add(el('thead'), head), body);
    return add(d, add(el('div', 'wb-all-scroll'), t));
  }

  function club() {
    var ol = el('ol', 'wb-steps');
    add(ol, el('li', null, T('Stay active: sports bets, casino games, promotions and tournaments.', 'Mantente activo: apuestas deportivas, casino, promociones y torneos.')),
      el('li', null, T('Reach the required level of activity and a manager contacts you.', 'Alcanza el nivel de actividad requerido y un gestor te contactará.')),
      el('li', null, T('Your VIP manager is available 24/7.', 'Tu gestor VIP está disponible 24/7.')));
    return add(el('section', 'wb-card wb-vip-intro'), add(el('div'), el('p', 'wb-offer-tag', T('VIP Club', 'Club VIP')), el('strong', 'wb-big', '$15,000,000'), el('p', null, T('issued every month as bonuses', 'entregados cada mes en bonos'))), ol);
  }

  /* what the next step gives you: the next level, and the next rank where new perks arrive */
  function nextCard(m) {
    if (!m || m.next == null) return null;
    var c = el('section', 'wb-card wb-next'); c.style.setProperty('--tone', window.WBCreature.tones[Math.floor(m.next / 3)][0]);
    var rows = el('ul', 'wb-next-list');
    var lvl = reward(Math.floor(m.next / 3), 'levelUp');
    add(rows, add(el('li'), add(el('span'), el('strong', null, T('Next level: ', 'Siguiente nivel: ') + name(m.next)),
      el('small', null, money(AT[m.next] - m.wagered) + T(' to go', ' por recorrer') + ' · ' + money(AT[m.next]))), el('b', null, lvl ? lvl : T('Level-up reward', 'Premio por subir'))));
    var up = null; PERKS.forEach(function (p) { if (p.from > m.tier && (!up || p.from < up)) up = p.from; });
    if (up != null) {
      var names = PERKS.filter(function (p) { return p.from === up; }).map(function (p) { return T(p.en, p.es); }).join(', ');
      add(rows, add(el('li'), add(el('span'), el('strong', null, T('Next new perk: ', 'Siguiente ventaja: ') + names),
        el('small', null, NAMES[up] + ' I · ' + money(AT[up * 3]) + (AT[up * 3] > m.wagered ? ' · ' + money(AT[up * 3] - m.wagered) + T(' to go', ' por recorrer') : ''))), el('b', null, NAMES[up])));
    } else add(rows, add(el('li'), add(el('span'), el('strong', null, T('Every perk is unlocked.', 'Tienes todas las ventajas.')), el('small', null, T('Higher levels keep raising the level-up reward.', 'Los niveles altos siguen mejorando el premio.')))));
    return add(c, add(el('div', 'wb-card-head'), el('h2', null, T('What\u2019s next', 'Lo que viene'))), rows);
  }

  function page() {
    var main = $('.stage>main'), shell = $('.app-shell'); if (!main || !shell) return;
    var kind = shell.getAttribute('data-page'); if (kind !== 'vip' && kind !== 'rank') return;
    var m = me(), key = (root.lang || 'en') + ':' + (m ? m.wagered : 'guest');
    var old = $(':scope>.wb-vip', main);
    if (old && old.getAttribute('data-key') === key) return;
    if (old) old.remove();
    var p = el('div', 'wb-page wb-vip'); p.setAttribute('data-key', key);
    add(p, hero(m), nextCard(m), ranks(m), perkTable(m), kind === 'vip' ? club() : null, allLevels(m, kind === 'rank'),
      add(el('p', 'wb-terms'), doc.createTextNode(T('Levels count lifetime eligible settled real-money wagers in USD. 18+. Terms apply. ', 'Los niveles cuentan las apuestas válidas liquidadas con dinero real, en USD. 18+. Se aplican condiciones. ')),
        (function () { var a = el('a', null, T('Terms and conditions', 'Términos y condiciones')); a.href = 'https://whalebet.com/terms-and-conditions'; return a; })()));
    main.appendChild(p); main.classList.add('wb-replaced-vip');
  }

  /* ---------- the same rank on the member card, account page, chat and bet list ---------- */
  function elsewhere() {
    var m = me();
    /* the avatar ring in the header shows progress to the next level */
    $$('header .account-link').forEach(function (b) {
      var pct = m ? Math.round(Math.max(0, Math.min(1, m.span)) * 100) : null;
      if (pct == null) { b.style.removeProperty('--wb-prog'); return; }
      if (b.getAttribute('data-prog') === pct + ':' + (root.lang || '')) return;
      b.setAttribute('data-prog', pct + ':' + (root.lang || ''));
      b.style.setProperty('--wb-prog', String(pct)); b.style.setProperty('--wb-tone', window.WBCreature.tones[m.tier][0]);
      var label = T('Profile menu', 'Menú del perfil') + ' · ' + name(m.level) + (m.next != null ? ' · ' + pct + '% ' + T('to ', 'hacia ') + name(m.next) : '');
      b.title = label;
    });
    $$('.wb-member').forEach(function (card) {
      if (!m || card.getAttribute('data-wbvip') === String(m.wagered)) return;
      var meta = $$('.wb-member-meta span', card), fill = $('.wb-bar i', card);
      if (meta[0]) meta[0].textContent = name(m.level) + ' · ' + money(m.wagered);
      if (meta[1] && m.next != null) meta[1].textContent = money(AT[m.next] - m.wagered) + ' ' + T('to ', 'para ') + name(m.next);
      if (fill) fill.style.width = (Math.max(.04, m.span) * 100) + '%';
      var old = $('.wb-member-fish', card); if (old) old.remove();
      card.appendChild(art(m.tier, 'wb-member-fish'));
      card.setAttribute('data-wbvip', String(m.wagered));
    });
    $$('main .profile-vip').forEach(function (box) {
      if (!m || $('.wb-rank-mini', box)) return;
      var mini = el('div', 'wb-rank-mini'); mini.style.setProperty('--tone', window.WBCreature.tones[m.tier][0]);
      add(mini, art(m.tier), add(el('div'), el('strong', null, name(m.level)), bar(m.span, T('Rank progress', 'Progreso')),
        el('small', null, m.next != null ? money(AT[m.next] - m.wagered) + ' ' + T('to ', 'para ') + name(m.next) : '')));
      box.classList.add('wb-ranked'); box.appendChild(mini);
    });
    $$('.vip-glyph[data-tier],.wb-bet-rank[data-tier]').forEach(function (g) {
      var tier = g.getAttribute('data-tier'), i = IDS.map(function (n) { return n.toLowerCase(); }).indexOf(tier);
      var have = $(':scope>.wb-glyph-fish', g);
      if (have && have.getAttribute('data-i') === String(i)) return;
      if (have) have.remove();
      if (i < 0) return;
      var f = el('span', 'wb-glyph-fish'); f.innerHTML = window.WBBadge(i); f.setAttribute('data-i', String(i)); g.insertBefore(f, g.firstChild);
    });
  }

  /* ---------- level-up moment ---------- */
  function levelUp(level) {
    level = Math.max(0, Math.min(29, level | 0));
    var tier = Math.floor(level / 3), old = $('#wb-levelup'); if (old) old.remove();
    var d = el('dialog', 'wb-levelup'); d.id = 'wb-levelup'; d.setAttribute('aria-labelledby', 'wb-levelup-title');
    d.style.setProperty('--tone', window.WBCreature.tones[tier][0]);
    var stage = el('div', 'wb-levelup-stage'); stage.setAttribute('aria-hidden', 'true');
    var i;
    for (i = 0; i < 3; i++) { var ring = el('i', 'wb-ring'); ring.style.setProperty('--i', i); stage.appendChild(ring); }
    for (i = 0; i < 22; i++) { var u = el('u'); u.style.cssText = '--x:' + ((i * 41) % 100) + '%;--s:' + (4 + (i % 5) * 2) + 'px;--t:' + (2.8 + (i % 5) * .5) + 's;--d:' + (i % 11 * .18).toFixed(2) + 's'; stage.appendChild(u); }
    stage.appendChild(art(tier, 'wb-rise'));
    var fresh = level % 3 === 0 ? PERKS.filter(function (p) { return p.from === tier && tier > 0; }) : [];
    var h = el('h2', null, name(level)); h.id = 'wb-levelup-title';
    var ok = el('button', 'wb-btn', T('Continue', 'Continuar')); ok.type = 'button'; ok.addEventListener('click', function () { d.close(); });
    add(d, stage, el('p', 'wb-eyebrow', T('Level up', 'Subiste de nivel')), h,
      el('p', 'wb-levelup-perks', (fresh.length ? T('Unlocked: ', 'Desbloqueado: ') + fresh.map(function (p) { return T(p.en, p.es); }).join(', ') : T('Your level-up reward is on its way.', 'Tu premio por subir está en camino.'))), ok);
    d.addEventListener('close', function () { d.remove(); });
    d.addEventListener('click', function (e) { if (e.target === d) d.close(); });
    doc.body.appendChild(d); d.showModal(); ok.focus({ preventScroll: true });
  }
  window.addEventListener('wb:level-up', function (e) { var m = me(); levelUp(e.detail && e.detail.level != null ? e.detail.level : m ? m.level : 0); });
  window.addEventListener('wb:vip', function () { mount(); });

  function mount() { page(); elsewhere(); }
  var queued = false;
  new MutationObserver(function () {
    if (queued) return; queued = true;
    requestAnimationFrame(function () { queued = false; mount(); });
  }).observe(doc.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['data-sandbox', 'open'] });
  mount();
  if (new URLSearchParams(location.search).get('levelup') === '1') setTimeout(function () { var m = me(); levelUp(m && m.next != null ? m.next : 3); }, 900);
})();
