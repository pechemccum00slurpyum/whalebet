/* v87 interface additions: menu glide and tooltips, rewards panel, profile and wallet extras,
   phone promo dots and player counts. Works alongside the app without changing its code. */
(function () {
  var doc = document, root = doc.documentElement;
  var fine = window.matchMedia('(hover:hover) and (pointer:fine)');
  var $ = function (s, c) { return (c || doc).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || doc).querySelectorAll(s)); };
  var ES = {
    'Rewards': 'Recompensas', 'Close rewards': 'Cerrar recompensas', '': 'Datos de muestra',
    'Silver tier': 'Nivel Plata', 'Next tier: Gold': 'Siguiente nivel: Oro', 'Weekly Leaderboard': 'Clasificación semanal',
    'Free Money': 'Dinero gratis', 'Promotions': 'Promociones', 'VIP Club': 'Club VIP', 'Rank': 'Rango',
    'See standings': 'Ver posiciones', 'See how it works': 'Cómo funciona', 'Current offers': 'Ofertas actuales',
    'Tiers and benefits': 'Niveles y ventajas', 'Your progress': 'Tu progreso', 'Limits & breaks': 'Límites y pausas',
    'Set boundaries for your play': 'Pon límites a tu juego', 'Transactions': 'Transacciones',
    'Balance': 'Saldo', 'All': 'Todo', 'Crypto': 'Cripto', 'Exchanges': 'Exchanges', 'Bank': 'Banco',
    'playing': 'jugando', '': 'Cifras de muestra', 'Players now': 'Cifra de muestra',
    'Your rewards': 'Tus recompensas', 'Terms': 'Condiciones', 'Got it': 'Entendido', 'Close': 'Cerrar', 'Profile': 'Perfil', 'My account': 'Mi cuenta', 'Help & support': 'Ayuda y soporte', 'Log out': 'Cerrar sesión', 'Close profile': 'Cerrar perfil', 'Promotions': 'Promociones', 'Weekly Leaderboard': 'Clasificación semanal', 'VIP Club': 'Club VIP', 'Limits & breaks': 'Límites y pausas', 'Explore': 'Explorar', 'Weekly cashback': 'Reembolso semanal', 'Daily reload': 'Recarga diaria', 'Level reward': 'Recompensa de nivel', 'Weekly bonus': 'Bono semanal', 'Monthly bonus': 'Bono mensual', 'Claim': 'Reclamar', 'Claimed': 'Reclamado', 'Next claim in': 'Próxima recompensa en', 'Show offer': 'Ver oferta', 'Chat': 'Chat', 'Support': 'Soporte'
  };
  function t(s) { return (root.lang || '').indexOf('es') === 0 && ES[s] ? ES[s] : s; }
  function sandbox() { var a = $('.app-shell'); return !!a && a.getAttribute('data-sandbox') === 'true'; }
  function href(file) {
    var v = new URLSearchParams(location.search).get('sandbox');
    if (v !== '0' && v !== '1') return file;
    var p = file.split('#');
    return p[0] + '?sandbox=' + v + (p[1] ? '#' + p[1] : '');
  }
  function el(tag, cls, text) {
    var e = doc.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }
  var PATHS = {
    gift: 'M4 11h16v9H4zM3 7h18v4H3zM12 7v13M12 7c-5 0-5-5-2-4 1.500.500 2 4 2 4zm0 0c5 0 5-5 2-4-1.500.500-2 4-2 4z',
    cup: 'M8 4h8v5a4 4 0 0 1-8 0zM8 6H4c0 3 2 4 4 4M16 6h4c0 3-2 4-4 4M12 13v4M8 20h8M10 17h4',
    coin: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 7v10M15 9c-1-1.500-6-1.500-6 1s6 1.500 6 4-5 2.500-6 1',
    tag: 'M4 4h8l8 8-8 8-8-8zM8.500 8.500h.01',
    crown: 'M4 18h16M4 15 3 6l5 4 4-6 4 6 5-4-1 9z',
    steps: 'M4 20v-5h5v5M9 20V9h6v11M15 20v-8h5v8M3 20h18',
    shield: 'M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6zM9 12l2 2 4-4',
    list: 'M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01',
    next: 'm9 18 6-6-6-6',
    chat: 'M21 12a8 8 0 0 1-8 8H4l2-3a8 8 0 1 1 15-5z',
    help: 'M4 15v-3a8 8 0 0 1 16 0v3M4 14h3v6H5a1 1 0 0 1-1-1zM20 14h-3v6h2a1 1 0 0 0 1-1z',
    reload: 'M20 11a8 8 0 1 0-2 6M20 4v7h-7',
    percent: 'M19 5 5 19M7.500 9a1.500 1.500 0 1 0 0-.01M16.500 19a1.500 1.500 0 1 0 0-.01',
    level: 'm6 13 6-6 6 6M6 19l6-6 6 6',
    calendar: 'M4 6h16v14H4zM4 10h16M8 3v4M16 3v4',
    user: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4.500 20c0-3.800 3.400-6 7.500-6s7.500 2.200 7.500 6',
    logout: 'M10 4H5v16h5M15 8l4 4-4 4M19 12H9',
    info: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 11v5.500M12 7.800h.01',
    lock: 'M6 11h12v9H6zM8 11V8a4 4 0 0 1 8 0v3',
    clock: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 7.500V12l3 2'
  };
  function icon(name) {
    var ns = 'http://www.w3.org/2000/svg', s = doc.createElementNS(ns, 'svg'), p = doc.createElementNS(ns, 'path');
    var attrs = { viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', 'stroke-width': '1.8', 'stroke-linecap': 'round', 'stroke-linejoin': 'round', 'aria-hidden': 'true', 'class': 'wb-ico' };
    for (var k in attrs) s.setAttribute(k, attrs[k]);
    p.setAttribute('d', PATHS[name]);
    s.appendChild(p);
    return s;
  }

  /* ---------- side menu: one highlight that glides to the item under the pointer ---------- */
  var ITEMS = '.rail-group>a,.rail-group>button,.wb-mode-items>a,.rail-group>summary';
  function glideTo(item) {
    var nav = item.closest('nav.side-links'); if (!nav) return;
    var glide = $(':scope>.wb-glide', nav);
    if (!glide) { glide = el('span', 'wb-glide'); glide.setAttribute('aria-hidden', 'true'); nav.appendChild(glide); }
    var n = nav.getBoundingClientRect(), r = item.getBoundingClientRect();
    var fresh = !nav.classList.contains('wb-gliding');
    if (fresh) glide.style.transition = 'none';
    glide.style.width = r.width + 'px';
    glide.style.height = r.height + 'px';
    glide.style.translate = (r.left - n.left + nav.scrollLeft) + 'px ' + (r.top - n.top + nav.scrollTop) + 'px';
    if (fresh) { void glide.offsetWidth; glide.style.transition = ''; }
    nav.classList.add('wb-gliding');
  }

  /* ---------- tooltips for the collapsed menu ---------- */
  var tip, tipFor;
  function hideTip() {
    if (tip) tip.classList.remove('is-on');
    if (tipFor && tipFor.dataset.wbTitle) { tipFor.setAttribute('title', tipFor.dataset.wbTitle); delete tipFor.dataset.wbTitle; }
    tipFor = null;
  }
  function showTip(item) {
    var shell = item.closest('.app-shell');
    if (!shell || shell.getAttribute('data-rail-open') !== 'false' || !item.closest('#sidebar-nav')) return;
    var text = item.getAttribute('aria-label') || item.getAttribute('title') || (item.querySelector('[data-mode]') && item.title);
    if (!text) return;
    if (!tip) { tip = el('div', 'wb-tip'); tip.setAttribute('aria-hidden', 'true'); doc.body.appendChild(tip); }
    tipFor = item;
    if (item.title) { item.dataset.wbTitle = item.title; item.removeAttribute('title'); }
    var r = item.getBoundingClientRect();
    tip.textContent = text;
    var rail = item.closest('aside.sidebar'); tip.style.left = ((rail ? rail.getBoundingClientRect().right : r.right) + 8) + 'px';
    tip.style.top = (r.top + r.height / 2) + 'px';
    tip.classList.add('is-on');
  }

  function enter(e) {
    var target = e.target.closest ? e.target : null; if (!target) return;
    var item = target.closest(ITEMS);
    if (item && item.closest('nav.side-links') && (e.type === 'focusin' ? item.matches(':focus-visible') : fine.matches)) glideTo(item);
    var railItem = target.closest('#sidebar-nav a,#sidebar-nav button,#sidebar-nav summary');
    if (e.type === 'focusin' && railItem && !railItem.matches(':focus-visible')) return;
    if (railItem !== tipFor) { hideTip(); if (railItem) showTip(railItem); }
  }
  doc.addEventListener('pointerover', enter);
  doc.addEventListener('focusin', enter);
  doc.addEventListener('pointerout', function (e) {
    var nav = e.target.closest && e.target.closest('nav.side-links');
    if (nav && !nav.contains(e.relatedTarget)) nav.classList.remove('wb-gliding');
    if (tipFor && !tipFor.contains(e.relatedTarget)) hideTip();
  });
  doc.addEventListener('focusout', function (e) {
    var nav = e.target.closest && e.target.closest('nav.side-links');
    if (nav && !nav.contains(e.relatedTarget) && !nav.matches(':hover')) { nav.classList.remove('wb-gliding'); hideTip(); }
  });
  doc.addEventListener('click', hideTip, true);
  doc.addEventListener('scroll', function (e) {
    if (tipFor && (e.target === doc || e.target.contains(tipFor))) hideTip();
  }, true);

  /* ---------- shared member card (preview data, sandbox only) ---------- */
  function memberCard() {
    var card = el('a', 'wb-member'); card.href = href('account.html');
    var avatar = el('img'); avatar.alt = ''; avatar.width = avatar.height = 40;
    var live = $('header .account-link img'); avatar.src = live ? live.getAttribute('src') : 'assets/preview-avatar.webp';
    var body = el('span', 'wb-member-body');
    var top = el('span', 'wb-member-top');
    top.appendChild(el('strong', null, 'ReefRunner'));
    top.appendChild(el('em', null, t('')));
    var bar = el('span', 'wb-bar'); var fill = el('i'); fill.style.width = (920 / 1500 * 100) + '%'; bar.appendChild(fill);
    var meta = el('span', 'wb-member-meta');
    meta.appendChild(el('span', null, t('Silver tier') + ' · 920 / 1,500'));
    meta.appendChild(el('span', null, t('Next tier: Gold')));
    body.appendChild(top); body.appendChild(bar); body.appendChild(meta);
    card.appendChild(avatar); card.appendChild(body);
    return card;
  }

  /* ---------- recurring rewards: claimed here; one-off offers stay on the Promotions page ----------
     Each reward repeats by period (day, week, month; UTC). It is ready (button shows Claim and the amount), waiting (a live
     countdown to the next claim; no amount before it can be claimed) or locked (needs a level).
     Real data: window.WB_REWARDS = [{ id, title, icon, state: 'ready' | 'wait' | 'locked', amount, endsAt (ms), label }] then dispatch "wb:rewards".
     Claiming fires "wb:rewardclaim" with { id }; the sample set below also remembers claims for the session. */
  var RWKEY = 'wb.rewards.v2', DAY = 864e5;
  function rwClaimed() { try { return JSON.parse(sessionStorage.getItem(RWKEY)) || {}; } catch (e) { return {}; } }
  function pStart(period, n) {
    var y = n.getUTCFullYear(), m = n.getUTCMonth(), d = n.getUTCDate();
    return period === 'month' ? Date.UTC(y, m, 1) : period === 'week' ? Date.UTC(y, m, d - (n.getUTCDay() + 6) % 7) : Date.UTC(y, m, d);
  }
  function pEnd(period, n) { var s = pStart(period, n); return period === 'month' ? Date.UTC(n.getUTCFullYear(), n.getUTCMonth() + 1, 1) : s + (period === 'week' ? 7 : 1) * DAY; }
  var RW = [
    { id: 'cashback', title: 'Weekly cashback', icon: 'percent', period: 'week', amount: '$6.20' },
    { id: 'daily', title: 'Daily reload', icon: 'reload', period: 'day', amount: '$1.00' },
    { id: 'level', title: 'Level reward', icon: 'level', locked: 'Viperfish III' },
    { id: 'weekly', title: 'Weekly bonus', icon: 'calendar', period: 'week', amount: '$5.00', claimed: 1 },
    { id: 'monthly', title: 'Monthly bonus', icon: 'gift', period: 'month', amount: '$25.00', hold: 1 }
  ];
  function rwData() {
    if (window.WB_REWARDS) return window.WB_REWARDS;
    var now = new Date(), got = rwClaimed();
    return RW.map(function (r) {
      if (r.locked) return { id: r.id, title: r.title, icon: r.icon, state: 'locked', label: r.locked };
      var start = pStart(r.period, now), done = got[r.id] === start || (r.claimed && got[r.id] == null);
      var o = { id: r.id, title: r.title, icon: r.icon, amount: r.amount, start: start };
      if (done || r.hold) { o.state = 'wait'; o.endsAt = pEnd(r.period, now); } else o.state = 'ready';
      return o;
    });
  }
  function fmtLeft(ms) {
    var s = Math.floor(Math.max(0, ms) / 1000), d = Math.floor(s / 86400), h = Math.floor(s % 86400 / 3600), m = Math.floor(s % 3600 / 60), x = s % 60;
    function z(n) { return (n < 10 ? '0' : '') + n; }
    return (d ? d + 'd ' : '') + z(h) + ':' + z(m) + ':' + z(x);
  }
  var TERMS = {
    cashback: ['Paid once a week on your net casino losses from the previous week (Monday to Sunday, UTC).', 'The rate depends on your VIP rank.', 'It can be claimed from the moment it is ready until the end of the week; unclaimed cashback expires.', 'Sports bets are not included.', 'WhaleBet may withhold a reward in case of abuse or breach of the Terms and Conditions.'],
    daily: ['Available once per day (UTC) to players who have made a deposit in the last 7 days.', 'The amount depends on your VIP rank.', 'It is not carried over to the next day if it is not claimed.', 'WhaleBet may withhold a reward in case of abuse or breach of the Terms and Conditions.'],
    level: ['Paid once, when you reach the rank shown on the tile.', 'The amount depends on the rank.', 'Rewards for lower ranks that were skipped are paid together.', 'WhaleBet may withhold a reward in case of abuse or breach of the Terms and Conditions.'],
    weekly: ['Available once per week (Monday, UTC) to players who wagered in the previous week.', 'The amount depends on your VIP rank and weekly wagering.', 'It must be claimed within the week; unclaimed bonuses expire.', 'WhaleBet may withhold a reward in case of abuse or breach of the Terms and Conditions.'],
    monthly: ['Available once per month (the 1st, UTC) to players who wagered in the previous month.', 'The amount depends on your VIP rank and monthly wagering.', 'It must be claimed within the month; unclaimed bonuses expire.', 'WhaleBet may withhold a reward in case of abuse or breach of the Terms and Conditions.']
  };
  function openTerms(r, from) {
    var old = $('#wb-terms'); if (old) old.remove();
    var d = el('dialog', 'wb-terms'); d.id = 'wb-terms'; d.setAttribute('aria-labelledby', 'wb-terms-title');
    var head = el('div', 'wb-terms-head'), h = el('h2', null, t(r.title)); h.id = 'wb-terms-title';
    var x = el('button', 'wb-rewards-close', '×'); x.type = 'button'; x.setAttribute('aria-label', t('Close')); x.addEventListener('click', function () { d.close(); });
    head.appendChild(h); head.appendChild(x); d.appendChild(head);
    d.appendChild(el('h3', 'wb-terms-sub', t('Terms')));
    var ul = el('ul', 'wb-terms-list'); (r.terms || TERMS[r.id] || []).forEach(function (line) { ul.appendChild(el('li', null, line)); }); d.appendChild(ul);
    var ok = el('button', 'wb-terms-ok', t('Got it')); ok.type = 'button'; ok.addEventListener('click', function () { d.close(); }); d.appendChild(ok);
    d.addEventListener('click', function (e) { if (e.target === d) d.close(); });
    d.addEventListener('close', function () { d.remove(); if (from && from.isConnected) from.focus(); });
    doc.body.appendChild(d); d.showModal();
  }
  function rewardsBlock() {
    var box = el('section', 'wb-rw-block'), grid = el('div', 'wb-rw-grid');
    box.appendChild(el('h3', 'wb-rw-h', t('Your rewards')));
    rwData().forEach(function (r, i) {
      var st = r.state === 'claimed' ? 'wait' : r.state;
      var tile = el('div', 'wb-rw'); tile.setAttribute('data-state', st); tile.style.setProperty('--i', i);
      var inf = el('button', 'wb-rw-info'); inf.type = 'button'; inf.setAttribute('aria-label', t('Terms') + ': ' + t(r.title)); inf.title = t('Terms'); inf.appendChild(icon('info')); inf.addEventListener('click', function () { openTerms(r, inf); }); tile.appendChild(inf);
      var ic = el('span', 'wb-rw-ic'); ic.appendChild(icon(r.icon)); tile.appendChild(ic);
      tile.appendChild(el('strong', null, t(r.title)));
      var b = el('button', 'wb-rw-btn'); b.type = 'button';
      if (st === 'ready') {
        b.textContent = t('Claim') + (r.amount ? ' ' + r.amount : '');
        b.addEventListener('click', function () {
          dispatchEvent(new CustomEvent('wb:rewardclaim', { detail: { id: r.id } }));
          if (!window.WB_REWARDS) { var c = rwClaimed(); c[r.id] = r.start; try { sessionStorage.setItem(RWKEY, JSON.stringify(c)); } catch (e) {} box.replaceWith(rewardsBlock()); }
        });
      } else if (st === 'wait') {
        b.disabled = true; b.setAttribute('role', 'timer'); b.title = t('Next claim in'); b.setAttribute('data-end', String(r.endsAt));
        b.appendChild(icon('clock')); b.appendChild(el('span', 'wb-rw-t', fmtLeft(r.endsAt - Date.now())));
      } else { b.disabled = true; b.appendChild(icon('lock')); b.appendChild(doc.createTextNode(r.label || '')); }
      tile.appendChild(b); grid.appendChild(tile);
    });
    box.appendChild(grid);
    if (box.querySelector('[data-end]')) {
      var tick = setInterval(function () {
        if (!box.isConnected) { clearInterval(tick); return; }
        var now = Date.now(), flip = false;
        $$('[data-end]', box).forEach(function (n) { var left = +n.getAttribute('data-end') - now; if (left <= 0) flip = true; else n.querySelector('.wb-rw-t').textContent = fmtLeft(left); });
        if (flip) { clearInterval(tick); box.replaceWith(rewardsBlock()); }
      }, 1000);
    }
    return box;
  }

  /* ---------- navigation icons: a nautical set drawn for the topics (lighthouse, spyglass, diamond, lifebuoy ...) ----------
     The menus and category chips are built by the app with a stock icon set; this swaps each stock icon for ours by its label or name. */
  var NI = {
    home: 'M7.500 21h9M9.500 21 10.500 9.500h3L14.500 21M10 13h4M9.800 17h4.400M9 9.500h6M10.500 9.500V6h3v3.500M12 6V3.500M4 8l3.500 1M20 8l-3.500 1',
    search: 'M10.500 4a6.500 6.500 0 1 0 0 13 6.500 6.500 0 0 0 0-13zM15.500 15.500 20 20M7.500 10.500c1-1 2-1 3 0s2 1 3 0',
    star: 'M12 3.500l2.600 5.300 5.800.8-4.200 4.100 1 5.800L12 16.800l-5.200 2.700 1-5.800-4.200-4.100 5.800-.8z',
    podium: 'M3 21h18M5 21v-7h4v7M10 21V11h4v10M15 21v-5h4v5M12 3.500l.8 1.700 1.800.2-1.300 1.200.4 1.800L12 7.600l-1.700.8.4-1.800L9.400 5.400l1.800-.2z',
    diamond: 'M6.500 4h11l3.500 5-9 11L3 9zM3 9h18M9.500 4 8 9l4 11 4-11-1.500-5',
    coupon: 'M4 8a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v2a2 2 0 0 0 0 4v2a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-2a2 2 0 0 0 0-4zM9 15l6-6M9.500 9.500h.01M14.500 14.500h.01',
    bag: 'M9 4h6l-1.500 3h-3zM8 21h8a3 3 0 0 0 3-3c0-4-3-7-7-9-4 2-7 5-7 9a3 3 0 0 0 3 3zM13.500 13c-.6-.8-3.500-.8-3.500.8s3.500.9 3.500 2.400-2.900 1.600-3.500.6M12 11.500v1.200M12 16.500v1.200',
    recent: 'M4 12a8 8 0 1 0 2.600-5.900M4 4.500V8.500h4M12 8v4.200l2.800 1.800',
    pad: 'M7 8h10a4 4 0 0 1 4 4v1a3 3 0 0 1-5.500 1.600L14.500 13h-5l-1 1.600A3 3 0 0 1 3 13v-1a4 4 0 0 1 4-4zM8 10.500v3M6.500 12h3M15.500 11h.01M17.500 13h.01',
    slots: 'M4.500 5h13v14h-13zM9 5v14M13.500 5v14M20 8h1.500v4H20zM17.500 10H20M7 12h.01M11.500 12h.01M16 12h.01',
    live: 'M12 13.500a1.500 1.500 0 1 0 0-3 1.500 1.500 0 0 0 0 3zM8.500 8a5 5 0 0 0 0 8M15.500 8a5 5 0 0 1 0 8M5.500 5a9 9 0 0 0 0 14M18.500 5a9 9 0 0 1 0 14',
    rocket: 'M12 3c3 2 5 5 5 9l-2 3.500H9L7 12c0-4 2-7 5-9zM12 10h.01M9 15.500 7 20l3.500-1.500M15 15.500 17 20l-3.500-1.500',
    chip: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM12 3v5M12 16v5M3 12h5M16 12h5',
    wheel: 'M12 5a7.500 7.500 0 1 0 0 15 7.500 7.500 0 0 0 0-15zM12 12.500V5M12 12.500l5.300 5.300M12 12.500l-5.300 5.300M12 12.500h7.500M12 12.500H4.500M10.500 2.500h3l-1.500 3z',
    layers: 'M12 3 3 8l9 5 9-5zM3 12.500l9 5 9-5M3 17l9 5 9-5',
    ball: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 8.200l3.600 2.600-1.400 4.200H9.800l-1.400-4.200zM12 3v5.200M3.500 10l4.900.8M20.500 10l-4.900.8M6.500 19l3.300-4M17.500 19l-3.300-4',
    cup: 'M8 4h8v5a4 4 0 0 1-8 0zM8 6H4.500A3 3 0 0 0 8 10M16 6h3.500A3 3 0 0 1 16 10M12 13v4M8.500 20h7M10 17h4',
    pulse: 'M3 12h4l2.500-6 4 12 2.500-6H21',
    monitor: 'M4 5h16v11H4zM8.500 20h7M12 16v4M8 10.500h3M9.500 9v3M15.500 10h.01M17 12h.01',
    calendar: 'M4 6h16v14H4zM4 10h16M8 3v4M16 3v4M12 13.500l1.400 1-.5 1.700h-1.800l-.5-1.700z',
    flag: 'M5 21V4M5 4.500h11l-2 3.500 2 3.500H5',
    network: 'M12 3.500a2.500 2.500 0 1 0 0 5 2.500 2.500 0 0 0 0-5zM6 15.500a2.500 2.500 0 1 0 0 5 2.500 2.500 0 0 0 0-5zM18 15.500a2.500 2.500 0 1 0 0 5 2.500 2.500 0 0 0 0-5zM12 8.500v3M12 11.500l-4.500 4.200M12 11.500l4.500 4.200',
    buoy: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 8.500a3.500 3.500 0 1 0 0 7 3.500 3.500 0 0 0 0-7zM5.600 5.600l3.900 3.900M18.400 5.600l-3.900 3.900M5.600 18.400l3.900-3.900M18.400 18.400l-3.900-3.900',
    safe: 'M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6zM9.500 8.500h5M9.500 16h5M10 8.500c0 2.500 4 2.500 4 7.500M14 8.500c0 2.500-4 2.500-4 7.500',
    die: 'M5.500 4h13A1.500 1.500 0 0 1 20 5.500v13a1.500 1.500 0 0 1-1.500 1.500h-13A1.500 1.500 0 0 1 4 18.500v-13A1.500 1.500 0 0 1 5.500 4zM8.500 8.500h.01M15.500 8.500h.01M12 12h.01M8.500 15.500h.01M15.500 15.500h.01',
    flame: 'M12 3c1 3.500 5 5.500 5 10a5 5 0 0 1-10 0c0-2 1-3.500 2-4.500 0 2 1 3 2 3 0-3 0-6 1-8.500z',
    spade: 'M12 3c-3 4.500-7 5.500-7 9.500a3.500 3.500 0 0 0 6.200 2.200L10 20h4l-1.200-5.300A3.500 3.500 0 0 0 19 12.500C19 8.500 15 7.500 12 3z',
    cards: 'M7 5h8a1.500 1.500 0 0 1 1.500 1.500v11A1.500 1.500 0 0 1 15 19H7a1.500 1.500 0 0 1-1.500-1.500v-11A1.500 1.500 0 0 1 7 5zM9 9.500h.01M16.500 7.500l3 1v10l-3-1',
    ticket: 'M4 8a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v2a2 2 0 0 0 0 4v2a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-2a2 2 0 0 0 0-4zM10 6v12',
    plinko: 'M12 3.500a1 1 0 1 0 0 2 1 1 0 0 0 0-2zM9 9a1 1 0 1 0 0 2 1 1 0 0 0 0-2zM15 9a1 1 0 1 0 0 2 1 1 0 0 0 0-2zM6 14.500a1 1 0 1 0 0 2 1 1 0 0 0 0-2zM12 14.500a1 1 0 1 0 0 2 1 1 0 0 0 0-2zM18 14.500a1 1 0 1 0 0 2 1 1 0 0 0 0-2zM4 20.500h16',
    clock: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 7.500V12l3 2'
  };
  var BY_LABEL = { 'Home': 'home', 'Search': 'search', 'Favorites': 'star', 'Weekly Leaderboard': 'podium', 'VIP Club': 'diamond', 'Promotions': 'coupon', 'Promos': 'coupon', 'Free Money': 'bag',
    'Casino': 'die', 'Recently Played': 'recent', 'All Games': 'pad', 'Slots': 'slots', 'Live Games': 'live', 'Fast Games': 'rocket', 'Table Games': 'chip', 'Game Shows': 'wheel', 'Providers': 'layers',
    'Sports': 'ball', 'Sportsbook': 'ball', 'All Sports': 'cup', 'Live Sports': 'pulse', 'Esports': 'monitor', 'Schedule': 'calendar', 'Results': 'flag', 'Partnerships': 'network', 'Support': 'buoy', 'Responsible Gaming': 'safe' };
  var BY_CLASS = { 'lucide-compass': 'pad', 'lucide-dice5': 'slots', 'lucide-clapperboard': 'live', 'lucide-radio': 'live', 'lucide-zap': 'rocket', 'lucide-grid2x2': 'chip', 'lucide-spade': 'spade', 'lucide-circle-dot': 'wheel',
    'lucide-ticket': 'ticket', 'lucide-club': 'cards', 'lucide-dices': 'plinko', 'lucide-building2': 'layers', 'lucide-gamepad2': 'pad' };
  function navIcons() {
    $$('svg.lucide').forEach(function (s) {
      if (s.getAttribute('data-wbi')) return;
      var key = null, cls = (s.getAttribute('class') || '').split(' ')[1];
      if (s.closest('.sidebar,.bottom-nav')) { var a = s.closest('a,button,summary,[role=button]'); key = a ? BY_LABEL[a.textContent.replace(/[0-9\u203a\u2304\u00d7]/g, '').trim()] : null; }
      if (!key && cls === 'lucide-sparkles' && s.closest('h2')) key = 'flame';
      if (!key && !s.closest('header,dialog')) key = BY_CLASS[cls];
      if (!key || !NI[key]) return;
      var p = doc.createElementNS('http://www.w3.org/2000/svg', 'path'); p.setAttribute('d', NI[key]);
      s.textContent = ''; s.appendChild(p); s.setAttribute('data-wbi', key); s.setAttribute('stroke-width', '1.8');
    });
  }

  /* ---------- rewards panel ---------- */
  function openRewards(from) {
    var old = $('#wb-rewards'); if (old) old.remove();
    $$('#profile-menu[open],#menu-dialog[open]').forEach(function (d) {
      var close = $('.dialog-head button', d); if (close) close.click();
    });
    var d = el('dialog', 'wb-rewards'); d.id = 'wb-rewards'; d.setAttribute('aria-labelledby', 'wb-rewards-title');
    var head = el('div', 'wb-rewards-head');
    var h = el('h2'); h.id = 'wb-rewards-title'; h.appendChild(icon('user')); h.appendChild(doc.createTextNode(t('Profile')));
    var x = el('button', 'wb-rewards-close', '×'); x.type = 'button'; x.setAttribute('aria-label', t('Close profile'));
    x.addEventListener('click', function () { d.close(); });
    head.appendChild(h); head.appendChild(x); d.appendChild(head);
    if (sandbox()) d.appendChild(memberCard());
    var list = el('nav', 'wb-prof-list'); list.setAttribute('aria-label', t('Profile'));
    [['My account', 'user', 'account.html'], ['Transactions', 'list', 'account.html#transactions'], ['VIP Club', 'crown', 'vip-club.html'],
     ['Promotions', 'tag', 'bonuses.html'], ['Weekly Leaderboard', 'cup', 'king-of-the-hill.html'], ['Limits & breaks', 'shield', 'responsible-gaming.html'],
     ['Help & support', 'help', 'support.html'], ['Log out', 'logout', 'index.html?sandbox=0']
    ].forEach(function (row, i) {
      var a = el('a', 'wb-prow' + (i === 7 ? ' wb-prow-out' : '')); a.href = i === 7 ? row[2] : href(row[2]); a.style.setProperty('--i', i);
      a.appendChild(icon(row[1])); a.appendChild(el('span', null, t(row[0]))); a.appendChild(icon('next'));
      list.appendChild(a);
    });
    d.appendChild(list);
    d.addEventListener('click', function (e) { if (e.target === d && e.clientX < d.getBoundingClientRect().left) d.close(); });
    d.addEventListener('close', function () { d.remove(); if (from && from.isConnected) from.focus(); });
    doc.body.appendChild(d);
    d.showModal();
  }

  function rewardsButton() {
    var bell = $('header .notification-desktop');
    if (!bell || $('header .wb-rewards-trigger')) return;
    var b = el('button', 'icon-button wb-rewards-trigger'); b.type = 'button';
    b.title = t('Rewards'); b.setAttribute('aria-label', t('Rewards')); b.setAttribute('aria-haspopup', 'dialog');
    b.appendChild(icon('gift'));
    b.addEventListener('click', function () { openRewards(b); });
    bell.parentNode.insertBefore(b, bell);
  }

  /* ---------- profile menu: member card, rewards, transactions, limits ---------- */
  function profileExtras() {
    var links = $('#profile-menu .profile-menu-links');
    if (!links || $('.wb-profile-extra', links)) return;
    if (sandbox()) { var card = memberCard(); card.classList.add('wb-profile-extra'); links.insertBefore(card, links.firstChild); }
    var guest = $('a[href*="sandbox=0"]', links);
    var rewards = el('button', 'wb-profile-extra wb-profile-row'); rewards.type = 'button';
    rewards.appendChild(icon('gift')); rewards.appendChild(el('span', null, t('Rewards'))); rewards.appendChild(icon('next'));
    rewards.addEventListener('click', function () { openRewards($('header .account-link')); });
    links.insertBefore(rewards, guest);
    [['Transactions', 'list', 'account.html#transactions'], ['Limits & breaks', 'shield', 'responsible-gaming.html']].forEach(function (row) {
      var a = el('a', 'wb-profile-extra wb-profile-row'); a.href = href(row[2]);
      a.appendChild(icon(row[1])); a.appendChild(el('span', null, t(row[0]))); a.appendChild(icon('next'));
      links.insertBefore(a, guest);
    });
  }

  /* ---------- wallet: balance line and method filters ---------- */
  function walletExtras() {
    var pane = $('#wb-wallet-pane-deposit'); if (!pane) return;
    var bar = $('.wb-wallet-top', pane);
    var shown = $('header .wallet-trigger-value strong');
    if (bar) {
      var value = $('.wb-wallet-balance strong', bar);
      if (shown && value.textContent !== shown.textContent) value.textContent = shown.textContent;
      return;
    }
    bar = el('div', 'wb-wallet-top');
    if (shown) {
      var bal = el('p', 'wb-wallet-balance');
      bal.appendChild(el('span', null, t('Balance'))); bal.appendChild(el('strong', null, shown.textContent));
      bar.appendChild(bal);
    } else return;
    pane.insertBefore(bar, pane.firstChild);
  }

  /* ---------- phones: dots under the single swipeable banner ---------- */
  function promoDots() {
    var deck = $('.wb-promo-deck'); if (!deck || deck.nextElementSibling && deck.nextElementSibling.classList.contains('wb-dots')) return;
    var cards = $$('.wb-promo-card', deck); if (cards.length < 2) return;
    var dots = el('div', 'wb-dots');
    cards.forEach(function (card, i) {
      var b = el('button'); b.type = 'button'; b.setAttribute('aria-label', t('Show offer') + ' ' + (i + 1));
      if (!i) b.setAttribute('aria-current', 'true');
      b.addEventListener('click', function () { deck.scrollTo({ left: card.offsetLeft - cards[0].offsetLeft, behavior: 'smooth' }); });
      dots.appendChild(b);
    });
    deck.addEventListener('scroll', function () {
      var at = Math.round(deck.scrollLeft / Math.max(1, cards[1].offsetLeft - cards[0].offsetLeft));
      $$('button', dots).forEach(function (b, i) { if (i === at) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current'); });
    }, { passive: true });
    deck.parentNode.insertBefore(dots, deck.nextSibling);
  }

  /* ---------- player counts ----------
     Real numbers: set window.WB_LIVE_COUNTS = { "<provider>-<Game>": 123 } (the ?title= value).
     Without that feed, sample numbers appear in the sandbox preview only. */
  function sample(id) {
    var h = 2166136261;
    for (var i = 0; i < id.length; i++) h = Math.imul(h ^ id.charCodeAt(i), 16777619) >>> 0;
    return 3 + (h % 97) * (1 + h % 5);
  }
  function playerCounts() {
    var feed = window.WB_LIVE_COUNTS, preview = !feed && sandbox();
    $$('li.game>a[href*="title="]').forEach(function (a) {
      var id = (a.getAttribute('href').match(/title=([^&#]+)/) || [])[1];
      var n = feed ? feed[id] : preview ? sample(id || '') : null;
      var tag = $(':scope>.wb-playing', a);
      if (n == null) { if (tag) tag.remove(); return; }
      var text = n.toLocaleString('en-US') + ' ' + t('playing');
      if (!tag) { tag = el('span', 'wb-playing'); a.appendChild(tag); }
      if (tag.textContent !== text) tag.textContent = text;
      if (preview && tag.title !== t('Players now')) tag.title = t('Players now');
    });
    var heading = $('main .shelves .shelf h2');
    if (preview && heading && !$('.wb-sample-note', heading)) heading.appendChild(el('small', 'wb-sample-note', t('')));
  }
  window.addEventListener('wb:live-counts', playerCounts);

  /* ---------- header: chat and support (they replace the floating side buttons) ---------- */
  function dockHost() {
    var d = $('.wb-dock');
    if (!d) { d = el('div', 'wb-dock'); d.setAttribute('role', 'group'); d.setAttribute('aria-label', t('Chat and support')); (doc.querySelector('.app-shell') || doc.body).appendChild(d); }
    var chat = $('#chat-dialog'), w = 0, hide = false;
    if (chat && getComputedStyle(chat).display !== 'none') { var r = chat.getBoundingClientRect(); if (r.width < window.innerWidth * 0.6) w = Math.round(r.width); else hide = true; }
    var nav = $('.bottom-nav'); if (nav && nav.getClientRects().length) hide = true;
    if (d.hidden !== hide) d.hidden = hide;
    if (d.getAttribute('data-chat-w') !== String(w)) { d.setAttribute('data-chat-w', w); root.style.setProperty('--wb-chat-w', w + 'px'); }
    return d;
  }
  function dockButtons() {
    var actions = dockHost(); if (!actions) return;
    [['chat-dialog', 'Chat', 'chat'], ['support-panel', 'Support', 'help']].forEach(function (row) {
      var fab = $('.dock-tools [aria-controls=' + row[0] + ']'); if (!fab) return;
      var b = $('[data-wb-dock="' + row[0] + '"]', actions);
      if (!b) {
        b = el('button', 'wb-dock-fab'); b.type = 'button';
        b.setAttribute('data-wb-dock', row[0]); b.setAttribute('aria-controls', row[0]); b.setAttribute('aria-haspopup', 'dialog');
        b.title = t(row[1]); b.setAttribute('aria-label', t(row[1])); b.appendChild(icon(row[2]));
        b.addEventListener('click', function () {
          var live = $('.dock-tools [aria-controls=' + row[0] + ']'); if (live) live.click();
          setTimeout(mount, 60);
        });
        actions.appendChild(b);
      }
      var open = fab.getAttribute('aria-expanded') === 'true' ? 'true' : 'false';
      if (b.getAttribute('aria-expanded') !== open) b.setAttribute('aria-expanded', open);
    });
    var shell = $('.app-shell'); if (shell && !shell.classList.contains('wb-docked-tools') && $('[data-wb-dock]', actions)) shell.classList.add('wb-docked-tools');
  }
  function measure() {
    var head = $('header.header'), foot = $('.bottom-nav');
    if (head) root.style.setProperty('--wb-top', Math.max(0, Math.round(head.getBoundingClientRect().bottom)) + 'px');
    var r = foot && foot.getBoundingClientRect();
    root.style.setProperty('--wb-bottom', r && r.height ? Math.round(window.innerHeight - r.top) + 'px' : '0px');
  }
  window.addEventListener('resize', measure);
  window.addEventListener('scroll', measure, { passive: true });

  function promoRewards() {
    var page = $('.wb-page-bonuses'); if (!page || !sandbox() || $('.wb-rw-block', page)) return;
    var ph = $('.wb-ph', page); if (ph) ph.insertAdjacentElement('afterend', rewardsBlock());
  }
  doc.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('.account-link'); if (!a) return;
    e.preventDefault(); e.stopImmediatePropagation(); openRewards(a);
  }, true);
  function mount() { navIcons(); dockButtons(); measure(); promoRewards(); profileExtras(); walletExtras(); promoDots(); playerCounts(); }
  var queued = false;
  var lastMount = 0;
  new MutationObserver(function () {
    if (queued) return; queued = true;
    var wait = Math.max(0, 400 - (Date.now() - lastMount));
    setTimeout(function () { requestAnimationFrame(function () { queued = false; lastMount = Date.now(); mount(); }); }, wait);
  }).observe(doc.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['data-sandbox', 'open', 'aria-expanded', 'data-chat-open'] });
  mount();
})();
