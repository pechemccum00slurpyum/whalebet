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
  function member() { var s = $('.app-shell'); return !!s && s.getAttribute('data-sandbox') === 'true'; }
  function money(v) { return '$' + v.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }); }
  function wallet() { var w = $('.header .wallet-primary'); if (w) w.click(); else signIn(); }
  function signIn() { var l = $$('.header a').filter(function (n) { return /modal=login/.test(n.href); })[0]; if (l) location.href = l.href; }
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
      { key: 'cashback', title: T('Up to 30% cashback', 'Hasta 30% de reembolso'), line: T('Every week, on casino losses.', 'Cada semana, sobre pérdidas de casino.'),
        steps: [T('Play casino games during the week.', 'Juega en el casino durante la semana.'), T('Up to 30% of your losses comes back as cashback.', 'Recuperas hasta el 30% de tus pérdidas.')] },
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
  function offerCard(p, i) {
    var c = el('article', 'wb-promo' + (p.wide ? ' wb-promo-big' : '')); c.style.setProperty('--i', i);
    var actions = el('div', 'wb-promo-actions');
    if (p.go) actions.appendChild(a('wb-btn', p.go, p.cta));
    else add(actions, button('wb-btn', T('Deposit', 'Depositar'), wallet), button('wb-btn wb-btn-quiet', T('Details', 'Detalles'), function () { details(p); }));
    return add(c, promoArt(p.key), add(el('div', 'wb-promo-text'), el('h2', null, p.title), el('p', null, p.line), actions));
  }
  /* Bonus states. Real data: window.WB_BONUSES = { active: [{ key, title, line, progress: 0-100, endsAt: ms or ISO date }],
     cashback: { current, history: [{ period, amount, status }] }, archived: [{ title, date, status: 'expired'|'unclaimed'|'inactive' }] }
     then dispatch "wb:bonuses". Without it, the preview member sees sample entries and guests see none. */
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
      archived: [{ title: T('Daily reload', 'Recarga diaria'), date: '5 Dec', status: 'expired' }, { title: T('Weekly cashback, $4.10', 'Reembolso semanal, $4.10'), date: '30 Nov', status: 'unclaimed' }, { title: T('Reload offer', 'Oferta de recarga'), date: '12 Nov', status: 'inactive' }]
    };
  }
  function empty(text, signin) {
    var box = card('wb-empty-state'); add(box, el('p', null, text));
    if (signin) box.appendChild(button('wb-btn', T('Sign in', 'Iniciar sesión'), signIn));
    return box;
  }
  function stateTag(card, status) { var c = chip(status); c.className += ' wb-state-tag'; card.insertBefore(c, card.firstChild); return card; }
  function activeCard(x, i) {
    var c = el('article', 'wb-promo'); c.style.setProperty('--i', i); c.setAttribute('data-state', 'active');
    var bar = el('div', 'wb-meter'); bar.setAttribute('role', 'progressbar'); bar.setAttribute('aria-valuemin', '0'); bar.setAttribute('aria-valuemax', '100'); bar.setAttribute('aria-valuenow', x.progress); bar.setAttribute('aria-label', T('Wagering progress', 'Progreso de apuesta'));
    var fill = el('i'); fill.style.width = x.progress + '%'; bar.appendChild(fill);
    return add(c, promoArt(x.key), add(el('div', 'wb-promo-text'), el('h2', null, x.title), el('p', null, x.line), bar,
      add(el('p', 'wb-meter-ends'), el('span', null, x.progress + '% ' + T('wagered', 'apostado')), (function () { var s = el('span', 'wb-left'); countdown(s, x); return s; })())));
  }
  function promotions(page) {
    var data = bonusData(), active = (data && data.active) || [], archived = (data && data.archived) || [];
    var taken = active.map(function (b) { return b.key; });
    var offers = promos().filter(function (p) { return taken.indexOf(p.key) < 0; });
    var total = active.length + offers.length + archived.length;
    var defs = [['all', T('All', 'Todos'), total], ['available', T('Available', 'Disponibles'), offers.length], ['active', T('Active', 'Activos'), active.length], ['cashback', T('Cashback', 'Reembolso'), null], ['archived', T('Archived', 'Archivados'), archived.length]];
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
        offers.forEach(function (p) { all.appendChild(stateTag(offerCard(p, n++), 'available')); });
        body.appendChild(all);
        if (!data) body.appendChild(empty(T('Sign in to see your active and past bonuses.', 'Inicia sesión para ver tus bonos activos y pasados.'), true));
        else if (archived.length) {
          var past = el('ul', 'wb-rows');
          archived.forEach(function (x) { past.appendChild(add(el('li'), add(el('span'), el('strong', null, x.title), el('small', null, x.date)), chip(x.status))); });
          body.appendChild(add(card('', T('Past bonuses', 'Bonos pasados')), past));
        }
      } else if (id === 'available') {
        var grid = el('div', 'wb-promos'); offers.forEach(function (p, i) { grid.appendChild(offerCard(p, i)); }); body.appendChild(grid);
      } else if (!data) body.appendChild(empty(T('Sign in to see your bonuses.', 'Inicia sesión para ver tus bonos.'), true));
      else if (id === 'active') {
        if (!active.length) { body.appendChild(empty(T('No active bonuses.', 'No hay bonos activos.'))); return; }
        var list = el('div', 'wb-promos');
        active.forEach(function (x, i) { list.appendChild(activeCard(x, i)); });
        body.appendChild(list);
      } else if (id === 'cashback') {
        var cb = data.cashback || { current: 0, history: [] };
        var sum = card('wb-cashback'); add(sum, add(el('div'), el('small', null, T('This week so far', 'Esta semana hasta ahora')), el('strong', null, money(cb.current)), el('p', null, T('Up to 30% of casino losses, every week.', 'Hasta el 30% de las pérdidas de casino, cada semana.'))),
          button('wb-btn wb-btn-quiet', T('Details', 'Detalles'), function () { details(promos()[2]); }));
        var rows = el('ul', 'wb-rows');
        (cb.history || []).forEach(function (h) { rows.appendChild(add(el('li'), add(el('span'), el('strong', null, h.period), el('small', null, T('Weekly cashback', 'Reembolso semanal'))), el('b', null, money(h.amount)), chip(h.status))); });
        add(body, sum, add(card('', T('History', 'Historial')), rows));
      } else {
        if (!archived.length) { body.appendChild(empty(T('Nothing archived yet.', 'Nada archivado todavía.'))); return; }
        var old = el('ul', 'wb-rows');
        archived.forEach(function (x) { old.appendChild(add(el('li'), add(el('span'), el('strong', null, x.title), el('small', null, x.date)), chip(x.status))); });
        body.appendChild(add(card(''), old));
      }
    }
    add(page, head(T('Promotions', 'Promociones')), tabs, body, terms());
    show(want);
  }
  function chip(status) {
    var words = { available: T('Available', 'Disponible'), active: T('Active', 'Activo'), paid: T('Paid', 'Pagado'), expired: T('Expired', 'Caducado'), unclaimed: T('Unclaimed', 'Sin reclamar'), inactive: T('Inactive', 'Inactivo') };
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
  function account(page) {
    if (!member()) {
      add(page, head(T('My account', 'Mi cuenta')), add(card('wb-empty-card'), el('p', null, T('Sign in to see your account.', 'Inicia sesión para ver tu cuenta.')), button('wb-btn', T('Sign in', 'Iniciar sesión'), signIn)));
      return;
    }
    var hash = location.hash.slice(1); if (hash === 'statistics' || hash === 'transactions') tab = hash; if (hash === 'sessions') tab = 'settings';
    var tabs = el('div', 'wb-tabs'); tabs.setAttribute('role', 'tablist');
    var body = el('div', 'wb-tab-body'); body.setAttribute('role', 'tabpanel');
    var defs = [['overview', T('Overview', 'Resumen')], ['transactions', T('Transactions', 'Transacciones')], ['statistics', T('Statistics', 'Estadísticas')], ['settings', T('Settings', 'Ajustes')]];
    function show(id) {
      tab = id; $$('button', tabs).forEach(function (b) { b.setAttribute('aria-selected', String(b.dataset.tab === id)); });
      body.textContent = ''; body.classList.remove('wb-enter'); void body.offsetWidth; body.classList.add('wb-enter');
      ({ overview: overview, transactions: transactions, statistics: statistics, settings: settings })[id](body);
    }
    defs.forEach(function (d) { var b = button(null, d[1], function () { show(d[0]); }); b.dataset.tab = d[0]; b.setAttribute('role', 'tab'); tabs.appendChild(b); });
    add(page, head(T('My account', 'Mi cuenta')), tabs, body); show(tab);
  }
  function avatar() { var i = $('.header .account-link img, .header [class*=avatar] img'); return img(i ? i.getAttribute('src') : 'assets/player-01.webp', 'wb-avatar'); }
  function overview(body) {
    var bal = window.wbUSDT ? window.wbUSDT() : null, V = window.WBVIP, m = V && V.me();
    var who = add(card('wb-who'), avatar(), add(el('div'), el('strong', null, 'ReefRunner'), el('small', null, m ? V.name(m.level) : '')));
    var balance = add(card('wb-balance'), add(el('div'), el('small', null, T('Balance', 'Saldo')), el('strong', null, bal == null ? '—' : money(bal))), button('wb-btn', T('Deposit', 'Depositar'), wallet));
    var vip = card('wb-vip-mini', T('VIP progress', 'Progreso VIP'), a('wb-more', 'vip-club.html', T('All ranks', 'Todos los rangos')));
    vip.appendChild(el('div', 'profile-vip'));
    var recent = card('', T('Recent activity', 'Actividad reciente'), button('wb-more', T('See all', 'Ver todo'), function () { var b = $('.wb-tabs [data-tab=transactions]'); if (b) b.click(); }));
    recent.appendChild(table(rows().slice(0, 4)));
    add(body, add(el('div', 'wb-two'), who, balance), vip, recent);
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
  function transactions(body) { body.appendChild(add(card('', T('Transactions', 'Transacciones')), table(rows()))); }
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
  function settings(body) {
    var prefs = card('', T('Preferences', 'Preferencias'));
    [['notices', T('Reward notifications', 'Avisos de premios'), true], ['hide', T('Hide my name on public lists', 'Ocultar mi nombre en listas públicas'), false]].forEach(function (p) {
      var key = 'wb.pref.' + p[0], on = p[2]; try { var v = localStorage.getItem(key); if (v != null) on = v === '1'; } catch (e) {}
      var box = el('input'); box.type = 'checkbox'; box.checked = on; box.setAttribute('role', 'switch');
      box.addEventListener('change', function () { try { localStorage.setItem(key, box.checked ? '1' : '0'); } catch (e) {} });
      prefs.appendChild(add(el('label', 'wb-switch'), el('span', null, p[1]), box));
    });
    var photo = $$('.account-demo-panel button').filter(function (b) { return /photo|foto/i.test(b.textContent); })[0];
    var devices = card('', T('Devices', 'Dispositivos'));
    [[T('This device', 'Este dispositivo'), T('Active now', 'Activo ahora')], [T('Mobile browser', 'Navegador móvil'), T('2 days ago', 'Hace 2 días')]].forEach(function (d, i) {
      var row = add(el('div', 'wb-device'), add(el('span'), el('strong', null, d[0]), el('small', null, d[1])));
      if (i) row.appendChild(button('wb-btn wb-btn-quiet', T('Sign out', 'Cerrar sesión'), function () { row.remove(); }));
      devices.appendChild(row);
    });
    add(body, add(card('wb-who'), avatar(), add(el('div'), el('strong', null, 'ReefRunner')), photo ? button('wb-btn wb-btn-quiet', T('Change photo', 'Cambiar foto'), function () { photo.click(); setTimeout(function () { var s = $('.header .account-link img, .header [class*=avatar] img'), w = $('.wb-tab-body .wb-avatar'); if (s && w) w.src = s.src; }, 800); }) : null), prefs, devices);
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
      var go = play.getAttribute('href'); if (demo) go += (go.indexOf('?') > -1 ? '&' : '?') + 'demo=1';
      actions.appendChild(a('wb-btn wb-play', go, demo ? T('Play demo', 'Jugar demo') : T('Play now', 'Jugar')));
      var swap = new URL(location.href); if (demo) swap.searchParams.delete('demo'); else swap.searchParams.set('demo', '1');
      actions.appendChild(a('wb-btn wb-btn-quiet', swap.pathname.split('/').pop() + swap.search, demo ? T('Play for real', 'Jugar con dinero real') : T('Try demo', 'Probar demo')));
    }
    var frame = el('div', 'wb-stage-front');
    add(frame, img('assets/' + g.id + '.webp', 'wb-stage-cover', g.n), el('h1', null, g.n), el('p', null, g.p), demo ? el('p', 'wb-demo-note', T('Demo mode: play money, no winnings.', 'Modo demo: dinero ficticio, sin premios.')) : null, actions);
    var bar = el('div', 'wb-stage-bar');
    if (fav) {
      var f = button('wb-btn wb-btn-quiet', fav.textContent.trim(), function () { fav.click(); setTimeout(function () { f.textContent = fav.textContent.trim(); f.setAttribute('aria-pressed', fav.getAttribute('aria-pressed') || 'false'); }, 60); });
      bar.appendChild(f);
    }
    if (stage.requestFullscreen) bar.appendChild(button('wb-btn wb-btn-quiet', T('Full screen', 'Pantalla completa'), function () { if (doc.fullscreenElement) doc.exitFullscreen(); else stage.requestFullscreen(); }));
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
  addEventListener('hashchange', function () { var b = $('.wb-tabs [data-tab="' + ({ sessions: 'settings' }[location.hash.slice(1)] || location.hash.slice(1)) + '"]'); if (b) b.click(); });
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
