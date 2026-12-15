/* v92 lobby banners: one large banner that scrolls through offers and two small ones beside it.
   The whole banner is the link; there are no buttons inside. Text moves instead.
   Edit BIG and SMALL below to change offers. */
(function () {
  var doc = document, root = doc.documentElement;
  var still = matchMedia('(prefers-reduced-motion: reduce)');
  function es() { return (root.lang || '').indexOf('es') === 0; }
  function T(en, sp) { return es() ? sp : en; }
  function el(tag, cls, text) { var e = doc.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
  function add(p) { for (var i = 1; i < arguments.length; i++) if (arguments[i]) p.appendChild(arguments[i]); return p; }
  function member() { var s = doc.querySelector('.app-shell'); return !!s && s.getAttribute('data-sandbox') === 'true'; }
  function tickets() { try { return (JSON.parse(localStorage.getItem('wb.free.v1')) || {}).n || 0; } catch (e) { return 0; } }
  function vipLine() {
    var v = window.WBVIP, m = v && v.me(); if (!m || m.next == null) return null;
    return '$' + Math.round(v.thresholds[m.next] - m.wagered).toLocaleString('en-US') + T(' to ', ' para ') + v.name(m.next);
  }
  function big() {
    return [
      { key: 'welcome', href: 'bonuses.html', head: ['+', 500, '%'], tail: T('to start', 'para empezar'), lines: [T('Your first 4 deposits ×5', 'Tus 4 primeros depósitos ×5'), T('Crypto, bank and exchanges', 'Cripto, banco y exchanges')] },
      { key: 'first', href: 'bonuses.html', head: ['+', 100, '%'], tail: T('first deposit', 'primer depósito'), lines: [T('From 3 USD', 'Desde 3 USD'), T('Up to 500 USD bonus', 'Bono de hasta 500 USD')] },
      { key: 'giveaway', href: 'free-money.html', head: [T('Win an Audi R8', 'Gana un Audi R8')], tail: '', lines: [T('And an iPhone 17 Pro Max', 'Y un iPhone 17 Pro Max'), member() ? T('Your tickets: ', 'Tus boletos: ') + tickets() + ' / 32' : T('One free ticket a day', 'Un boleto gratis al día')] }
    ];
  }
  function small() {
    return [
      { key: 'cashback', href: 'bonuses.html?tab=cashback', head: [T('Up to ', 'Hasta '), 30, '%'], tail: T('cashback', 'reembolso'), lines: [T('Back every week', 'Cada semana'), member() ? T('$6.20 so far this week', '$6.20 esta semana') : T('On casino losses', 'Sobre pérdidas de casino')] },
      { key: 'vip', href: 'vip-club.html', head: [T('VIP Club', 'Club VIP')], tail: '', lines: [T('10 ranks to climb', '10 rangos por subir'), vipLine() || T('How deep can you go?', '¿Hasta dónde llegarás?')] }
    ];
  }
  function art(key) {
    var box = el('span', 'wb-bn-art'); box.setAttribute('aria-hidden', 'true');
    if (key === 'welcome' || key === 'cashback' || key === 'vip') {
      var pic = el('picture'), src = el('source'), img = el('img');
      src.media = '(max-width: 560px)'; src.srcset = 'assets/promo-' + key + '-mobile.webp';
      img.src = 'assets/promo-' + key + '-desktop.webp'; img.alt = ''; img.decoding = 'async';
      add(box, add(pic, src, img));
    } else if (key === 'first') {
      ['usdt', 'btc', 'eth', 'ltc', 'usdc', 'bnb'].forEach(function (c, i) { var n = el('img', 'wb-bn-coin'); n.src = 'assets/coin-' + c + '.svg'; n.alt = ''; n.style.setProperty('--i', i); box.appendChild(n); });
    } else for (var k = 0; k < 4; k++) { var t = el('i', 'wb-bn-ticket'); t.style.setProperty('--i', k); var w = el('img'); w.src = 'assets/whale.svg'; w.alt = ''; box.appendChild(add(t, w)); }
    return box;
  }
  function slide(o, cls) {
    var a = el('a', cls + ' wb-bn-' + o.key); a.href = o.href;
    var h = el('strong', 'wb-bn-head'), line = el('span', 'wb-bn-line'), first = el('span', 'wb-bn-first');
    if (o.head.length === 3) { first.appendChild(doc.createTextNode(o.head[0])); var n = el('b', null, String(o.head[1])); n.setAttribute('data-to', o.head[1]); add(first, n, doc.createTextNode(o.head[2])); }
    else first.textContent = o.head[0];
    add(h, first, o.tail ? el('span', 'wb-bn-tail', o.tail) : null);
    o.lines.forEach(function (l, i) { var s = el('span', null, l); if (!i) s.className = 'wb-on'; line.appendChild(s); });
    a.setAttribute('aria-label', (o.head.join('') + ' ' + o.tail).trim() + '. ' + o.lines.join('. '));
    return add(a, art(o.key), add(el('span', 'wb-bn-copy'), h, line), el('span', 'wb-bn-shine'));
  }
  /* numbers climb to their value when a banner comes into view */
  function count(host) {
    Array.prototype.forEach.call(host.querySelectorAll('b[data-to]'), function (b) {
      var to = +b.getAttribute('data-to'); if (still.matches) { b.textContent = to; return; }
      var start = null;
      requestAnimationFrame(function step(now) {
        if (start == null) start = now;
        var p = Math.min(1, (now - start) / 1400); b.textContent = Math.round(to * (1 - Math.pow(1 - p, 3)));
        if (p < 1 && b.isConnected) requestAnimationFrame(step);
      });
      setTimeout(function () { b.textContent = to; }, 1700);
    });
  }
  function build() {
    var wrap = el('section', 'wb-banners'); wrap.setAttribute('aria-label', T('Promotions', 'Promociones'));
    var main = el('div', 'wb-bn-main'), track = el('div', 'wb-bn-track'), dots = el('div', 'wb-bn-dots');
    var slides = big().map(function (o) { return slide(o, 'wb-bn-slide'); });
    var current = 0, paused = false;
    function mark(i) {
      if (i === current && dots.children[i].getAttribute('aria-current')) return;
      current = i;
      Array.prototype.forEach.call(dots.children, function (d, k) { if (k === i) d.setAttribute('aria-current', 'true'); else d.removeAttribute('aria-current'); });
      slides.forEach(function (s, k) { s.classList.toggle('wb-live', k === i); });
      count(slides[i]);
    }
    function go(i) { track.scrollTo({ left: slides[i].offsetLeft - slides[0].offsetLeft, behavior: still.matches ? 'auto' : 'smooth' }); mark(i); }
    slides.forEach(function (s, i) {
      track.appendChild(s);
      var d = el('button'); d.type = 'button'; d.setAttribute('aria-label', T('Show offer ', 'Ver oferta ') + (i + 1)); d.addEventListener('click', function () { go(i); }); dots.appendChild(d);
    });
    var wait;
    track.addEventListener('scroll', function () { clearTimeout(wait); wait = setTimeout(function () { mark(Math.max(0, Math.min(slides.length - 1, Math.round(track.scrollLeft / (track.clientWidth || 1))))); }, 90); }, { passive: true });
    ['pointerenter', 'focusin', 'touchstart'].forEach(function (e) { main.addEventListener(e, function () { paused = true; }, { passive: true }); });
    ['pointerleave', 'focusout', 'touchend'].forEach(function (e) { main.addEventListener(e, function () { paused = false; }, { passive: true }); });
    var side = el('div', 'wb-bn-side');
    var tiles = small().map(function (o) { return side.appendChild(slide(o, 'wb-bn-tile')); });
    add(wrap, add(main, track, dots), side);
    var ticks = 0;
    wrap.wbTimer = setInterval(function () {
      if (!wrap.isConnected) { clearInterval(wrap.wbTimer); return; }
      if (doc.hidden || still.matches) return;
      ticks++;
      Array.prototype.forEach.call(wrap.querySelectorAll('.wb-bn-line'), function (line) {
        var on = line.querySelector('.wb-on'); if (!on || line.children.length < 2) return;
        on.classList.remove('wb-on'); (on.nextElementSibling || line.firstElementChild).classList.add('wb-on');
      });
      if (!paused && ticks % 2 === 0) go((current + 1) % slides.length);
    }, 3200);
    current = -1; setTimeout(function () { mark(0); tiles.forEach(count); }, 60); current = 0;
    return wrap;
  }
  function mount() {
    var old = doc.getElementById('promos'); if (!old || !old.parentNode) return;
    var shell = doc.querySelector('.app-shell'); if (!shell || shell.getAttribute('data-page') !== 'home') return;
    var key = (root.lang || 'en') + ':' + member() + ':' + (vipLine() || '');
    var have = old.parentNode.querySelector(':scope>.wb-banners');
    if (have && have.getAttribute('data-key') === key) return;
    if (have) { clearInterval(have.wbTimer); have.remove(); }
    var next = build(); next.setAttribute('data-key', key);
    old.parentNode.insertBefore(next, old); old.parentNode.classList.add('wb-has-banners');
  }
  var queued = false;
  new MutationObserver(function () { if (queued) return; queued = true; requestAnimationFrame(function () { queued = false; mount(); }); })
    .observe(doc.body, { childList: true, subtree: true });
  new MutationObserver(mount).observe(root, { attributes: true, attributeFilter: ['lang'] });
  mount();
})();
