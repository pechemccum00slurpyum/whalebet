/* v90 inner pages: one header, one card style. Figures are those shown on whalebet.com.
   Account activity is sample data and appears only for the preview member (never on the live domains). */
(function () {
  var doc = document, root = doc.documentElement;
  var $ = function (s, c) { return (c || doc).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || doc).querySelectorAll(s)); };
  function es() { return (root.lang || '').indexOf('es') === 0; }
  function T(en, sp) { return es() ? sp : en; }
  function el(tag, cls, text) { var e = doc.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
  function add(p) { for (var i = 1; i < arguments.length; i++) if (arguments[i]) p.appendChild(arguments[i]); return p; }
  function a(cls, href, text) { var n = el('a', cls, text); n.href = href; if (/^https?:/.test(href)) n.rel = 'noopener'; return n; }
  function button(cls, text, fn) { var b = el('button', cls, text); b.type = 'button'; if (fn) b.addEventListener('click', fn); return b; }
  function img(src, cls, alt) { var i = el('img', cls); i.src = src; i.alt = alt || ''; i.loading = 'lazy'; return i; }
  function member() { var s = $('.app-shell'); return !!s && s.getAttribute('data-sandbox') === 'true' && !root.hasAttribute('data-w2-guest'); }
  function money(v) { return '$' + v.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }); }
  function wallet() { var w = $('.header .wallet-primary'); if (w) w.click(); else signIn(); }
  function signIn() { if (window.WB102) { window.WB102.open('login'); return; } var l = $$('.header a').filter(function (n) { return /modal=login/.test(n.href); })[0]; if (l) location.href = l.href; }
  function head(title, sub, action) { return add(el('header', 'wb-ph'), add(el('div'), el('h1', null, title), sub ? el('p', null, sub) : null), action); }
  function card(cls, title, right) { var s = el('section', 'wb-card ' + (cls || '')); if (title) add(s, add(el('div', 'wb-card-head'), el('h2', null, title), right)); return s; }
  function terms() {
    return add(el('p', 'wb-terms'), doc.createTextNode(T('18+. Terms apply. Availability depends on country and account eligibility. ', '18+. Se aplican condiciones. La disponibilidad depende del país y de la cuenta. ')),
      a('', 'terms.html', T('Terms and conditions', 'Términos y condiciones')));
  }
  function dialog(title, body, actions) {
    var d = el('dialog', 'wb-modal'); d.setAttribute('aria-labelledby', 'wb-modal-title');
    var h = el('h2', null, title); h.id = 'wb-modal-title';
    var x = button('wb-modal-x', '×', function () { d.close(); }); x.setAttribute('aria-label', T('Close', 'Cerrar'));
    add(d, add(el('div', 'wb-modal-head'), h, x), body, actions);
    d.addEventListener('close', function () { d.remove(); });
    d.addEventListener('click', function (e) { if (e.target === d) d.close(); });
    doc.body.appendChild(d); d.showModal(); return d;
  }

  /* ---------- promotions: every offer is the same card ---------- */
  function promos() {
    return [
      { key: 'welcome', wide: true, title: T('+500% to start', '+500% para empezar'), line: T('Your first 4 deposits are multiplied ×5.', 'Tus 4 primeros depósitos se multiplican ×5.'),
        steps: [T('Make a deposit.', 'Haz un depósito.'), T('It is multiplied ×5.', 'Se multiplica ×5.'), T('This applies to each of your first 4 deposits.', 'Se aplica a cada uno de tus 4 primeros depósitos.')] },
      { key: 'first', title: T('+100% first deposit', '+100% en tu primer depósito'), line: T('From 3 USD, up to 500 USD bonus.', 'Desde 3 USD, bono de hasta 500 USD.'),
        steps: [T('Deposit 3 USD or more.', 'Deposita 3 USD o más.'), T('Receive a +100% bonus of up to 500 USD.', 'Recibe un bono del +100% de hasta 500 USD.')] },
      { key: 'free', title: T('Win an Audi R8', 'Gana un Audi R8'), line: T('And an iPhone 17 Pro Max. One ticket a day.', 'Y un iPhone 17 Pro Max. Un boleto al día.'), go: 'free-money.html', cta: T('Get tickets', 'Conseguir boletos') },
      { key: 'vip', title: T('VIP Club', 'Club VIP'), line: T('10 ranks, from Fangtooth to Leviathan.', '10 rangos, de Fangtooth a Leviathan.'), go: 'vip-club.html', cta: T('See ranks', 'Ver rangos') }
    ];
  }
  function promoArt(key) {
    var box = el('div', 'wb-promo-art wb-art-' + key); box.setAttribute('aria-hidden', 'true');
    if (key === 'welcome' || key === 'cashback') box.appendChild(img('assets/promo-' + key + '-desktop.webp'));
    else if (key === 'first') ['usdt', 'btc', 'eth', 'ltc', 'usdc'].forEach(function (c, i) { var n = img('assets/coin-' + c + '.svg'); n.style.setProperty('--i', i); box.appendChild(n); });
    else if (key === 'free') for (var k = 0; k < 3; k++) { var t = el('span', 'wb-stub'); t.style.setProperty('--i', k); add(t, img('assets/whale.svg')); box.appendChild(t); }
    else if (window.WBCreature) { var s = el('span', 'wb-art'); s.innerHTML = window.WBCreature(9); box.appendChild(s); }
    return box;
  }
  function details(p) {
    var body = add(el('div', 'wb-modal-body'), promoArt(p.key), el('p', null, p.line));
    var ol = el('ol', 'wb-steps'); (p.steps || []).forEach(function (s) { ol.appendChild(el('li', null, s)); });
    var d = dialog(p.title, add(body, ol, terms()), add(el('div', 'wb-modal-actions'), button('wb-btn', T('Deposit now', 'Depositar'), function () { d.close(); wallet(); })));
  }
  /* Promotion logic. Every promotion has a TYPE and a STATE; the state tag and the buttons both come from them.
     type: deposit (welcome, first deposit) | draw (ticket giveaway) | program (VIP Club). Recurring rewards (cashback, daily reload,
     level, weekly, monthly) are claimed in the Rewards panel and are not promotions.
     state: available (can be taken) | active (running now) | completed (received) | expired (missed).
     Buttons: deposit+available = Deposit, Details | deposit+active = Play, Details | draw = Get tickets | program+available = See ranks |
     program+active = View progress | completed and expired = none (the card shows the date). */
  var KINDS = { welcome: 'deposit', first: 'deposit', free: 'draw', vip: 'program' };
  function pstate(p) {
    var d = bonusData();
    if (d && (d.active || []).some(function (b) { return b.key === p.key; })) return 'active';
    return KINDS[p.key] === 'program' && member() ? 'active' : 'available';
  }
  function offerActions(p, st) {
    var box = el('div', 'wb-promo-actions'), kind = KINDS[p.key];
    if (kind === 'deposit') add(box, st === 'active' ? a('wb-btn', 'casino.html', T('Play', 'Jugar')) : button('wb-btn', T('Deposit', 'Depositar'), wallet), button('wb-btn wb-btn-quiet', T('Details', 'Detalles'), function () { details(p); }));
    else if (kind === 'program' && st === 'active') box.appendChild(a('wb-btn', p.go, T('View progress', 'Ver progreso')));
    else box.appendChild(a('wb-btn', p.go, p.cta));
    return box;
  }
  function offerCard(p, i, st) {
    var c = el('article', 'wb-promo' + (p.wide ? ' wb-promo-big' : '')); c.style.setProperty('--i', i);
    var actions = offerActions(p, st || pstate(p)); c.setAttribute('data-state', st || pstate(p));
    return add(c, promoArt(p.key), add(el('div', 'wb-promo-text'), el('h2', null, p.title), el('p', null, p.line), actions));
  }
  /* Bonus states. Real data: window.WB_BONUSES = { active: [{ key, title, line, progress: 0-100, endsAt: ms or ISO date }],
     cashback: { current, history: [{ period, amount, status }] }, archived: [{ title, date, status: 'expired'|'unclaimed'|'inactive' }] }
     then dispatch "wb:bonuses". Without it, the preview member sees sample entries and guests see none. */
  /* the menu counter and the Available tab count the same thing: offers that are not already running */
  window.WBPromoCount = function () { var d = bonusData(), taken = ((d && d.active) || []).map(function (b) { return b.key; }); return promos().filter(function (p) { return taken.indexOf(p.key) < 0 && pstate(p) === 'available'; }).length; };
  setTimeout(function () { dispatchEvent(new Event('wb:promocount')); }, 0);
  var tabNow = null;
  function sampleEnd() {
    var k = 'wb.bonus.end', v = null;
    try { v = +sessionStorage.getItem(k); if (!v || v < Date.now()) { v = Date.now() + (4 * 24 + 7) * 3600e3; sessionStorage.setItem(k, String(v)); } } catch (e) { v = Date.now() + (4 * 24 + 7) * 3600e3; }
    return v;
  }
  /* "4d 7h left", "6h 20m left", "Ended" */
  function left(ms) {
    var d = ms - Date.now(); if (d <= 0) return T('Ended', 'Terminado');
    var m = Math.floor(d / 60000), days = Math.floor(m / 1440), h = Math.floor(m % 1440 / 60);
    return days ? days + 'd ' + h + T('h left', 'h restantes') : h ? h + 'h ' + (m % 60) + T('m left', 'm restantes') : (m || 1) + T('m left', 'm restantes');
  }
  function countdown(node, x) {
    var end = typeof x.endsAt === 'string' ? Date.parse(x.endsAt) : x.endsAt;
    if (!end) { node.textContent = T('Ends ', 'Termina ') + (x.ends || ''); return; }
    var date = new Date(end).toLocaleDateString(es() ? 'es' : 'en-GB', { day: 'numeric', month: 'short' });
    function paint() {
      node.textContent = left(end); node.title = T('Ends ', 'Termina ') + date;
      node.setAttribute('data-urgent', String(end - Date.now() < 864e5));
      if (!node.isConnected) clearInterval(node.wbTimer);
    }
    paint(); node.wbTimer = setInterval(paint, 30000);
  }
  function bonusData() {
    if (window.WB_BONUSES) return window.WB_BONUSES;
    if (!member()) return null;
    return {
      active: [{ key: 'first', title: T('+100% first deposit', '+100% en tu primer depósito'), line: T('$100.00 bonus on your $100.00 deposit.', 'Bono de $100.00 por tu depósito de $100.00.'), progress: 40, endsAt: sampleEnd() }],
      cashback: { current: 6.2, history: [{ period: '30 Nov – 6 Dec', amount: 18.4, status: 'paid' }, { period: '16 – 22 Nov', amount: 11.75, status: 'paid' }] },
      archived: [{ key: 'reload', title: T('Autumn free spins', 'Giros gratis de otoño'), date: '12 Nov', status: 'completed' }, { key: 'reload', title: T('Halloween drop', 'Sorpresa de Halloween'), date: '1 Nov', status: 'expired' }]
    };
  }
  function empty(text, signin) {
    var box = card('wb-empty-state'); add(box, el('p', null, text));
    if (signin) box.appendChild(button('wb-btn', T('Sign in', 'Iniciar sesión'), signIn));
    return box;
  }
  /* past bonuses use the same card as every other promotion; only two outcomes: completed (you received it) or expired */
  function pastState(st) { return st === 'completed' || st === 'paid' ? 'completed' : 'expired'; }
  function pastCard(x, i) {
    var c = el('article', 'wb-promo'); c.style.setProperty('--i', i); c.setAttribute('data-state', 'past');
    return add(c, promoArt(x.key || 'reload'), add(el('div', 'wb-promo-text'), el('h2', null, x.title), el('p', null, x.date)));
  }
  function stateTag(card, status) { var c = chip(status); c.className += ' wb-state-tag'; card.insertBefore(c, card.firstChild); return card; }
  function activeCard(x, i) {
    var c = el('article', 'wb-promo'); c.style.setProperty('--i', i); c.setAttribute('data-state', 'active');
    var bar = el('div', 'wb-meter'); bar.setAttribute('role', 'progressbar'); bar.setAttribute('aria-valuemin', '0'); bar.setAttribute('aria-valuemax', '100'); bar.setAttribute('aria-valuenow', x.progress); bar.setAttribute('aria-label', T('Wagering progress', 'Progreso de apuesta'));
    var fill = el('i'); fill.style.width = x.progress + '%'; bar.appendChild(fill);
    return add(c, promoArt(x.key), add(el('div', 'wb-promo-text'), el('h2', null, x.title), el('p', null, x.line), bar,
      add(el('p', 'wb-meter-ends'), el('span', null, x.progress + '% ' + T('wagered', 'apostado')), (function () { var s = el('span', 'wb-left'); countdown(s, x); return s; })()),
      (function () { var pr = promos().filter(function (q) { return q.key === x.key; })[0]; return pr ? offerActions(pr, 'active') : null; })()));
  }
  function promotions(page) {
    var data = bonusData(), active = (data && data.active) || [], archived = (data && data.archived) || [];
    var taken = active.map(function (b) { return b.key; });
    var offers = promos().filter(function (p) { return taken.indexOf(p.key) < 0; });
    var avail = offers.filter(function (p) { return pstate(p) === 'available'; }), running = offers.filter(function (p) { return pstate(p) === 'active'; });
    var total = active.length + offers.length + archived.length;
    var defs = [['all', T('All', 'Todos'), total], ['available', T('Available', 'Disponibles'), avail.length], ['active', T('Active', 'Activos'), active.length + running.length], ['archived', T('Archived', 'Archivados'), archived.length]];
    var ids = defs.map(function (d) { return d[0]; });
    var want = tabNow || new URLSearchParams(location.search).get('tab'); if (ids.indexOf(want) < 0) want = 'all';
    var tabs = el('div', 'wb-tabs'); tabs.setAttribute('role', 'tablist'); tabs.setAttribute('aria-label', T('Bonus status', 'Estado de bonos'));
    var body = el('div', 'wb-tab-body'); body.setAttribute('role', 'tabpanel');
    var buttons = defs.map(function (d) {
      var b = button(null, d[1], function () { show(d[0]); }); b.setAttribute('role', 'tab'); b.setAttribute('data-tab', d[0]);
      if (d[2]) b.appendChild(el('span', 'wb-count', String(d[2])));
      return tabs.appendChild(b);
    });
    function show(id) {
      tabNow = id; body.textContent = '';
      buttons.forEach(function (b) { b.setAttribute('aria-selected', String(b.getAttribute('data-tab') === id)); });
      if (id === 'all') {
        /* every bonus and offer in one place, each marked with its status */
        var all = el('div', 'wb-promos'), n = 0;
        active.forEach(function (x) { all.appendChild(stateTag(activeCard(x, n++), 'active')); });
        running.forEach(function (p) { all.appendChild(stateTag(offerCard(p, n++, 'active'), 'active')); });
        avail.forEach(function (p) { all.appendChild(stateTag(offerCard(p, n++, 'available'), 'available')); });
        body.appendChild(all);
        if (!data) body.appendChild(empty(T('Sign in to see your active and past bonuses.', 'Inicia sesión para ver tus bonos activos y pasados.'), true));
        else if (archived.length) {
          archived.forEach(function (x) { all.appendChild(stateTag(pastCard(x, n++), pastState(x.status))); });
        }
      } else if (id === 'available') {
        var grid = el('div', 'wb-promos'); avail.forEach(function (p, i) { grid.appendChild(stateTag(offerCard(p, i, 'available'), 'available')); }); body.appendChild(grid);
      } else if (!data) body.appendChild(empty(T('Sign in to see your bonuses.', 'Inicia sesión para ver tus bonos.'), true));
      else if (id === 'active') {
        if (!active.length && !running.length) { body.appendChild(empty(T('No active bonuses.', 'No hay bonos activos.'))); return; }
        var list = el('div', 'wb-promos');
        active.forEach(function (x, i) { list.appendChild(stateTag(activeCard(x, i), 'active')); });
        running.forEach(function (p, i) { list.appendChild(stateTag(offerCard(p, active.length + i, 'active'), 'active')); });
        body.appendChild(list);
      } else {
        if (!archived.length) { body.appendChild(empty(T('Nothing archived yet.', 'Nada archivado todavía.'))); return; }
        var old = el('div', 'wb-promos');
        archived.forEach(function (x, i) { old.appendChild(stateTag(pastCard(x, i), pastState(x.status))); });
        body.appendChild(old);
      }
    }
    add(page, head(T('Promotions', 'Promociones')), tabs, body, terms());
    show(want);
  }
  function chip(status) {
    var words = { available: T('Available', 'Disponible'), active: T('Active', 'Activo'), paid: T('Paid', 'Pagado'), completed: T('Completed', 'Completado'), expired: T('Expired', 'Caducado'), unclaimed: T('Unclaimed', 'Sin reclamar'), inactive: T('Inactive', 'Inactivo') };
    var c = el('em', 'wb-chip-state', words[status] || status); c.setAttribute('data-status', status); return c;
  }
  addEventListener('wb:bonuses', function () { var p = $('.wb-page-bonuses'); if (p) { p.removeAttribute('data-key'); render(); } });

  /* ---------- free money: one ticket a day ---------- */
  var FREE = 'wb.free.v1';
  function ticketState() { try { return JSON.parse(localStorage.getItem(FREE)) || { n: 0, day: '' }; } catch (e) { return { n: 0, day: '' }; } }
  function freeMoney(page) {
    var st = ticketState(), today = new Date().toDateString(), ready = st.day !== today && st.n < 32, mine = member();
    var hero = el('section', 'wb-giveaway');
    var claim = button('wb-btn wb-claim', !mine ? T('Sign in to claim', 'Inicia sesión') : ready ? T('Claim today’s ticket', 'Reclamar boleto de hoy') : T('Next ticket tomorrow', 'Próximo boleto mañana'));
    claim.disabled = mine && !ready;
    var count = el('strong', 'wb-count', (mine ? st.n : 0) + ' / 32');
    var grid = el('ol', 'wb-tickets'); grid.setAttribute('aria-label', T('Your tickets', 'Tus boletos'));
    for (var i = 1; i <= 32; i++) { var li = el('li', mine && i <= st.n ? 'wb-owned' : null, String(i)); li.style.setProperty('--i', i); grid.appendChild(li); }
    claim.addEventListener('click', function () {
      if (!mine) return signIn();
      st.n++; st.day = today; try { localStorage.setItem(FREE, JSON.stringify(st)); } catch (e) {}
      var li = grid.children[st.n - 1]; li.classList.add('wb-owned', 'wb-just');
      count.textContent = st.n + ' / 32'; claim.disabled = true; claim.textContent = T('Next ticket tomorrow', 'Próximo boleto mañana');
    });
    var prizes = add(el('div', 'wb-prizes'), el('span', null, 'Audi R8'), el('span', null, 'iPhone 17 Pro Max'));
    add(hero, add(el('div'), prizes, el('p', null, T('Collect a ticket every day to join the draw.', 'Consigue un boleto cada día para entrar en el sorteo.')), claim), promoArt('free'));
    add(page, head(T('Free Money', 'Dinero gratis')), hero, add(card('', T('Your tickets', 'Tus boletos'), count), grid), terms());
  }

  /* ---------- providers ---------- */
  var LOGOS = { 'BGaming': 'bgaming.svg', 'Betsoft': 'betsoft.svg', 'Evolution': 'evolution.svg', 'Ezugi': 'ezugi.svg', 'Hacksaw Gaming': 'hacksaw-gaming.png', 'InOut Games': 'inout-games.svg', 'Onlyplay': 'onlyplay.svg', 'PG Soft': 'pg-soft.png', 'Pragmatic Play': 'pragmatic-play.png' };
  function providers(page) {
    var by = {}; (window.WB_GAMES || []).forEach(function (g) { (by[g.p] = by[g.p] || []).push(g); });
    var grid = el('ul', 'wb-providers');
    Object.keys(by).sort(function (x, y) { return by[y].length - by[x].length; }).forEach(function (p, i) {
      var li = el('li'); li.style.setProperty('--i', i);
      var link = a('wb-provider', 'casino.html?all=1&q=' + encodeURIComponent(p)); link.setAttribute('aria-label', p);
      var covers = el('span', 'wb-stack'); by[p].slice(0, 3).forEach(function (g) { covers.appendChild(img('assets/' + g.id + '.webp')); });
      add(link, covers, add(el('span', 'wb-logo'), LOGOS[p] ? img('assets/provider-' + LOGOS[p], null, p) : el('strong', null, p)),
        el('small', null, by[p].length + ' ' + (by[p].length === 1 ? T('game', 'juego') : T('games', 'juegos'))));
      grid.appendChild(add(li, link));
    });
    add(page, head(T('Providers', 'Proveedores')), grid);
  }

  /* ---------- help and policy pages ---------- */
  var HELP = [['support.html'], ['payments.html'], ['responsible-gaming.html'], ['underage-gaming.html'], ['terms.html'], ['privacy.html'], ['kyc.html'], ['dispute-resolution.html'], ['sportsbook-rules.html']];
  function help(page, main, kind) {
    var hero = $(':scope>.preview-hero', main), grid = $(':scope>.info-grid', main); if (!hero || !grid) return false;
    var title = $('h1', hero).textContent, sub = ($('p:not([class])', hero) || $$('p', hero).pop() || {}).textContent, official = $('a.primary-action,a[href^="http"],a[href^="mailto"]', hero);
    var nav = el('nav', 'wb-help-nav'); nav.setAttribute('aria-label', T('Help and policies', 'Ayuda y políticas'));
    var here = location.pathname.split('/').pop() || 'index.html';
    HELP.forEach(function (row) {
      var f = $('footer a[href^="' + row[0] + '"]'); if (!f) return;
      var n = a(null, f.getAttribute('href'), f.textContent.trim()); if (row[0] === here) n.setAttribute('aria-current', 'page'); nav.appendChild(n);
    });
    var body = el('div', 'wb-help-body');
    if (kind === 'support') {
      var tiles = el('div', 'wb-contact');
      [['mailto:support@whalebet.gg', T('Email', 'Correo'), 'support@whalebet.gg'], ['https://discord.gg/whalebet', 'Discord', T('Community server', 'Servidor de la comunidad')], ['https://t.me/official_whalebet', 'Telegram', '@official_whalebet']].forEach(function (c) {
        tiles.appendChild(add(a('wb-card wb-tile', c[0]), el('strong', null, c[1]), el('small', null, c[2])));
      });
      body.appendChild(tiles);
    }
    if (kind === 'payments') {
      var coins = el('ul', 'wb-coins');
      [['usdt', 'USDT'], ['usdc', 'USDC'], ['btc', 'Bitcoin'], ['eth', 'Ethereum'], ['bnb', 'BNB'], ['doge', 'Dogecoin'], ['ltc', 'Litecoin'], ['trx', 'TRON'], ['bch', 'Bitcoin Cash'], ['dash', 'Dash'], ['xlm', 'Stellar'], ['xmr', 'Monero'], ['zec', 'Zcash']].forEach(function (c) {
        coins.appendChild(add(el('li'), img('assets/coin-' + c[0] + '.svg'), el('span', null, c[1])));
      });
      body.appendChild(add(card('', T('Cryptocurrencies', 'Criptomonedas'), button('wb-btn', T('Deposit', 'Depositar'), wallet)), coins));
    }
    var qa = card('wb-qa', T('Common questions', 'Preguntas frecuentes'));
    $$('details', grid).forEach(function (d) {
      var s = $('summary', d), copy = $('p', d); if (!s || !copy) return;
      var n = el('details'); add(n, el('summary', null, s.textContent.trim()), el('p', null, copy.textContent.trim())); qa.appendChild(n);
    });
    if ($('details', qa)) { $('details', qa).open = true; body.appendChild(qa); }
    var link = null; if (official && !/^mailto/.test(official.getAttribute('href')) && kind !== 'support') link = a('wb-btn wb-btn-quiet', official.getAttribute('href'), T('Full policy', 'Política completa'));
    add(page, head(title, sub, link), add(el('div', 'wb-help'), nav, body));
    return true;
  }

  /* ---------- account ---------- */
  var tab = 'overview';
  function W2() { return window.WB102; }
  function account(page) {
    var W = W2();
    if (!member()) {
      add(page, head(T('My account', 'Mi cuenta')), add(card('wb-empty-card'), W.empty({ icon: 'lock', title: 'Log in to see your account', text: 'Your balance, transactions, devices and security settings are here once you are signed in.', actions: [W.btn('', 'Log in', function () { W.open('login'); }), W.btn('quiet', 'Create account', function () { W.open('register'); })], bare: true })));
      return;
    }
    var hash = location.hash.slice(1); if (['overview', 'transactions', 'statistics', 'sessions', 'settings'].indexOf(hash) > -1) tab = hash;
    var tabs = el('div', 'wb-tabs'); tabs.setAttribute('role', 'tablist');
    var body = el('div', 'wb-tab-body'); body.setAttribute('role', 'tabpanel');
    var defs = [['overview', 'Overview'], ['transactions', 'Transactions'], ['statistics', 'Statistics'], ['sessions', 'Sessions'], ['settings', 'Settings']];
    function show(id) {
      tab = id; $$('button', tabs).forEach(function (b) { b.setAttribute('aria-selected', String(b.dataset.tab === id)); });
      body.textContent = ''; body.classList.remove('wb-enter'); void body.offsetWidth; body.classList.add('wb-enter');
      ({ overview: overview, transactions: transactions, statistics: statistics, sessions: sessions, settings: settings })[id](body);
    }
    defs.forEach(function (d) { var b = button(null, d[1], function () { show(d[0]); history.replaceState(null, '', '#' + d[0]); }); b.dataset.tab = d[0]; b.setAttribute('role', 'tab'); tabs.appendChild(b); });
    add(page, head(T('My account', 'Mi cuenta')), tabs, body); show(tab);
  }
  function avatar() { var i = $('.header .account-link img, .header [class*=avatar] img'); return img(i ? i.getAttribute('src') : 'assets/player-01.webp', 'wb-avatar'); }
  function kvRow(label, value, right, chip) { var li = el('li'), l = el('div'), v = el('strong', null, value); if (chip) v.appendChild(el('span', 'w2-chip ' + chip[0], chip[1])); add(l, el('small', null, label), v); add(li, l, right); return li; }
  function lvl(todo, title, text, right) { var W = W2(); return add(el('div', 'w2-lvl' + (todo ? ' todo' : '')), add(el('span', 'ic'), W.ic(todo ? 'alert' : 'check')), add(el('div'), el('strong', null, title), el('small', null, text)), right); }
  function pref(key, label, sub, on, lock) {
    var k = 'wb.pref.' + key; try { var v = localStorage.getItem(k); if (v != null) on = v === '1'; } catch (e) {}
    var box = el('input'); box.type = 'checkbox'; box.checked = on; box.setAttribute('role', 'switch'); if (lock) box.disabled = true;
    box.addEventListener('change', function () { try { localStorage.setItem(k, box.checked ? '1' : '0'); } catch (e) {} if (key === '2fa') W2().toast({ type: box.checked ? 'success' : 'info', title: box.checked ? 'Two-factor authentication is on' : 'Two-factor authentication is off', text: box.checked ? 'You will enter a code from your authenticator app when you log in.' : 'Your account is less protected without it.' }); });
    return add(el('label', 'wb-switch'), add(el('span'), doc.createTextNode(label), sub ? el('small', null, sub) : null), box);
  }
  function overview(body) {
    var W = W2(), bal = window.wbUSDT ? window.wbUSDT() : null, V = window.WBVIP, m = V && V.me();
    var who = add(card('wb-who'), avatar(), add(el('div'), el('strong', null, 'ReefRunner'), el('small', null, m ? V.name(m.level) : '')));
    var balance = add(card('wb-balance'), add(el('div'), el('small', null, 'Balance'), el('strong', null, bal == null ? '—' : bal.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' USDT')), button('wb-btn', 'Deposit', wallet));
    var info = card('', 'Personal information');
    add(info, add(el('ul', 'w2-kv'),
      kvRow('Username', 'ReefRunner', el('span', 'w2-chip', 'Locked')),
      kvRow('Email', 'ree•••••@mail.com', button('w2-link', 'Change', function () { W.toast({ type: 'info', title: 'Confirm by email', text: 'We send a link to your current address before changing it.' }); }), ['pos', 'Verified']),
      kvRow('Phone', 'Not added', button('w2-link', 'Add', function () { W.toast({ type: 'info', title: 'Add a phone number', text: 'We text a 6-digit code to confirm it.' }); })),
      kvRow('Country', 'Georgia', null), kvRow('Date of birth', W.kycState() === 'verified' ? '12 May 1994' : 'Shown after identity verification', null), kvRow('Member since', 'November 2026', null)));
    var st = W.kycState(), ver = card('', 'Verification'), act;
    if (st === 'none') act = W.btn('sm', 'Verify', function () { W.open('kyc'); });
    else if (st === 'review') act = el('span', 'w2-chip warn', 'In review');
    else if (st === 'rejected') act = W.btn('sm', 'Try again', function () { W.open('kyc'); });
    else act = el('span', 'w2-chip pos', 'Verified');
    add(ver, lvl(false, 'Level 1 · Email', 'Email confirmed. You can play and deposit.', el('span', 'w2-chip pos', 'Done')),
      lvl(st !== 'verified', 'Level 2 · Identity', st === 'review' ? 'We are checking your documents.' : st === 'rejected' ? 'We could not read your document. Upload it again.' : st === 'verified' ? 'Higher withdrawal limits are unlocked.' : 'Unlocks higher withdrawal limits and faster payouts.', act));
    var sec = card('', 'Security');
    add(sec, add(el('div', 'w2-pref'), add(el('div', 'wb-switch'), add(el('span'), doc.createTextNode('Password'), el('small', null, 'Last changed 3 months ago')), button('w2-link', 'Change', function () { W.auth('newpass'); })),
      pref('2fa', 'Two-factor authentication', 'Recommended. Codes from an authenticator app.', false), pref('alerts', 'Email me about new sign-ins', null, true),
      add(el('div', 'wb-switch'), add(el('span'), doc.createTextNode('Anti-phishing code'), el('small', null, 'Shown in every email we send you')), button('w2-link', 'Set up', function () { W.toast({ type: 'info', title: 'Choose a 4–8 character code', text: 'Only you and WhaleBet know it.' }); }))));
    var vip = card('wb-vip-mini', T('VIP progress', 'Progreso VIP'), a('wb-more', 'vip-club.html', T('All ranks', 'Todos los rangos')));
    vip.appendChild(el('div', 'profile-vip'));
    var recent = card('', 'Recent activity', button('wb-more', 'See all', function () { var b = $('.wb-tabs [data-tab=transactions]'); if (b) b.click(); }));
    recent.appendChild(table(rows().slice(0, 4)));
    var grid = el('div', 'w2-acct'); add(grid, add(el('div', 'col'), info, sec), add(el('div', 'col'), ver, vip)); var span = el('div', 'span'); span.appendChild(recent); grid.appendChild(span);
    add(body, add(el('div', 'wb-two'), who, balance), grid);
    if (!overview.bound) { overview.bound = true; addEventListener('wb:kyc', function () { var b = $('.wb-tabs [data-tab=overview][aria-selected=true]'); if (b) b.click(); }); }
  }
  function rows() {
    var now = Date.now(), list = [
      [now - 36e5 * 5, T('Deposit', 'Depósito'), 'USDT (TRC20)', 100], [now - 36e5 * 26, T('Weekly cashback', 'Reembolso semanal'), T('Casino', 'Casino'), 18.4],
      [now - 36e5 * 49, T('Bet', 'Apuesta'), 'Chicken Road', -5], [now - 36e5 * 50, T('Win', 'Premio'), 'Fortune Rabbit', 42.6], [now - 36e5 * 74, T('Withdrawal', 'Retiro'), 'USDT (TRC20)', -60],
      [now - 36e5 * 98, T('Deposit', 'Depósito'), 'USDT (TRC20)', 50]
    ];
    try {
      (JSON.parse(sessionStorage.getItem('wb.demo.book.v1')) || { bets: [] }).bets.forEach(function (b) {
        list.unshift([b.at || now, T('Sports bet', 'Apuesta deportiva'), b.legs.map(function (l) { return l.pick; }).join(' + '), -b.stake]);
        if (b.result === 'Won') list.unshift([b.at || now, T('Sports win', 'Premio deportivo'), b.legs.map(function (l) { return l.pick; }).join(' + '), b.back]);
      });
    } catch (e) {}
    return list;
  }
  function table(list) {
    var t = el('table', 'wb-table'), body = el('tbody');
    list.forEach(function (r, i) {
      var tr = el('tr'); tr.style.setProperty('--i', i);
      add(tr, add(el('td'), el('strong', null, r[1]), el('small', null, r[2])),
        el('td', 'wb-when', new Date(r[0]).toLocaleDateString(root.lang || 'en', { month: 'short', day: 'numeric' })),
        el('td', r[3] > 0 ? 'wb-plus' : 'wb-minus', (r[3] > 0 ? '+' : '−') + money(Math.abs(r[3]))));
      body.appendChild(tr);
    });
    return add(t, body);
  }
  /* bets: one list, win or loss shown in the payout, no separate Wins */
  var BETGAMES = [['Keno', 'originals', null], ['Mines', 'originals', null], ['Dice', 'originals', null], ['Limbo', 'originals', 'pragmaticexternal-Limbo'], ['Plinko Rush', 'casino', 'bsg-PlinkoRush'], ['Fortune Rabbit', 'casino', 'pgsoft-FortuneRabbit'], ['Chicken Road 2', 'casino', 'inout-ChickenRoad2'], ['Gates of Olympus 1000', 'casino', 'pragmaticexternal-GatesofOlympus1000'], ['Sweet Bonanza 1000', 'casino', 'pragmaticexternal-SweetBonanza1000'], ['Sugar Rush 1000', 'casino', 'pragmaticexternal-SugarRush1000'], ['Crazy Time', 'casino', 'evolution-crazytime'], ['Barcelona v Real Madrid', 'sports', null], ['Arsenal v Chelsea', 'sports', null]];
  var BETMULT = [0, 0.5, 0.8, 1.2, 1.5, 2, 3.5, 8];
  function betData() {
    if (betData.c) return betData.c;
    var seed = 20261221, r = function () { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; }, out = [], at = Date.now() - 36e5, i, g, b, m;
    try {
      (JSON.parse(sessionStorage.getItem('wb.demo.book.v1')) || { bets: [] }).bets.forEach(function (x) { out.push({ id: 'SP' + String(x.at || 0).slice(-6), at: x.at || Date.now(), game: x.legs.map(function (l) { return l.pick; }).join(' + '), cat: 'sports', gid: null, bet: x.stake, pay: x.result === 'Won' ? x.back : 0 }); });
    } catch (e) {}
    for (i = 0; i < 40; i++) {
      g = BETGAMES[Math.floor(r() * BETGAMES.length)]; b = [1.52, 3.04, 5, 10, 12.04, 18.81, 25][Math.floor(r() * 7)]; m = BETMULT[Math.floor(r() * BETMULT.length)];
      at -= Math.floor(60000 + r() * 5400000);
      out.push({ id: String(25158132257 - i * 7919 - Math.floor(r() * 900)), at: at, game: g[0], cat: g[1], gid: g[2], bet: b, pay: Math.round(b * m * 100) / 100 });
    }
    out.sort(function (x, y) { return y.at - x.at; });
    return (betData.c = out);
  }
  function txs() {
    var W = W2(), base = rows().filter(function (x) { return !/bet|apuesta|win|premio/i.test(x[1]); }).concat(betData().slice(0, 8).map(function (x) { return [x.at, T('Bet', 'Apuesta'), x.game + ' · ×' + (x.pay / x.bet).toFixed(2), x.pay - x.bet]; })), out = [], i, ids = ['8F2A91C4', 'B71D04E9', '4C0AE7B3', '19F6D250', 'D3E8A1F7', '62B94C0D', 'A05F7E18', '7E41C9B2', 'F9D3062A', '31AB85E6', 'C84D17F0', '5B2E9A63'];
    var more = [[Date.now() - 36e5 * 130, 'Deposit', 'USDT (TRC20)', 200], [Date.now() - 36e5 * 170, 'Withdrawal', 'USDT (TRC20)', -45], [Date.now() - 36e5 * 190, 'Weekly cashback', 'Casino', 11.2], [Date.now() - 36e5 * 220, 'Deposit', 'USDT (TRC20)', 75]];
    base.concat(more).sort(function (x, y) { return y[0] - x[0]; }).forEach(function (r, k) {
      var type = /withdraw|retiro/i.test(r[1]) ? 'withdrawals' : /deposit|dep[oó]sito/i.test(r[1]) ? 'deposits' : /cashback|bonus/i.test(r[1]) ? 'bonuses' : 'bets';
      var status = type === 'withdrawals' ? (k === 4 ? 'Pending' : k === 9 ? 'Failed' : 'Success') : 'Success';
      out.push({ at: r[0], label: r[1], sub: r[2], amt: r[3], type: type, status: status, id: 'TX-' + ids[k % ids.length] + (k + 10).toString(16).toUpperCase() });
    });
    return out;
  }
  function transactions(body) {
    var W = W2(), data = txs(), filter = 'all', shown = 6, st = new URLSearchParams(location.search).get('txstate');
    var card1 = card('', 'Transactions'), tools = el('div', 'w2-tools'), seg = el('div', 'w2-seg'), list = el('div');
    [['all', 'All'], ['deposits', 'Deposits'], ['withdrawals', 'Withdrawals'], ['bets', 'Bets'], ['bonuses', 'Bonuses']].forEach(function (f) {
      var b = el('button', null, f[1]); b.type = 'button'; b.setAttribute('aria-pressed', String(f[0] === filter)); b.addEventListener('click', function () { filter = f[0]; shown = 6; $$('button', seg).forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); }); draw(); }); seg.appendChild(b);
    });
    add(tools, seg, W.btn('quiet sm', 'Export CSV', function () { W.toast({ type: 'success', title: 'Export started', text: 'We will email the file when it is ready.' }); }, 'down'));
    function copyId(btn, id) { try { navigator.clipboard.writeText(id).catch(function () {}); } catch (e) {} btn.classList.add('done'); btn.textContent = ''; btn.appendChild(W.ic('check', 'sm')); W.toast({ type: 'success', title: 'Transaction ID copied', ms: 2000 }); setTimeout(function () { btn.classList.remove('done'); btn.textContent = ''; btn.appendChild(W.ic('copy', 'sm')); }, 1600); }
    var bf = 'all', bp = 1, PER = 8;
    function betDetails(x) {
      var mult = x.bet ? x.pay / x.bet : 0, win = x.pay > x.bet, body = el('div', 'wb-modal-body wb-bd'), stats = el('div', 'wb-bd-stats');
      function cell(l, v, cls) { return add(el('div', 'wb-bd-cell'), el('small', null, l), el('strong', cls || '', v)); }
      add(stats, cell(T('Bet', 'Apuesta'), money(x.bet)), cell(T('Multiplier', 'Multiplicador'), '×' + mult.toFixed(2), win ? 'wb-bd-win' : ''), cell(T('Payout', 'Premio'), money(x.pay), win ? 'wb-bd-win' : ''));
      var meta = el('p', 'wb-bd-meta', '#' + x.id + ' · ' + new Date(x.at).toLocaleString('en-US', { dateStyle: 'long', timeStyle: 'short' }));
      var fair = el('details', 'wb-bd-fair'); add(fair, el('summary', null, T('Fairness', 'Equidad')), el('p', null, T('Server seed (hashed)', 'Semilla del servidor (hash)')), el('code', null, 'e3b0c44298fc1c149afbf4c8996fb924'), el('p', null, T('Client seed', 'Semilla del cliente')), el('code', null, 'whalebet-' + x.id.slice(-6)), el('p', null, 'Nonce'), el('code', null, String(x.id.slice(-3))));
      var go = a('wb-btn wb-bd-play', x.gid ? 'game.html?title=' + x.gid : x.cat === 'sports' ? 'sports.html' : 'casino.html', x.cat === 'sports' ? T('Open sportsbook', 'Abrir apuestas deportivas') : T('Play ', 'Jugar ') + x.game);
      add(body, meta, stats, go); if (x.cat === 'originals') add(body, fair);
      dialog(x.game, body, null);
    }
    function drawBets() {
      var all = betData().filter(function (x) { return bf === 'all' || x.cat === bf; }), pages = Math.max(1, Math.ceil(all.length / PER)), k;
      if (bp > pages) bp = pages;
      var sub = el('div', 'w2-seg wb-bf'); [['all', T('All', 'Todo')], ['originals', 'Originals'], ['casino', 'Casino'], ['sports', T('Sports', 'Deportes')]].forEach(function (f) {
        var b = el('button', null, f[1]); b.type = 'button'; b.setAttribute('aria-pressed', String(f[0] === bf)); b.addEventListener('click', function () { bf = f[0]; bp = 1; draw(); }); sub.appendChild(b);
      });
      list.appendChild(sub);
      var t = el('table', 'w2-tx wb-bets'), hd = el('thead'), hr = el('tr'), tb = el('tbody');
      [T('Game', 'Juego'), T('Time', 'Hora'), T('Bet', 'Apuesta'), T('Multiplier', 'Multiplicador'), T('Payout', 'Premio'), ''].forEach(function (h) { hr.appendChild(el('th', null, h)); }); hd.appendChild(hr); t.appendChild(hd);
      all.slice((bp - 1) * PER, bp * PER).forEach(function (x) {
        var mult = x.bet ? x.pay / x.bet : 0, win = x.pay > x.bet, tr = el('tr'), coin = function (v, cls) { var c = el('td', 'wb-bc ' + (cls || '')), i = el('img'); i.src = 'assets/coin-usdt.svg'; i.alt = ''; i.width = 18; i.height = 18; add(c, i, el('span', null, money(v))); return c; };
        var pill = el('td', 'wb-bm'); pill.appendChild(el('span', 'wb-pill' + (win ? ' win' : ''), '×' + mult.toFixed(2)));
        var det = el('td', 'wb-bx'), db = el('button', null, T('Details', 'Detalles')); db.type = 'button'; db.addEventListener('click', function () { betDetails(x); }); det.appendChild(db);
        add(tr, add(el('td', 'wb-bg'), el('strong', null, x.game)), el('td', 'wb-bt', new Date(x.at).toLocaleString('en-US')), coin(x.bet), pill, coin(x.pay, win ? 'win' : ''), det); tb.appendChild(tr);
      });
      t.appendChild(tb); list.appendChild(t);
      if (pages > 1) {
        var pg = el('nav', 'wb-pages'); pg.setAttribute('aria-label', T('Pages', 'Páginas'));
        for (k = 1; k <= pages; k++) (function (n) { var b = el('button', null, String(n)); b.type = 'button'; if (n === bp) b.setAttribute('aria-current', 'page'); b.addEventListener('click', function () { bp = n; draw(); }); pg.appendChild(b); })(k);
        list.appendChild(pg);
      }
    }
    function draw() {
      list.textContent = '';
      if (st === 'loading') { list.appendChild(W.skeleton('rows', 5)); return; }
      if (st === 'error') { list.appendChild(W.errorState({ title: 'We could not load your transactions', onRetry: function () { st = null; load(); } })); return; }
      if (filter === 'bets' && st !== 'empty') { drawBets(); return; }
      var rowsF = data.filter(function (r) { return filter === 'all' || r.type === filter; });
      if (st === 'empty') rowsF = [];
      if (!rowsF.length) { list.appendChild(W.empty({ icon: 'inbox', title: 'No transactions yet', text: filter === 'all' ? 'When you deposit, play or withdraw, it shows up here.' : 'Nothing in this category yet.', actions: filter === 'all' ? [W.btn('', 'Make a deposit', wallet)] : [W.btn('quiet', 'Show all', function () { $('button', seg).click(); })], bare: true })); return; }
      var t = el('table', 'w2-tx'), hd = el('thead'), hr = el('tr'), tb = el('tbody');
      ['Time', 'Type', 'Amount', 'Status', 'Transaction ID'].forEach(function (h) { hr.appendChild(el('th', null, h)); }); hd.appendChild(hr); t.appendChild(hd);
      rowsF.slice(0, shown).forEach(function (r) {
        var d = new Date(r.at), tr = el('tr'), tone = r.status === 'Success' ? 'pos' : r.status === 'Pending' ? 'warn' : 'neg';
        var idc = el('span', 'w2-id'), code = el('code', null, r.id.slice(0, 7) + '…' + r.id.slice(-4)), cb = el('button'); cb.type = 'button'; cb.setAttribute('aria-label', 'Copy transaction ID ' + r.id); cb.appendChild(W.ic('copy', 'sm')); cb.addEventListener('click', function () { copyId(cb, r.id); }); add(idc, code, cb);
        var w = el('td', 'when'); add(w, doc.createTextNode(d.toLocaleDateString('en', { month: 'short', day: 'numeric' })), el('small', null, d.toLocaleTimeString('en', { hour: '2-digit', minute: '2-digit', hour12: false })));
        var ty = el('td'); add(ty, el('strong', null, r.label), el('small', null, r.sub));
        var am = el('td', 'amt ' + (r.amt > 0 ? 'pos' : 'neg'), (r.amt > 0 ? '+' : '−') + Math.abs(r.amt).toFixed(2) + ' USDT');
        var sc = el('td', 'st'); sc.appendChild(el('span', 'w2-chip ' + tone, r.status)); var ic2 = el('td', 'sid'); ic2.appendChild(idc);
        add(tr, w, ty, am, sc, ic2); tb.appendChild(tr);
      });
      t.appendChild(tb); list.appendChild(t);
      if (rowsF.length > shown) list.appendChild(W.btn('quiet block', 'Load more', function () { shown += 6; draw(); }));
    }
    function load() { list.textContent = ''; list.appendChild(W.skeleton('rows', 5)); setTimeout(function () { if (list.isConnected) draw(); }, 450); }
    add(card1, tools, list); body.appendChild(card1); if (st === 'loading') draw(); else load();
  }
  function statistics(body) {
    var tiles = el('div', 'wb-stats'), V = window.WBVIP, m = V && V.me();
    [[T('Total wagered', 'Total apostado'), m ? '$' + m.wagered.toLocaleString('en-US') : '—'], [T('Bets placed', 'Apuestas'), '156'], [T('Favourite game', 'Juego favorito'), 'Chicken Road'], [T('Biggest win', 'Mayor premio'), '$617.79']].forEach(function (s, i) {
      var c = add(card(), el('small', null, s[0]), el('strong', null, s[1])); c.style.setProperty('--i', i); tiles.appendChild(c);
    });
    var week = [420, 880, 310, 1240, 760, 1510, 960], max = Math.max.apply(null, week), bars = el('ol', 'wb-bars');
    week.forEach(function (v, i) {
      var day = new Date(Date.now() - (6 - i) * 864e5).toLocaleDateString(root.lang || 'en', { weekday: 'short' });
      var li = el('li'); li.style.setProperty('--h', (v / max).toFixed(2)); li.style.setProperty('--i', i); li.setAttribute('aria-label', day + ' $' + v);
      add(li, el('b', null, '$' + v), el('i'), el('span', null, day)); bars.appendChild(li);
    });
    add(body, tiles, add(card('', T('Wagered this week', 'Apostado esta semana')), bars));
  }
  function sessions(body) {
    var W = W2(), cur = card('', 'Devices and sessions'), list = el('div', 'w2-list');
    var devs = [['Windows PC', 'Chrome 131', 'Tbilisi, GE · 185.12.•••.•••', 'Active now', 'device', true], ['iPhone', 'iOS · Safari', 'Tbilisi, GE · 92.241.•••.•••', '2 days ago', 'phone'], ['MacBook', 'macOS · Safari', 'Berlin, DE · 84.152.•••.•••', '6 days ago', 'device']];
    var all = W.btn('quiet sm', 'Sign out all other devices', function () {
      var rows2 = $$('.w2-sess:not(.cur)', list); if (!rows2.length) return;
      var b = el('div'); add(b, el('p', null, 'You will be signed out on ' + rows2.length + ' other device' + (rows2.length > 1 ? 's' : '') + '. This device stays signed in.'));
      var d = dialog('Sign out other devices?', b, add(el('div', 'wb-modal-actions'), button('wb-btn wb-btn-quiet', 'Cancel', function () { d.close(); }), button('wb-btn', 'Sign out', function () { rows2.forEach(function (r) { r.remove(); }); d.close(); empty(); W.toast({ type: 'success', title: 'Signed out on other devices' }); })));
    });
    function empty() { if (!$('.w2-sess:not(.cur)', list) && !$('.w2-state', list)) { all.hidden = true; list.appendChild(W.empty({ icon: 'shield', title: 'No other active sessions', text: 'You are only signed in on this device.', bare: true })); } }
    devs.forEach(function (d) {
      var r = el('div', 'w2-sess' + (d[5] ? ' cur' : ''));
      var s = add(el('strong'), doc.createTextNode(d[0]), d[5] ? el('span', 'w2-chip pos', 'This device') : null);
      add(r, add(el('span', 'ic'), W.ic(d[4])), add(el('div'), s, el('small', null, d[1] + ' · ' + d[2]), el('small', null, d[3])));
      if (!d[5]) r.appendChild(W.btn('quiet sm', 'Sign out', function () { r.remove(); empty(); W.toast({ type: 'success', title: d[0] + ' signed out' }); }));
      list.appendChild(r);
    });
    var hist = card('', 'Recent sign-ins'), hl = el('div', 'w2-list');
    [['Today, 13:12', 'Windows · Chrome', 'Tbilisi, GE', ['pos', 'Success']], ['Dec 14, 21:40', 'iPhone · Safari', 'Tbilisi, GE', ['pos', 'Success']], ['Dec 12, 03:05', 'Unknown · Firefox', 'Lagos, NG', ['neg', 'Blocked']], ['Dec 10, 18:22', 'MacBook · Safari', 'Berlin, DE', ['pos', 'Success']]].forEach(function (h) {
      hl.appendChild(add(el('div', 'w2-li'), add(el('span', 'ic ' + (h[3][0] === 'neg' ? 'neg' : '')), W.ic(h[3][0] === 'neg' ? 'shield' : 'check')), add(el('div'), el('strong', null, h[0]), el('small', null, h[1] + ' · ' + h[2])), el('span', 'w2-chip ' + h[3][0], h[3][1])));
    });
    var acts = el('div', 'wb-card-head'); add(cur, add(acts, el('p', 'w2-hint', 'Sign out any device you do not recognise.'), all), list); hist.appendChild(hl);
    var g = el('div', 'w2-acct'); add(g, cur, hist); body.appendChild(g);
  }
  function settings(body) {
    var W = W2();
    var photo = $$('.account-demo-panel button').filter(function (b) { return /photo|foto/i.test(b.textContent); })[0];
    var prefs = card('', 'Preferences'); var pw = el('div', 'w2-pref');
    add(pw, pref('notices', 'Reward notifications', 'Show a message when a bonus is ready', true), pref('hide', 'Hide my name on public lists', 'Leaderboards and live wins show you as Hidden', false)); prefs.appendChild(pw);
    var nt = card('', 'Notifications'), np = el('div', 'w2-pref');
    add(np, pref('n.money', 'Deposits and withdrawals', 'Email and in-app', true), pref('n.promo', 'Bonuses and promotions', 'Email and in-app', true), pref('n.sec', 'Security alerts', 'Always on', true, true)); nt.appendChild(np);
    var rg = card('', 'Responsible gaming'), rl = el('div', 'w2-list');
    [['Limits and breaks', 'Set deposit, loss or time limits, or take a break.', 'responsible-gaming.html#limits'], ['Self-exclusion', 'Close your account for a period you choose.', 'responsible-gaming.html#exclusion']].forEach(function (x) { var li = add(el('a', 'w2-li'), add(el('span', 'ic'), W.ic('shield')), add(el('div'), el('strong', null, x[0]), el('small', null, x[1])), W.ic('back')); li.href = x[2]; li.style.textDecoration = 'none'; li.style.color = 'inherit'; li.lastChild.style.rotate = '180deg'; rl.appendChild(li); }); rg.appendChild(rl);
    var g = el('div', 'w2-acct'); add(g, prefs, nt, rg);
    add(body, add(card('wb-who'), avatar(), add(el('div'), el('strong', null, 'ReefRunner')), photo ? button('wb-btn wb-btn-quiet', 'Change photo', function () { photo.click(); setTimeout(function () { var s = $('.header .account-link img, .header [class*=avatar] img'), w = $('.wb-tab-body .wb-avatar'); if (s && w) w.src = s.src; }, 800); }) : null), g);
  }

  /* ---------- game: the page after Play (header bar, game window, info tabs) ---------- */
  function geoBlocked(id) { var l = window.WB_GEO_BLOCKED; if (l) return l.indexOf(id) > -1; var h = 0; for (var i = 0; i < id.length; i++) h = (h * 31 + id.charCodeAt(i)) >>> 0; return h % 6 === 2; }
  function launchGame(g, demo, stage, page, fav) {
    if (geoBlocked(g.id)) return;
    var W = window.WB102, play = el('section', 'w2-play'), view = el('div', 'w2-view'), state = 'loading', timer, mode = demo ? 'demo' : 'real';
    function set(s) {
      clearTimeout(timer); state = s; view.textContent = '';
      var bg = img('assets/' + g.id + '.webp', 'bg'); bg.alt = ''; view.appendChild(bg);
      if (s === 'loading') { var box = el('div', 'box'), cv = img('assets/' + g.id + '.webp', 'cv', g.n); add(box, cv, el('strong', null, 'Starting ' + g.n), add(el('div', 'w2-prog'), el('i')), el('small', null, g.p)); view.appendChild(box); view.setAttribute('aria-busy', 'true'); timer = setTimeout(function () { set('live'); }, 2300); return; }
      view.removeAttribute('aria-busy');
      if (s === 'live') { var b2 = el('div', 'box'); add(b2, img('assets/' + g.id + '.webp', 'cv', g.n), el('span', 'w2-chip pos', mode === 'demo' ? 'Demo session' : 'Session active')); view.appendChild(b2); view.appendChild(el('span', 'slot', 'Game window: the provider game loads here')); }
      if (s === 'error') view.appendChild(W.errorState({ title: 'The game could not start', text: 'The provider did not respond. Your balance was not charged.', onRetry: function () { set('loading'); }, bare: true }));
      if (s === 'funds') view.appendChild(W.empty({ tone: 'warn', icon: 'alert', title: 'Not enough balance', text: 'Deposit to play with real money, or try the demo first.', actions: [W.btn('', 'Deposit', wallet), W.btn('quiet', 'Try demo', function () { switchMode('demo'); })], bare: true }));
    }
    function switchMode(m) { mode = m; build(); set('loading'); }
    var ctl = el('div', 'w2-ctl');
    function build() {
      var seg = el('div', 'w2-modesw'), mLo = el('span', mode === 'demo' ? 'on' : null, 'Demo'), mHi = el('span', mode === 'real' ? 'on' : null, 'Real mode'), mTg = el('button', 'w2-switch'); mTg.type = 'button'; mTg.setAttribute('role', 'switch'); mTg.setAttribute('aria-checked', String(mode === 'real')); mTg.setAttribute('aria-label', 'Real mode'); mTg.appendChild(el('i'));
      mTg.addEventListener('click', function () { var to = mode === 'real' ? 'demo' : 'real'; if (to === 'real' && !member()) { W.open('login'); return; } switchMode(to); });
      add(seg, mLo, mTg, mHi);
      var back = el('button', 'w2-icon-btn'); back.type = 'button'; back.setAttribute('aria-label', 'Back to game page'); back.appendChild(W.ic('back')); back.addEventListener('click', function () { clearTimeout(timer); var same = false; try { same = !!document.referrer && new URL(document.referrer).origin === location.origin; } catch (e) {} if (same || history.length > 1) history.back(); else location.href = 'casino.html'; });
      var star = el('button', 'w2-icon-btn'); star.type = 'button'; function paint() { var on = W.isFav(g.id); star.setAttribute('aria-pressed', String(on)); star.setAttribute('aria-label', on ? 'Remove from favorites' : 'Add to favorites'); star.style.color = on ? '#ffd86b' : ''; star.textContent = ''; var s = W.ic('star'); if (on) s.style.fill = 'currentColor'; star.appendChild(s); } paint();
      star.addEventListener('click', function () { var on = W.toggleFav(g.id); paint(); W.toast({ type: 'success', title: on ? 'Added to favorites' : 'Removed from favorites', ms: 2200 }); });
      var th = el('button', 'w2-icon-btn'); th.type = 'button'; th.setAttribute('aria-label', 'Theater mode'); th.appendChild(W.ic('theater')); th.addEventListener('click', function () { play.classList.toggle('theater'); });
      var fs = el('button', 'w2-icon-btn'); fs.type = 'button'; fs.setAttribute('aria-label', 'Full screen'); fs.appendChild(W.ic('full')); fs.addEventListener('click', function () { if (doc.fullscreenElement) doc.exitFullscreen(); else if (view.requestFullscreen) view.requestFullscreen(); });
      th.classList.add('w2-hide-phone');
      var po = el('button', 'w2-icon-btn w2-hide-phone'); po.type = 'button'; po.setAttribute('aria-label', 'Pop out'); po.title = 'Pop out';
      po.innerHTML = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 14v4a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4"/><path d="M14 4h6v6"/><path d="M20 4l-9 9"/></svg>';
      po.addEventListener('click', function () { if (window.wbPop) window.wbPop.open({ id: g.id, n: g.n, p: g.p, mode: mode }); });
      ctl.textContent = ''; add(ctl, back, seg, el('span', 'grow'), mode === 'real' ? W.btn('sm', 'Deposit', wallet) : null, star, po, fs);
    }
    build(); play.appendChild(view); play.appendChild(ctl); set('loading');
    var info = el('section', 'wb-card'), tabsB = el('div', 'w2-seg'), pane = el('div', 'w2-tabs-body'); pane.style.marginTop = '16px';
    var facts = [['Provider', g.p], ['RTP', '96.50%'], ['Volatility', 'High'], ['Max win', 'x5,000'], ['Min bet', '0.10 USDT']];
    var T3 = {
      overview: function () { var u = el('ul', 'w2-facts'); facts.forEach(function (f) { u.appendChild(add(el('li'), el('small', null, f[0]), el('strong', null, f[1]))); }); pane.appendChild(u); pane.appendChild(el('p', 'w2-hint', 'Figures come from the provider.')); },
      rounds: function () {
        if (mode === 'demo') { pane.appendChild(W.empty({ icon: 'inbox', title: 'No rounds yet', text: 'Rounds you play for real money show up here.', bare: true })); return; }
        var t = el('table', 'w2-tx'), hd = el('thead'), hr = el('tr'), tb = el('tbody'); ['Time', 'Bet', 'Multiplier', 'Win'].forEach(function (h) { hr.appendChild(el('th', null, h)); }); hd.appendChild(hr); t.appendChild(hd);
        [['13:41', '1.00', '0.00x', '0.00'], ['13:40', '1.00', '2.40x', '2.40'], ['13:38', '1.00', '0.00x', '0.00'], ['13:35', '1.00', '12.5x', '12.50']].forEach(function (r) { var tr = el('tr'); r.forEach(function (c, i) { tr.appendChild(el('td', i === 3 && r[3] !== '0.00' ? 'amt pos' : null, c + (i === 1 || i === 3 ? ' USDT' : ''))); }); tb.appendChild(tr); }); t.appendChild(tb); pane.appendChild(t);
      },
      rules: function () { pane.appendChild(el('p', 'w2-lead', 'The full rules, paytable and bet limits open inside the game from its menu. Malfunction voids all pays and plays.')); var l = el('a', 'w2-link', 'Report a problem with this game'); l.href = 'support.html'; pane.appendChild(l); }
    };
    function tabTo(k) { pane.textContent = ''; $$('button', tabsB).forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.k === k)); }); T3[k](); }
    [['overview', 'Overview'], ['rules', 'Rules']].forEach(function (x) { var b = el('button', null, x[1]); b.type = 'button'; b.dataset.k = x[0]; b.addEventListener('click', function () { tabTo(x[0]); }); tabsB.appendChild(b); });
    var head = el('button', 'w2-info-head'); head.type = 'button'; head.setAttribute('aria-expanded', 'false');
    add(head, el('h1', null, g.n), el('span', 'w2-chip', g.p), el('span', 'grow'), el('span', 'w2-topwin', 'Max win x5,000'), el('span', 'w2-caret'));
    var body = el('div', 'w2-info-body'); body.hidden = true; add(body, tabsB, pane);
    head.addEventListener('click', function () { var o = head.getAttribute('aria-expanded') !== 'true'; head.setAttribute('aria-expanded', String(o)); body.hidden = !o; });
    add(info, head, body); info.classList.add('w2-info'); play.appendChild(info); tabTo('overview');
    page.replaceChild(play, stage); play.scrollIntoView({ block: 'start' }); window.wbPlayerState = function (s) { set(s); };
  }

  /* ---------- game screen ---------- */
  function game(page, main) {
    var id = new URLSearchParams(location.search).get('title'), list = window.WB_GAMES || [], g = list.filter(function (x) { return x.id === id; })[0];
    var launch = $(':scope>.game-launch', main); if (!g || !launch) return false;
    var play = $('a.primary-action,a[href^="http"]', launch), fav = $$('button', launch)[0];
    var stage = el('section', 'wb-stage-card');
    var bg = img('assets/' + g.id + '.webp', 'wb-stage-bg');
    var actions = el('div', 'wb-stage-actions');
    var demo = new URLSearchParams(location.search).get('demo') === '1';
    if (play) {
      var go = play.getAttribute('href'), W = window.WB102;
      var demoBtn = a('wb-btn wb-btn-quiet', '#demo', 'Try demo'), playBtn = a('wb-btn wb-play', '#play', 'Play now');
      playBtn.addEventListener('click', function (e) { e.preventDefault(); if (!member()) { W.open('login'); return; } launchGame(g, false, stage, page, fav); });
      demoBtn.addEventListener('click', function (e) { e.preventDefault(); launchGame(g, true, stage, page, fav); });
      actions.appendChild(playBtn); actions.appendChild(demoBtn);
      if ((new URLSearchParams(location.search).get('play') === '1' || demo) && !geoBlocked(g.id)) setTimeout(function () { if (stage.isConnected) launchGame(g, demo, stage, page, fav); }, 0);
    }
    var frame = el('div', 'wb-stage-front');
    add(frame, img('assets/' + g.id + '.webp', 'wb-stage-cover', g.n), el('h1', null, g.n), el('p', null, g.p), demo ? el('p', 'wb-demo-note', T('Demo mode: play money, no winnings.', 'Modo demo: dinero ficticio, sin premios.')) : null, actions);
    var bar = el('div', 'wb-stage-bar');
    if (fav) {
      var f = button('w2-icon-btn wb-stage-fav', '', function () { fav.click(); setTimeout(paintF, 60); });
      function paintF() { var on = fav.getAttribute('aria-pressed') === 'true'; f.setAttribute('aria-pressed', String(on)); f.setAttribute('aria-label', on ? T('Remove from favourites', 'Quitar de favoritos') : T('Add to favourites', 'Añadir a favoritos')); f.title = f.getAttribute('aria-label'); f.textContent = ''; var s = W.ic('star'); if (on) s.style.fill = 'currentColor'; f.appendChild(s); }
      paintF(); bar.appendChild(f);
    }
    if (stage.requestFullscreen) { var fsb = button('w2-icon-btn', '', function () { if (doc.fullscreenElement) doc.exitFullscreen(); else stage.requestFullscreen(); }); fsb.setAttribute('aria-label', T('Full screen', 'Pantalla completa')); fsb.title = T('Full screen', 'Pantalla completa'); fsb.appendChild(W.ic('full')); bar.appendChild(fsb); }
    add(stage, bg, frame, bar);
    var more = list.filter(function (x) { return x.p === g.p && x.id !== g.id; });
    if (more.length < 4) more = more.concat(list.filter(function (x) { return x.c === g.c && x.p !== g.p; }));
    var row = el('ul', 'wb-more-games');
    more.slice(0, 8).forEach(function (x, i) {
      var li = el('li', 'game'); li.style.setProperty('--i', i);
      var l = a(null, 'game.html?title=' + x.id); l.setAttribute('aria-label', x.n);
      add(l, add(el('div', 'cover'), img('assets/' + x.id + '.webp')), el('span', 'game-name', x.n));
      row.appendChild(add(li, l));
    });
    add(page, stage, add(card('', T('More like this', 'Más como este')), row));
    return true;
  }

  var HELP_PAGES = ['support', 'payments', 'responsible', 'underage', 'terms', 'privacy', 'kyc', 'disputes', 'rules'];
  function render() {
    var main = $('.stage>main'), shell = $('.app-shell'); if (!main || !shell) return;
    var name = shell.getAttribute('data-page'), key = (root.lang || 'en') + ':' + member();
    var known = ['bonuses', 'free-money', 'providers', 'account', 'game'].indexOf(name) > -1 || HELP_PAGES.indexOf(name) > -1;
    if (!known) return;
    var old = $(':scope>.wb-page', main);
    if (old && old.getAttribute('data-key') === key) return;
    if (old) old.remove();
    var page = el('div', 'wb-page wb-page-' + name); page.setAttribute('data-key', key);
    var done = true;
    if (name === 'bonuses') promotions(page); else if (name === 'free-money') freeMoney(page); else if (name === 'providers') providers(page);
    else if (name === 'account') account(page); else if (name === 'game') done = game(page, main) !== false; else done = help(page, main, name);
    if (!done) return;
    main.appendChild(page); main.classList.add('wb-replaced');
  }
  addEventListener('hashchange', function () { var b = $('.wb-tabs [data-tab="' + location.hash.slice(1) + '"]'); if (b) b.click(); });
  addEventListener('wb:wallet-transfer', function () { var v = $('.wb-balance strong'); if (v && window.wbUSDT) v.textContent = money(window.wbUSDT()); });

  function tidy() {
    var shell = $('.app-shell'); if (!shell || ['casino', 'slots', 'live', 'fast', 'favourites'].indexOf(shell.getAttribute('data-page')) < 0) return;
    $$('.stage button').forEach(function (b) { if (/^(Categories|Random|Categor[ií]as|Aleatorio|Al azar)$/.test(b.textContent.trim())) b.setAttribute('data-wb-extra', ''); });
  }

  function mount() { render(); tidy(); }
  var queued = false;
  new MutationObserver(function () {
    if (queued) return; queued = true;
    requestAnimationFrame(function () { queued = false; mount(); });
  }).observe(doc.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['data-sandbox'] });
  mount();
})();
