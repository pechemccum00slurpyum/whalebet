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
    'Your rewards': 'Tus recompensas', 'Explore': 'Explorar', 'Weekly cashback': 'Reembolso semanal', 'Daily reload': 'Recarga diaria', 'Level reward': 'Recompensa de nivel', 'Weekly bonus': 'Bono semanal', 'Monthly bonus': 'Bono mensual', 'Claim': 'Reclamar', 'Claimed': 'Reclamado', 'Show offer': 'Ver oferta', 'Chat': 'Chat', 'Support': 'Soporte'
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
    lock: 'M6 11h12v9H6zM8 11V8a4 4 0 0 1 8 0v3'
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

  /* ---------- recurring rewards: the member claims them here, one-off offers stay on the Promotions page ----------
     Real data: window.WB_REWARDS = [{ id, title, icon, state: 'ready'|'claimed'|'locked'|'timer', amount, label, endsAt }] then dispatch "wb:rewards".
     Without it the member sees the sample set below; claiming is kept for the session only. */
  var RWKEY = 'wb.rewards.v1';
  function rwClaimed() { try { return JSON.parse(sessionStorage.getItem(RWKEY)) || { weekly: 1 }; } catch (e) { return { weekly: 1 }; } }
  function rwData() {
    if (window.WB_REWARDS) return window.WB_REWARDS;
    var got = rwClaimed(), n = new Date(), nxt = new Date(n.getFullYear(), n.getMonth() + 1, 1), ms = nxt - n, d = Math.floor(ms / 864e5), h = Math.floor(ms % 864e5 / 36e5);
    return [
      { id: 'cashback', title: 'Weekly cashback', icon: 'percent', state: got.cashback ? 'claimed' : 'ready', amount: '$6.20' },
      { id: 'daily', title: 'Daily reload', icon: 'reload', state: got.daily ? 'claimed' : 'ready' },
      { id: 'level', title: 'Level reward', icon: 'level', state: 'locked', label: 'Viperfish III' },
      { id: 'weekly', title: 'Weekly bonus', icon: 'calendar', state: got.weekly ? 'claimed' : 'ready' },
      { id: 'monthly', title: 'Monthly bonus', icon: 'gift', state: 'timer', label: d + 'd ' + h + 'h' }
    ];
  }
  function rewardsBlock() {
    var box = el('section', 'wb-rw-block'), grid = el('div', 'wb-rw-grid');
    box.appendChild(el('h3', 'wb-rw-h', t('Your rewards')));
    rwData().forEach(function (r, i) {
      var tile = el('div', 'wb-rw'); tile.setAttribute('data-state', r.state); tile.style.setProperty('--i', i);
      var ic = el('span', 'wb-rw-ic'); ic.appendChild(icon(r.icon)); tile.appendChild(ic);
      tile.appendChild(el('strong', null, t(r.title)));
      var b = el('button', 'wb-rw-btn'); b.type = 'button';
      if (r.state === 'ready') {
        b.textContent = t('Claim') + (r.amount ? ' ' + r.amount : '');
        b.addEventListener('click', function () { var c = rwClaimed(); c[r.id] = 1; try { sessionStorage.setItem(RWKEY, JSON.stringify(c)); } catch (e) {} var nb = rewardsBlock(); box.replaceWith(nb); var f = nb.querySelector('[data-state=claimed] .wb-rw-btn'); });
      } else if (r.state === 'claimed') { b.textContent = t('Claimed'); b.disabled = true; }
      else { b.disabled = true; b.appendChild(icon('lock')); b.appendChild(doc.createTextNode(r.label || '')); }
      tile.appendChild(b); grid.appendChild(tile);
    });
    box.appendChild(grid);
    return box;
  }

  /* ---------- rewards panel ---------- */
  function openRewards(from) {
    var old = $('#wb-rewards'); if (old) old.remove();
    $$('#profile-menu[open],#menu-dialog[open]').forEach(function (d) {
      var close = $('.dialog-head button', d); if (close) close.click();
    });
    var d = el('dialog', 'wb-rewards'); d.id = 'wb-rewards'; d.setAttribute('aria-labelledby', 'wb-rewards-title');
    var head = el('div', 'wb-rewards-head');
    var h = el('h2'); h.id = 'wb-rewards-title'; h.appendChild(icon('gift')); h.appendChild(doc.createTextNode(t('Rewards')));
    var x = el('button', 'wb-rewards-close', '×'); x.type = 'button'; x.setAttribute('aria-label', t('Close rewards'));
    x.addEventListener('click', function () { d.close(); });
    head.appendChild(h); head.appendChild(x); d.appendChild(head);
    if (sandbox()) d.appendChild(memberCard());
    if (sandbox()) d.appendChild(rewardsBlock());
    d.appendChild(el('h3', 'wb-rw-h', t('Explore')));
    var grid = el('div', 'wb-rewards-grid');
    [['Weekly Leaderboard', 'See standings', 'cup', 'king-of-the-hill.html'],
     ['Free Money', 'See how it works', 'coin', 'free-money.html'],
     ['Promotions', 'Current offers', 'tag', 'bonuses.html'],
     ['VIP Club', 'Tiers and benefits', 'crown', 'vip-club.html'],
     ['Limits & breaks', 'Set boundaries for your play', 'shield', 'responsible-gaming.html']
    ].forEach(function (row, i) {
      var a = el('a', 'wb-reward'); a.href = href(row[3]); a.style.setProperty('--i', i);
      a.appendChild(icon(row[2])); a.appendChild(el('strong', null, t(row[0]))); a.appendChild(el('span', null, t(row[1])));
      grid.appendChild(a);
    });
    d.appendChild(grid);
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

  function mount() { dockButtons(); measure(); rewardsButton(); profileExtras(); walletExtras(); promoDots(); playerCounts(); }
  var queued = false;
  var lastMount = 0;
  new MutationObserver(function () {
    if (queued) return; queued = true;
    var wait = Math.max(0, 400 - (Date.now() - lastMount));
    setTimeout(function () { requestAnimationFrame(function () { queued = false; lastMount = Date.now(); mount(); }); }, wait);
  }).observe(doc.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['data-sandbox', 'open', 'aria-expanded', 'data-chat-open'] });
  mount();
})();
