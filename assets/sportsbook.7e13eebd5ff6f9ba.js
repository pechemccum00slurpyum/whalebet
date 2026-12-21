/* Sportsbook SIMULATION for preview builds. Teams, leagues, scores and odds are invented and move at random.
   Nothing is sent anywhere. It never runs on the live domains: replace it with the real feed before launch. */
(function () {
  var doc = document, root = doc.documentElement;
  var $ = function (s, c) { return (c || doc).querySelector(s); };
  var PAGES = { sports: 'all', 'live-sports': 'live', esports: 'cyber', schedule: 'schedule', results: 'results' };
  var KEY = 'wb.demo.book.v1', NET = 'wb.book.net';
  var LIVE_SITE = /(^|\.)whalebet\.(com|gg)$/i.test(location.hostname);
  var ES = { 'Repeat last bet': 'Repetir última apuesta', 'Those events are over.': 'Esos eventos ya terminaron.', 'Some picks are no longer available.': 'Algunas selecciones ya no están disponibles.', 'All sports': 'Todos', 'Live': 'En vivo', 'Football': 'Fútbol', 'Basketball': 'Baloncesto', 'Tennis': 'Tenis', 'Ice hockey': 'Hockey hielo', 'Cybersport': 'Esports', 'Schedule': 'Calendario', 'Results': 'Resultados', 'Sportsbook': 'Apuestas', 'Search teams': 'Buscar equipos', 'Bet slip': 'Boleto', 'My bets': 'Mis apuestas', 'Single': 'Simple', 'Combo': 'Combinada', 'Stake': 'Importe', 'Total odds': 'Cuota total', 'Possible return': 'Ganancia posible', 'Place bet': 'Apostar', 'Accept new odds': 'Aceptar cuotas', 'Balance': 'Saldo', 'Matches': 'Partidos', 'Upcoming': 'Próximos', 'Pick odds to start a slip.': 'Elige cuotas para empezar.', 'No bets yet.': 'Sin apuestas.', 'Open': 'Abierta', 'Won': 'Ganada', 'Lost': 'Perdida', 'No events here right now.': 'No hay eventos ahora.', 'Clear': 'Vaciar', 'Draw': 'Empate', 'Winner': 'Ganador', 'Total': 'Total', 'Over': 'Más de', 'Under': 'Menos de', 'Full time': 'Final', 'Insufficient balance.': 'Saldo insuficiente.', 'Sign in to bet': 'Inicia sesión para apostar', 'Remove': 'Quitar', 'Featured': 'Destacados', 'Live now': 'En vivo ahora', 'Lobby': 'Inicio', 'Top leagues': 'Ligas principales', 'Next': 'Siguiente', 'Previous': 'Anterior', 'Sports menu': 'Menú de deportes', 'Sports': 'Deportes', 'Close': 'Cerrar', 'Views': 'Vistas', 'My bets': 'Mis apuestas', 'Active bets': 'Apuestas activas', 'Bets history': 'Historial', 'No active bets.': 'Sin apuestas activas.', 'No settled bets yet.': 'Aún no hay apuestas resueltas.', 'Search': 'Buscar', 'Sportsbook': 'Apuestas deportivas', 'The sportsbook opens here.': 'Las apuestas deportivas se abren aquí.', 'Lobby': 'Inicio' };
  function t(s) { return (root.lang || '').indexOf('es') === 0 && ES[s] ? ES[s] : s; }
  function el(tag, cls, text) { var e = doc.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
  function add(p) { for (var i = 1; i < arguments.length; i++) if (arguments[i]) p.appendChild(arguments[i]); return p; }
  function btn(cls, text, act, id) { var b = el('button', cls, text); b.type = 'button'; if (act) b.setAttribute('data-act', act); if (id != null) b.setAttribute('data-id', id); return b; }
  function money(v) { return v.toFixed(2); }
  function balance() { var v = window.wbUSDT ? window.wbUSDT() : null; return v == null ? 0 : v; }
  function move(amount) {
    try { sessionStorage.setItem(NET, String(BigInt(sessionStorage.getItem(NET) || '0') + BigInt(Math.round(amount * 100)) * 1000000n)); } catch (x) {}
    dispatchEvent(new Event('wb:wallet-transfer'));
  }
  function sandbox() { var a = $('.app-shell'); return !!a && a.getAttribute('data-sandbox') === 'true'; }

  var SPORTS = [['football', 'Football'], ['basketball', 'Basketball'], ['tennis', 'Tennis'], ['hockey', 'Ice hockey'], ['cyber', 'Cybersport']];
  /* [sport, league, home, away, status, clock, homeScore, awayScore, hoursFromNow] */
  var SEED = [
    ['football', 'Harbor League', 'Harbor FC', 'Northbank FC', 'live', 64, 2, 1, 0],
    ['football', 'Harbor League', 'Reef United', 'Kelp Town', 'live', 23, 0, 0, 0],
    ['football', 'Coastal Cup', 'Atlantic Rovers', 'Bay Athletic', 'next', 0, 0, 0, 2],
    ['football', 'Coastal Cup', 'Lighthouse City', 'Cape Wanderers', 'next', 0, 0, 0, 27],
    ['football', 'Harbor League', 'Westport United', 'Silver Coast', 'done', 90, 2, 2, -3],
    ['basketball', 'Tide Basketball', 'Port Sharks', 'Delta Herons', 'live', 31, 58, 61, 0],
    ['basketball', 'Tide Basketball', 'Coral Giants', 'Fjord Wolves', 'next', 0, 0, 0, 4],
    ['basketball', 'Tide Basketball', 'Anchor Kings', 'Pier Hawks', 'done', 48, 101, 94, -5],
    ['tennis', 'Lagoon Open', 'M. Varela', 'T. Okafor', 'live', 2, 1, 0, 0],
    ['tennis', 'Lagoon Open', 'J. Lindqvist', 'R. Moreau', 'next', 0, 0, 0, 1],
    ['tennis', 'Lagoon Open', 'A. Petrenko', 'S. Banerjee', 'next', 0, 0, 0, 25],
    ['hockey', 'Polar Ice Series', 'Frost Bay', 'Iron Harbor', 'live', 38, 3, 2, 0],
    ['hockey', 'Polar Ice Series', 'Glacier Point', 'North Sound', 'next', 0, 0, 0, 6],
    ['cyber', 'Deepwater Masters · Shooter', 'Kraken Five', 'Neon Rays', 'live', 17, 9, 7, 0],
    ['cyber', 'Deepwater Masters · Arena', 'Orca Esports', 'Void Squid', 'next', 0, 0, 0, 3],
    ['cyber', 'Deepwater Masters · Shooter', 'Abyss Walkers', 'Blue Static', 'done', 24, 13, 11, -2]
  ];
  var LENGTH = { football: 90, basketball: 48, hockey: 60, tennis: 3, cyber: 24 };
  var TOTALS = { football: 2.5, basketball: 205.5, hockey: 5.5, tennis: 2.5, cyber: 21.5 };
  function price(p) { return Math.max(1.04, Math.round((0.94 / p) * 100) / 100); }
  function makeMarkets(e, i) {
    var late = e.status === 'live' ? .5 + e.clock / LENGTH[e.sport] : 1;
    var edge = ((i * 29 + 7) % 23) / 100 - .11 + Math.max(-.34, Math.min(.34, (e.hs - e.as) * (e.sport === 'basketball' ? .012 : e.sport === 'cyber' ? .05 : .17) * late));
    var draw = e.sport === 'football' || e.sport === 'hockey' ? .26 : 0;
    var home = Math.max(.08, Math.min(.9 - draw, (1 - draw) / 2 + edge));
    var win = [['1', price(home)]]; if (draw) win.push(['X', price(draw)]); win.push(['2', price(1 - draw - home)]);
    return { win: win, total: [['O', price(.5 + ((i % 5) - 2) * .03)], ['U', price(.5 - ((i % 5) - 2) * .03)]] };
  }
  /* a total line the score has passed would be a certain win, so it moves up; when no higher line can be reached it closes */
  var MOST = { tennis: 3, cyber: 25 };
  function moveLine(e) {
    var sum = e.hs + e.as, was = e.line, closed = e.closed;
    if (e.status !== 'live') return false;
    if (e.sport === 'tennis') e.closed = e.hs > 0 && e.as > 0;
    else if (sum > e.line) { e.line = sum + (e.sport === 'basketball' ? 90.5 : e.sport === 'cyber' ? 1.5 : 1.5); if (MOST[e.sport] && e.line > MOST[e.sport]) e.closed = true; }
    return was !== e.line || closed !== e.closed;
  }
  var events = (LIVE_SITE ? [] : SEED).map(function (r, i) {
    var e = { id: 'e' + i, sport: r[0], league: r[1], home: r[2], away: r[3], status: r[4], clock: r[5], hs: r[6], as: r[7], at: Date.now() + r[8] * 36e5 };
    e.i = i; e.line = TOTALS[e.sport]; moveLine(e); e.m = makeMarkets(e, i); return e;
  });
  var byId = function (id) { return events.filter(function (e) { return e.id === id; })[0]; };

  var state = { slip: [], bets: [], mode: 'single', stake: '10', done: {} };
  try { var saved = JSON.parse(sessionStorage.getItem(KEY)); if (saved) state = saved; } catch (x) {}
  Object.keys(state.done).forEach(function (id) { var e = byId(id), d = state.done[id]; if (e) { e.status = 'done'; e.hs = d[0]; e.as = d[1]; e.clock = LENGTH[e.sport]; } });
  function save() { try { sessionStorage.setItem(KEY, JSON.stringify(state)); } catch (x) {} }

  var RAILKEY = 'wb.book.rail', RFKEY = 'wb.book.rfold';
  var ui = { sport: 'all', view: 'all', query: '', tab: 'slip', note: '', sheet: false, league: null, fold: {}, menu: false, find: false, betTab: 'open', rfold: (function () { try { return JSON.parse(localStorage.getItem(RFKEY)) || {}; } catch (e) { return {}; } })(), railOff: (function () { try { return localStorage.getItem(RAILKEY) === 'off'; } catch (e) { return false; } })() };

  function label(e, market, key, line) {
    if (market === 'total') return t(key === 'O' ? 'Over' : 'Under') + ' ' + (line == null ? e.line : line);
    return key === '1' ? e.home : key === '2' ? e.away : t('Draw');
  }
  function odd(e, market, key) { var row = e.m[market].filter(function (o) { return o[0] === key; })[0]; return row ? row[1] : 0; }
  function clockText(e) {
    if (e.status === 'done') return t('Full time');
    if (e.status === 'next') { var d = new Date(e.at), today = d.toDateString() === new Date().toDateString(); return (today ? '' : d.toLocaleDateString(root.lang || 'en', { weekday: 'short' }) + ' ') + d.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' }); }
    if (e.sport === 'tennis') return 'Set ' + e.clock;
    if (e.sport === 'cyber') return 'Round ' + e.clock;
    return e.clock + '′';
  }

  function oddButton(e, market, key) {
    var picked = state.slip.some(function (s) { return s.id === e.id && s.market === market && s.key === key; });
    var b = btn('wb-odd', null, 'pick', e.id);
    b.setAttribute('data-market', market); b.setAttribute('data-key', key); b.setAttribute('aria-pressed', String(picked));
    var short = market === 'total' ? (key === 'O' ? 'O ' : 'U ') + e.line : key;
    b.setAttribute('aria-label', e.home + ' – ' + e.away + ': ' + label(e, market, key) + ' ' + money(odd(e, market, key)));
    var move = e.moved && e.moved[market + key]; if (move) b.setAttribute('data-move', move);
    return add(b, el('span', null, short), el('strong', null, money(odd(e, market, key))));
  }
  function eventRow(e) {
    var row = el('article', 'wb-match'); row.setAttribute('data-status', e.status); row.setAttribute('data-event', e.id);
    var info = el('div', 'wb-match-info');
    var when = el('p', 'wb-match-when'); if (e.status === 'live') when.appendChild(el('span', 'wb-live-badge', 'LIVE')); when.appendChild(doc.createTextNode(clockText(e)));
    var score = e.status !== 'next';
    add(info, when,
      add(el('p', 'wb-team'), el('span', null, e.home), score ? el('b', null, String(e.hs)) : null),
      add(el('p', 'wb-team'), el('span', null, e.away), score ? el('b', null, String(e.as)) : null));
    row.appendChild(info);
    if (e.status !== 'done') {
      var win = el('div', 'wb-market'); e.m.win.forEach(function (o) { win.appendChild(oddButton(e, 'win', o[0])); });
      var tot = null; if (!e.closed) { tot = el('div', 'wb-market wb-market-total'); e.m.total.forEach(function (o) { tot.appendChild(oddButton(e, 'total', o[0])); }); }
      add(row, win, tot);
    }
    return row;
  }
  function visible() {
    var q = ui.query.trim().toLowerCase();
    return events.filter(function (e) {
      if (ui.sport !== 'all' && e.sport !== ui.sport) return false;
      if (ui.league && e.league !== ui.league) return false;
      if (ui.view === 'live' && e.status !== 'live') return false;
      if (ui.view === 'schedule' && e.status !== 'next') return false;
      if (ui.view === 'results' && e.status !== 'done') return false;
      if (ui.view === 'all' && e.status === 'done') return false;
      return !q || (e.home + ' ' + e.away + ' ' + e.league).toLowerCase().indexOf(q) > -1;
    }).sort(function (a, b) { return (a.status === 'live' ? 0 : 1) - (b.status === 'live' ? 0 : 1) || a.at - b.at; });
  }
  function patch(box, e) {
    var row = box.querySelector('[data-event="' + e.id + '"]'); if (!row) return;
    var when = row.querySelector('.wb-match-when'); when.lastChild.nodeValue = clockText(e);
    Array.prototype.forEach.call(row.querySelectorAll('.wb-team b'), function (b, i) {
      var v = String(i ? e.as : e.hs); if (b.textContent === v) return;
      var goal = e.sport !== 'basketball';
      b.textContent = v; b.classList.remove('wb-scored'); void b.offsetWidth; if (goal) b.classList.add('wb-scored');
      if (e.sport === 'football' || e.sport === 'hockey') { row.classList.remove('wb-goal'); void row.offsetWidth; row.classList.add('wb-goal'); }
    });
    Array.prototype.forEach.call(row.querySelectorAll('.wb-odd'), function (o) {
      var market = o.getAttribute('data-market'), key = o.getAttribute('data-key'), value = money(odd(e, market, key));
      var strong = o.querySelector('strong');
      if (strong.textContent !== value) { strong.textContent = value; o.removeAttribute('data-move'); void o.offsetWidth; var m = e.moved && e.moved[market + key]; if (m) o.setAttribute('data-move', m); }
      if (market === 'total') o.querySelector('span').textContent = (key === 'O' ? 'O ' : 'U ') + e.line;
      o.setAttribute('aria-pressed', String(state.slip.some(function (s) { return s.id === e.id && s.market === market && s.key === key; })));
      o.setAttribute('aria-label', e.home + ' – ' + e.away + ': ' + label(e, market, key) + ' ' + value);
    });
  }
  function groupBy(list, key) { var out = [], map = {}; list.forEach(function (e) { var k = key(e); if (!map[k]) { map[k] = []; out.push(k); } map[k].push(e); }); return out.map(function (k) { return [k, map[k]]; }); }
  function sportName(id) { return t(SPORTS.filter(function (s) { return s[0] === id; })[0][1]); }
  function renderList(box) {
    if (ui.view === 'bets') { renderBets(box); return; }
    var rows = visible();
    var sig = rows.map(function (e) { return e.id + e.status + (e.closed ? 'x' : ''); }).join('|') + JSON.stringify(ui.fold) + (ui.league || '');
    if (box.wbSig === sig && rows.length) { rows.forEach(function (e) { patch(box, e); }); return; }
    box.classList.toggle('wb-first', box.wbSig === undefined);
    box.wbSig = sig; box.textContent = '';
    if (!rows.length) { box.appendChild(el('p', 'wb-empty', t('No events here right now.'))); return; }
    var parts = ui.view === 'all' ? [[t('Live now'), rows.filter(function (e) { return e.status === 'live'; }), true], [t('Upcoming'), rows.filter(function (e) { return e.status !== 'live'; }), false]] : [[null, rows, false]];
    parts.forEach(function (p) {
      if (!p[1].length) return;
      var sec = el('section', 'wb-sec');
      if (p[0]) add(sec, add(el('h2', 'wb-sec-h'), p[2] ? el('span', 'wb-live-badge', 'LIVE') : null, el('span', null, p[0]), el('small', null, String(p[1].length))));
      var multi = ui.sport === 'all' && ui.view !== 'cyber';
      groupBy(p[1], function (e) { return e.sport; }).forEach(function (sg) {
        var key = (p[0] || '') + ':' + sg[0], folded = !!ui.fold[key], wrap = el('div', 'wb-sg');
        if (multi) { var h = btn('wb-sg-head', null, 'fold', key); h.setAttribute('aria-expanded', String(!folded)); add(h, el('span', null, sportName(sg[0])), el('small', null, String(sg[1].length)), el('i', 'wb-chev')); wrap.appendChild(h); }
        if (!folded || !multi) groupBy(sg[1], function (e) { return e.league; }).forEach(function (lg) {
          var g = el('section', 'wb-league'); g.appendChild(add(el('h3'), el('span', null, lg[0]), el('small', null, String(lg[1].length))));
          lg[1].forEach(function (e) { g.appendChild(eventRow(e)); });
          wrap.appendChild(g);
        });
        sec.appendChild(wrap);
      });
      box.appendChild(sec);
    });
  }
  /* featured: the next kick-offs as a row of cards you swipe or scroll */
  function renderFeatured(box) {
    var show = ui.view === 'all' && ui.sport === 'all' && !ui.query.trim() && !ui.league;
    var evs = show ? events.filter(function (e) { return e.status === 'next'; }).sort(function (a, b) { return a.at - b.at; }).slice(0, 8) : [];
    var sig = evs.map(function (e) { return e.id; }).join('|');
    box.hidden = !evs.length;
    if (box.wbSig === sig) {
      Array.prototype.forEach.call(box.querySelectorAll('.wb-odd'), function (o) {
        var e = byId(o.getAttribute('data-id')), market = o.getAttribute('data-market'), key = o.getAttribute('data-key'); if (!e) return;
        var v = money(odd(e, market, key)), st = o.querySelector('strong'); if (st.textContent !== v) st.textContent = v;
        o.setAttribute('aria-pressed', String(state.slip.some(function (s) { return s.id === e.id && s.market === market && s.key === key; })));
      });
      return;
    }
    box.wbSig = sig; box.textContent = '';
    if (!evs.length) return;
    var nav = el('div', 'wb-f-nav');
    [['-1', t('Previous'), '\u2039'], ['1', t('Next'), '\u203a']].forEach(function (n) { var b = btn('wb-f-arrow', n[2], 'fscroll', n[0]); b.setAttribute('aria-label', n[1]); nav.appendChild(b); });
    add(box, add(el('div', 'wb-f-head'), el('h2', null, t('Featured')), nav));
    var track = el('div', 'wb-ftrack');
    evs.forEach(function (e) {
      var c = el('article', 'wb-fcard'); c.setAttribute('data-fe', e.id);
      var win = el('div', 'wb-market'); e.m.win.forEach(function (o) { win.appendChild(oddButton(e, 'win', o[0])); });
      add(c, add(el('p', 'wb-f-meta'), el('span', null, e.league), el('b', null, clockText(e))), add(el('p', 'wb-team'), el('span', null, e.home)), add(el('p', 'wb-team'), el('span', null, e.away)), win);
      track.appendChild(c);
    });
    box.appendChild(track);
  }

  function slipOdds() { return state.slip.reduce(function (v, s) { return v * s.odds; }, 1); }
  function stale() { return state.slip.filter(function (s) { var e = byId(s.id); return e && e.status !== 'done' && odd(e, s.market, s.key) !== s.odds; }); }
  function totals() {
    var stake = Math.max(0, parseFloat(state.stake) || 0), combo = state.mode === 'combo' && state.slip.length > 1;
    var cost = combo ? stake : stake * state.slip.length;
    var back = combo ? stake * slipOdds() : state.slip.reduce(function (v, s) { return v + stake * s.odds; }, 0);
    return { stake: stake, combo: combo, cost: cost, back: back };
  }
  function betCard(bet) {
    var card = el('div', 'wb-bet' + (ui.fresh && bet === state.bets[state.bets.length - 1] ? ' wb-new' : '')); card.setAttribute('data-result', bet.result);
    bet.legs.forEach(function (l) { add(card, add(el('p'), el('strong', null, l.pick), el('span', null, money(l.odds))), el('small', null, l.match)); });
    add(card, add(el('p', 'wb-bet-foot'), el('span', null, money(bet.stake) + ' \u2192 ' + money(bet.back)), el('em', null, t(bet.result))));
    return card;
  }
  /* My bets as a page of its own (phone and tablet): Active bets and Bets history */
  function renderBets(box) {
    var open = state.bets.filter(function (b) { return b.result === 'Open'; }), done = state.bets.filter(function (b) { return b.result !== 'Open'; });
    var sig = 'bets|' + ui.betTab + '|' + state.bets.map(function (b) { return b.at + b.result; }).join(',');
    if (box.wbSig === sig) return;
    box.wbSig = sig; box.textContent = '';
    var tabs = el('div', 'wb-bettabs'); tabs.setAttribute('role', 'group');
    [['open', 'Active bets', open.length], ['done', 'Bets history', done.length]].forEach(function (r) { var b = btn('wb-bettab', t(r[1]), 'bettab', r[0]); b.setAttribute('aria-pressed', String(ui.betTab === r[0])); if (r[2]) b.appendChild(el('small', null, String(r[2]))); tabs.appendChild(b); });
    box.appendChild(tabs);
    var list = (ui.betTab === 'done' ? done : open).slice().reverse();
    var wrap = el('div', 'wb-bet-list');
    if (!list.length) wrap.appendChild(el('p', 'wb-empty', t(ui.betTab === 'done' ? 'No settled bets yet.' : 'No active bets.')));
    list.forEach(function (b) { wrap.appendChild(betCard(b)); });
    box.appendChild(wrap);
    if (ui.betTab === 'open') add(box, repeatButton());
  }
  function renderSlip(box) {
    box.textContent = '';
    var head = el('div', 'wb-slip-tabs');
    [['slip', t('Bet slip') + (state.slip.length ? ' ' + state.slip.length : '')], ['bets', t('My bets') + (state.bets.length ? ' ' + state.bets.length : '')]].forEach(function (row) {
      var b = btn('wb-slip-tab', row[1], 'tab', row[0]); b.setAttribute('aria-pressed', String(ui.tab === row[0])); head.appendChild(b);
    });
    add(box, head);
    if (ui.tab === 'bets') {
      if (!state.bets.length) box.appendChild(el('p', 'wb-empty', t('No bets yet.'))); else add(box, repeatButton());
      state.bets.slice().reverse().forEach(function (bet) { box.appendChild(betCard(bet)); });
      return;
    }
    if (!state.slip.length) { add(box, el('p', 'wb-empty', ui.note || t('Pick odds to start a slip.')), repeatButton()); return; }
    if (state.slip.length > 1) {
      var modes = el('div', 'wb-modes');
      [['single', 'Single'], ['combo', 'Combo']].forEach(function (m) { var b = btn('wb-chipb', t(m[1]), 'mode', m[0]); b.setAttribute('aria-pressed', String(state.mode === m[0])); modes.appendChild(b); });
      box.appendChild(modes);
    }
    state.slip.forEach(function (s) {
      var e = byId(s.id), now = e ? odd(e, s.market, s.key) : s.odds;
      var leg = el('div', 'wb-leg' + (ui.added === s.id ? ' wb-new' : ''));
      var x = btn('wb-x', '×', 'remove', s.id); x.setAttribute('aria-label', t('Remove'));
      add(leg, add(el('p'), el('strong', null, label(e, s.market, s.key)), x), el('small', null, e.home + ' – ' + e.away),
        add(el('p', 'wb-leg-odds'), now !== s.odds ? el('s', null, money(s.odds)) : null, el('b', null, money(now))));
      box.appendChild(leg);
    });
    var sum = totals();
    var input = el('input'); input.type = 'number'; input.min = '0'; input.step = '1'; input.inputMode = 'decimal'; input.value = state.stake; input.setAttribute('data-act', 'stake'); input.setAttribute('aria-label', t('Stake'));
    var quick = el('div', 'wb-quick'); [5, 10, 25, 100].forEach(function (v) { quick.appendChild(btn('wb-chipb', String(v), 'quick', v)); });
    add(box, add(el('label', 'wb-stake'), el('span', null, t('Stake')), input), quick);
    if (sum.combo) box.appendChild(add(el('p', 'wb-sum'), el('span', null, t('Total odds')), el('b', null, money(slipOdds()))));
    box.appendChild(add(el('p', 'wb-sum'), el('span', null, t('Possible return')), el('b', 'wb-return', money(sum.back))));
    if (ui.note) box.appendChild(el('p', 'wb-note', ui.note));
    var changed = stale().length;
    var go = btn('wb-place', !sandbox() ? t('Sign in to bet') : changed ? t('Accept new odds') : t('Place bet') + ' · $' + money(sum.cost), changed ? 'accept' : 'place');
    go.disabled = !sandbox() || (!changed && !(sum.stake > 0));
    add(box, go, btn('wb-link', t('Clear'), 'clear'));
  }

  /* the last placed bet comes back into the slip with today's odds; the player still presses Place bet */
  function repeat() {
    var l = state.last; if (!l) return;
    var ok = [], gone = 0;
    l.legs.forEach(function (g) { var e = byId(g.id), o = e && e.status !== 'done' ? odd(e, g.market, g.key) : 0; if (o) ok.push({ id: g.id, market: g.market, key: g.key, odds: o }); else gone++; });
    ui.tab = 'slip';
    if (!ok.length) { ui.note = t('Those events are over.'); return; }
    state.slip = ok; state.mode = l.mode; state.stake = l.stake; ui.note = gone ? t('Some picks are no longer available.') : ''; ui.added = ok[0].id;
  }
  function repeatButton() { return state.last ? btn('wb-link wb-repeat', t('Repeat last bet'), 'repeat') : null; }

  function place() {
    var sum = totals(); if (!(sum.stake > 0)) return;
    if (sum.cost > balance() + 1e-9) { ui.note = t('Insufficient balance.'); return; }
    var legs = state.slip.map(function (s) { var e = byId(s.id); return { id: s.id, market: s.market, key: s.key, odds: s.odds, line: e.line, pick: label(e, s.market, s.key), match: e.home + ' – ' + e.away }; });
    if (sum.combo) state.bets.push({ at: Date.now(), legs: legs, stake: sum.stake, back: sum.stake * slipOdds(), result: 'Open' });
    else legs.forEach(function (l) { state.bets.push({ at: Date.now(), legs: [l], stake: sum.stake, back: sum.stake * l.odds, result: 'Open' }); });
    state.last = { mode: sum.combo ? 'combo' : 'single', stake: state.stake, legs: state.slip.map(function (s) { return { id: s.id, market: s.market, key: s.key }; }) };
    move(-sum.cost); state.slip = []; ui.note = ''; ui.tab = 'bets'; ui.fresh = true;
  }
  function legResult(l) {
    var e = byId(l.id); if (!e || e.status !== 'done') return null;
    if (l.market === 'total') { var goals = e.hs + e.as; var line = l.line == null ? TOTALS[e.sport] : l.line; return l.key === 'O' ? goals > line : goals < line; }
    return l.key === (e.hs > e.as ? '1' : e.hs < e.as ? '2' : 'X');
  }
  function settle() {
    state.bets.forEach(function (bet) {
      if (bet.result !== 'Open') return;
      var results = bet.legs.map(legResult);
      if (results.indexOf(false) > -1) bet.result = 'Lost';
      else if (results.indexOf(null) === -1) { bet.result = 'Won'; move(bet.back); }
    });
  }

  /* the simulation: clocks advance, scores happen, odds drift */
  var ticks = 0;
  function tick() {
    ticks++;
    events.forEach(function (e) {
      e.moved = {};
      if (e.status !== 'live') return;
      var before = e.hs + ':' + e.as;
      if (e.sport === 'basketball') { if (ticks % 2 === 0) e.clock++; e.hs += Math.random() < .55 ? 2 : 0; e.as += Math.random() < .55 ? 2 : 0; }
      else if (e.sport === 'tennis') { if (ticks % 9 === 0) { if (Math.random() < .5) e.hs++; else e.as++; e.clock = Math.min(3, e.hs + e.as + 1); } }
      else if (e.sport === 'cyber') { if (ticks % 2 === 0) { e.clock++; if (Math.random() < .5) e.hs++; else e.as++; } }
      else { e.clock++; if (Math.random() < (e.sport === 'hockey' ? .05 : .025)) { if (Math.random() < .5) e.hs++; else e.as++; } }
      var over = e.sport === 'tennis' ? e.hs === 2 || e.as === 2 : e.sport === 'cyber' ? e.hs >= 13 || e.as >= 13 : e.clock >= LENGTH[e.sport];
      if (over) { e.status = 'done'; state.done[e.id] = [e.hs, e.as]; state.slip = state.slip.filter(function (s) { return s.id !== e.id; }); return; }
      var scored = before !== e.hs + ':' + e.as;
      if (moveLine(e)) state.slip = state.slip.filter(function (s) { return s.id !== e.id || s.market !== 'total'; });
      if (scored && e.sport !== 'basketball' && e.sport !== 'cyber') {
        var fresh = makeMarkets(e, e.i);
        ['win', 'total'].forEach(function (market) { fresh[market].forEach(function (o) { var was = odd(e, market, o[0]); if (was !== o[1]) e.moved[market + o[0]] = o[1] > was ? 'up' : 'down'; }); });
        e.m = fresh; return;
      }
      ['win', 'total'].forEach(function (market) {
        e.m[market].forEach(function (o) {
          if (Math.random() > .16) return;
          var next = Math.max(1.04, Math.round(o[1] * (1 + (Math.random() - .5) * .09) * 100) / 100);
          if (next !== o[1]) e.moved[market + o[0]] = next > o[1] ? 'up' : 'down';
          o[1] = next;
        });
      });
    });
    settle(); kickoff(); save();
  }
  /* keep a few matches on: the next fixture starts, or a finished one with no open bet is replayed */
  function kickoff() {
    if (events.filter(function (e) { return e.status === 'live'; }).length >= 4) return;
    var held = {}; state.bets.forEach(function (b) { if (b.result === 'Open') b.legs.forEach(function (l) { held[l.id] = true; }); });
    var e = events.filter(function (x) { return x.status === 'next'; }).sort(function (a, b) { return a.at - b.at; })[0] ||
      events.filter(function (x) { return x.status === 'done' && !held[x.id]; })[0];
    if (!e) return;
    delete state.done[e.id];
    e.status = 'live'; e.at = Date.now(); e.clock = e.sport === 'tennis' ? 1 : 0; e.hs = 0; e.as = 0; e.closed = false; e.line = TOTALS[e.sport]; e.m = makeMarkets(e, e.i); e.moved = {};
  }

  var book = null, list = null, slip = null, bar = null, feat = null;
  function refresh(keepSlipInput) {
    if (!book || !book.isConnected) return;
    var active = doc.activeElement, mark = active && book.contains(active) && active.getAttribute('data-act') ? ['act', 'id', 'market', 'key'].map(function (k) { var v = active.getAttribute('data-' + k); return v ? '[data-' + k + '="' + v + '"]' : ''; }).join('') : null;
    renderFeatured(feat); renderList(list);
    if (!(keepSlipInput && active && active.getAttribute('data-act') === 'stake')) renderSlip(slip);
    if (mark && !book.contains(doc.activeElement)) { var again = book.querySelector(mark); if (again) again.focus({ preventScroll: true }); }
    bar.querySelector('.wb-bar-l>span').textContent = t('Bet slip');
    bar.setAttribute('data-n', String(state.slip.length));
    var cnt = bar.querySelector('em'); cnt.textContent = String(state.slip.length);
    bar.querySelector('strong').textContent = state.slip.length ? money(totals().combo ? slipOdds() : state.slip[state.slip.length - 1].odds) : '';
    var wide = book.classList.contains('wb-wide');
    book.classList.toggle('wb-menu-open', ui.menu && !wide); book.classList.toggle('wb-rail-off', ui.railOff);
    book.setAttribute('data-view', ui.view); book.classList.toggle('wb-find-open', ui.find || !!ui.query);
    Array.prototype.forEach.call(book.querySelectorAll('.wb-rail-sec'), function (s) { var f = !!ui.rfold[s.getAttribute('data-sec')]; s.querySelector('.wb-rail-body').hidden = f; s.querySelector('.wb-rail-h').setAttribute('aria-expanded', String(!f)); });
    var mb = $('.wb-menu', book); if (mb) mb.setAttribute('aria-expanded', String(wide ? !ui.railOff : ui.menu));
    Array.prototype.forEach.call(book.querySelectorAll('[data-act="sport"]'), function (b) {
      var id = b.getAttribute('data-id'); b.setAttribute('aria-pressed', String(id === ui.sport));
      b.querySelector('small').textContent = events.filter(function (e) { return e.status !== 'done' && (id === 'all' || e.sport === id); }).length;
    });
    Array.prototype.forEach.call(book.querySelectorAll('[data-act="view"]'), function (b) {
      var v = b.getAttribute('data-id'); b.setAttribute('aria-pressed', String(v === ui.view));
      var n = b.querySelector('small'); if (n && v === 'bets') { var oc = state.bets.filter(function (x) { return x.result === 'Open'; }).length; n.textContent = oc; n.hidden = !oc; } else if (n) n.textContent = events.filter(function (e) { return v === 'live' ? e.status === 'live' : v === 'schedule' ? e.status === 'next' : v === 'results' ? e.status === 'done' : e.status !== 'done'; }).length;
    });
    Array.prototype.forEach.call(book.querySelectorAll('[data-act="league"]'), function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-id') === ui.league)); });
    book.classList.toggle('wb-sheet-open', ui.sheet);
  }

  function act(e) {
    var b = e.target.closest('[data-act]'); if (!b || b.tagName === 'INPUT') return;
    var a = b.getAttribute('data-act'), id = b.getAttribute('data-id');
    if (a !== 'place') ui.note = '';
    if (a === 'sport') ui.sport = id;
    if (a === 'view') ui.view = id;
    if (a === 'tab') ui.tab = id;
    if (a === 'mode') state.mode = id;
    if (a === 'quick') state.stake = id;
    if (a === 'clear') state.slip = [];
    if (a === 'remove') state.slip = state.slip.filter(function (s) { return s.id !== id; });
    if (a === 'accept') state.slip.forEach(function (s) { var ev = byId(s.id); s.odds = odd(ev, s.market, s.key); });
    if (a === 'place') place();
    if (a === 'repeat') repeat();
    var wideNow = book.classList.contains('wb-wide');
    if (a === 'menu') { if (wideNow) { ui.railOff = !ui.railOff; try { localStorage.setItem(RAILKEY, ui.railOff ? 'off' : 'on'); } catch (x) {} } else ui.menu = !ui.menu; }
    else if (!wideNow && (a === 'sport' || a === 'view' || a === 'league' || a === 'mybets')) ui.menu = false;
    if (a === 'sport' || a === 'view' || a === 'league') ui.sheet = false;
    if (a === 'sport' || a === 'view' || a === 'league') { var nv = $('.wb-nav', book); if (nv && book.classList.contains('wb-narrow') && nv.getBoundingClientRect().top <= 80) { var mt = $('.wb-matches', book); if (mt) window.scrollTo({ top: window.scrollY + mt.getBoundingClientRect().top - 150, behavior: 'auto' }); } }
    if (a === 'sheet') ui.sheet = !ui.sheet;
    if (a === 'league') ui.league = ui.league === id ? null : id;
    if (a === 'fold') ui.fold[id] = !ui.fold[id];
    if (a === 'mybets') { if (book.classList.contains('wb-narrow')) { ui.view = 'bets'; ui.sport = 'all'; ui.league = null; ui.sheet = false; } else { ui.tab = 'bets'; ui.sheet = true; } }
    if (a === 'bettab') ui.betTab = id;
    if (a === 'rfold') { ui.rfold[id] = !ui.rfold[id]; try { localStorage.setItem(RFKEY, JSON.stringify(ui.rfold)); } catch (x) {} }
    if (a === 'find') { ui.find = !ui.find; var si = $('.wb-search', book); if (!ui.find && si) { si.value = ''; ui.query = ''; } else if (si) setTimeout(function () { si.focus(); }, 30); }
    if (a === 'fscroll') { var tr = $('.wb-ftrack', book); if (tr) tr.scrollBy({ left: (+id) * 288, behavior: 'smooth' }); }
    if (a === 'pick') {
      var market = b.getAttribute('data-market'), key = b.getAttribute('data-key'), ev = byId(id);
      var same = state.slip.some(function (s) { return s.id === id && s.market === market && s.key === key; });
      state.slip = state.slip.filter(function (s) { return s.id !== id; });
      if (!same) { state.slip.push({ id: id, market: market, key: key, odds: odd(ev, market, key) }); ui.added = id; }
      ui.tab = 'slip';
    }
    save(); refresh(); ui.added = null; ui.fresh = false;
  }

  function build(view) {
    ui.view = view === 'cyber' ? 'all' : view; ui.sport = view === 'cyber' ? 'cyber' : 'all';
    var pick = new URLSearchParams(location.search).get('discipline');
    if (pick) ui.sport = /^(football|basketball|tennis)$/.test(pick) ? pick : pick === 'ice-hockey' ? 'hockey' : /^(esports|cs2|dota-2|valorant|league-of-legends)/.test(pick) ? 'cyber' : 'none';
    book = el('div', 'wb-book'); book.setAttribute('data-lang', root.lang || 'en');
    var col = el('div', 'wb-book-main');
    var menuBtn = btn('wb-menu', null, 'menu'); menuBtn.setAttribute('aria-label', t('Sports menu')); menuBtn.setAttribute('aria-expanded', 'false');
    add(menuBtn, el('i', 'wb-menu-ic'), el('span', null, t('Sports menu')));
    var findBtn = btn('wb-find', null, 'find'); findBtn.setAttribute('aria-label', t('Search teams'));
    findBtn.innerHTML = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="6.5"/><path d="m16 16 4 4"/></svg>';
    var head = add(el('div', 'wb-book-title'), menuBtn, el('h1', null, t('Sportsbook')), findBtn);
    col.appendChild(head);
    var sports = el('div', 'wb-sports'); sports.setAttribute('role', 'group');
    [['all', 'All sports']].concat(SPORTS).forEach(function (s) {
      var b = btn('wb-sport', t(s[1]), 'sport', s[0]);
      var n = events.filter(function (e) { return e.status !== 'done' && (s[0] === 'all' || e.sport === s[0]); }).length;
      b.appendChild(el('small', null, String(n))); sports.appendChild(b);
    });
    var views = el('div', 'wb-views');
    [['all', 'Lobby'], ['live', 'Live'], ['schedule', 'Upcoming'], ['results', 'Results'], ['bets', 'My bets']].forEach(function (v) { var vb = btn('wb-view', t(v[1]), 'view', v[0]); if (v[0] === 'live' || v[0] === 'bets') vb.appendChild(el('small')); views.appendChild(vb); });
    var search = el('input', 'wb-search'); search.type = 'search'; search.placeholder = t('Search teams'); search.setAttribute('aria-label', t('Search teams'));
    search.addEventListener('input', function () { ui.query = search.value; renderList(list); });
    list = el('div', 'wb-matches'); feat = el('section', 'wb-featured'); feat.hidden = true;
    head.appendChild(search);
    add(col, add(el('div', 'wb-nav'), sports, add(el('div', 'wb-book-tools'), views)), feat, list);
    var rail = el('nav', 'wb-rail'); rail.setAttribute('aria-label', t('Sports menu'));
    var rtop = add(el('div', 'wb-rail-top'), el('strong', null, t('Sports menu')), btn('wb-rail-x', '\u00d7', 'menu')); rtop.lastChild.setAttribute('aria-label', t('Close')); rail.appendChild(rtop);
    function sec(id, title) { var w = el('div', 'wb-rail-sec'); w.setAttribute('data-sec', id); var h = btn('wb-rail-h', null, 'rfold', id); add(h, el('span', null, t(title)), el('i', 'wb-chev')); var body = el('div', 'wb-rail-body'); add(w, h, body); rail.appendChild(w); return body; }
    var rv = sec('views', 'Views');
    [['all', 'Lobby'], ['live', 'Live'], ['schedule', 'Upcoming'], ['results', 'Results']].forEach(function (v) { var b = btn('wb-rail-row', null, 'view', v[0]); add(b, el('span', null, t(v[1])), el('small')); rv.appendChild(b); });
    rv.appendChild(add(btn('wb-rail-row', null, 'mybets'), el('span', null, t('My bets'))));
    var lg = groupBy(events.filter(function (e) { return e.status !== 'done'; }), function (e) { return e.league; }).sort(function (a, b) { return b[1].length - a[1].length; }).slice(0, 5);
    var rs = sec('sports', 'Sports');
    [['all', 'All sports']].concat(SPORTS).forEach(function (sp) { var b = btn('wb-rail-row', null, 'sport', sp[0]); add(b, el('span', null, t(sp[1])), el('small', null, '0')); rs.appendChild(b); });
    var rl = sec('leagues', 'Top leagues');
    lg.forEach(function (l) { var b = btn('wb-rail-row wb-rail-league', null, 'league', l[0]); add(b, el('span', null, l[0]), el('small', null, String(l[1].length))); rl.appendChild(b); });
    slip = el('aside', 'wb-slip'); slip.setAttribute('aria-label', t('Bet slip'));
    bar = btn('wb-slip-bar', null, 'sheet'); add(bar, add(el('span', 'wb-bar-l'), el('span'), el('em')), el('strong'));
    var scrim = btn('wb-scrim', null, 'menu'); scrim.setAttribute('aria-label', t('Close')); scrim.tabIndex = -1;
    add(book, rail, col, slip, bar, scrim);
    book.addEventListener('keydown', function (e) { if (e.key === 'Escape' && ui.menu) { ui.menu = false; refresh(); var mb = $('.wb-menu', book); if (mb) mb.focus(); } });
    book.addEventListener('click', act);
    book.addEventListener('input', function (e) {
      if (e.target.getAttribute('data-act') !== 'stake') return;
      state.stake = e.target.value; save();
      var sum = totals(), ret = $('.wb-return', slip), go = $('.wb-place', slip);
      if (ret) ret.textContent = money(sum.back);
      if (go && go.getAttribute('data-act') === 'place' && sandbox()) { go.textContent = t('Place bet') + ' · $' + money(sum.cost); go.disabled = !(sum.stake > 0); }
    });
    if (window.ResizeObserver) new ResizeObserver(function (en) { var w = en[0].contentRect.width; book.classList.toggle('wb-narrow', w < 820); book.classList.toggle('wb-wide', w >= 1280); book.classList.toggle('wb-tight', w < 560); }).observe(book);
    return book;
  }

  /* The sportsbook comes from the provider and keeps its own look, so the pages only host it. Set
     window.WB_SPORTSBOOK = { url: 'https://provider.example/embed?view={view}' } before this script runs; {view} is one of
     cyber, live, schedule, results, all. Without a url the page shows a short note. The built-in sample sportsbook
     (everything above) is kept but only runs when window.WB_SIM_SPORTSBOOK is true. */
  function mountFrame(main, view) {
    var old = $(':scope>.wb-sbframe', main), lang = root.lang || 'en';
    if (old && old.getAttribute('data-lang') === lang) return;
    if (old) old.remove();
    var box = el('section', 'wb-sbframe'); box.setAttribute('data-lang', lang);
    var cfg = window.WB_SPORTSBOOK;
    if (cfg && cfg.url) {
      var f = el('iframe'); f.src = String(cfg.url).replace('{view}', encodeURIComponent(view)); f.title = t('Sportsbook');
      f.setAttribute('allow', 'fullscreen; clipboard-write'); f.setAttribute('referrerpolicy', 'strict-origin-when-cross-origin');
      box.appendChild(f);
    } else add(box, add(el('div', 'wb-sbframe-empty'), el('h1', null, t('Sportsbook')), el('p', null, t('The sportsbook opens here.'))));
    main.appendChild(box); main.classList.add('wb-replaced-book');
  }
  function mount() {
    var main = $('.stage>main'), shell = $('.app-shell'); if (!main || !shell) return;
    var view = PAGES[shell.getAttribute('data-page')]; if (!view) return;
    if (!window.WB_SIM_SPORTSBOOK) { mountFrame(main, view); return; }
    var old = $(':scope>.wb-book', main);
    if (old && old.getAttribute('data-lang') === (root.lang || 'en')) return;
    if (old) old.remove();
    main.appendChild(build(view)); main.classList.add('wb-replaced-book');
    settle(); refresh();
  }
  var queued = false;
  new MutationObserver(function () {
    if (queued) return; queued = true;
    requestAnimationFrame(function () { queued = false; mount(); });
  }).observe(doc.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['data-sandbox'] });
  mount();
  setInterval(function () {
    if (!book || !book.isConnected || doc.hidden) return;
    tick(); refresh(true);
  }, 4000);
})();
