/* v94: shelf names, game card Play / Demo, keyboard shortcuts, report-a-problem row, chat unread and mute, wallet last used */
(function () {
  var doc = document, root = doc.documentElement;
  var $ = function (s, c) { return (c || doc).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || doc).querySelectorAll(s)); };
  function es() { return (root.lang || '').indexOf('es') === 0; }
  function T(en, sp) { return es() ? sp : en; }
  function el(tag, cls, text) { var e = doc.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
  function add(p) { for (var i = 1; i < arguments.length; i++) if (arguments[i]) p.appendChild(arguments[i]); return p; }
  function get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function put(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  function svg(d, extra) {
    var s = doc.createElementNS('http://www.w3.org/2000/svg', 'svg'); s.setAttribute('viewBox', '0 0 24 24'); s.setAttribute('fill', 'none'); s.setAttribute('stroke', 'currentColor');
    s.setAttribute('stroke-width', '2'); s.setAttribute('stroke-linecap', 'round'); s.setAttribute('stroke-linejoin', 'round'); s.setAttribute('aria-hidden', 'true');
    d.split('|').forEach(function (p) { var n = doc.createElementNS('http://www.w3.org/2000/svg', 'path'); n.setAttribute('d', p); s.appendChild(n); });
    return s;
  }

  /* ---------- shelves: what the visitor sees first ---------- */
  var SHELF = { 'Recently Played': ['Continue playing', 'Seguir jugando'], 'Popular games': ['Popular now', 'Populares ahora'],
    'Juegos recientes': ['Continue playing', 'Seguir jugando'], 'Juegos populares': ['Popular now', 'Populares ahora'] };
  function shelves() {
    $$('main .shelves .shelf>.section-head h2, main .shelves .shelf h2').forEach(function (h) {
      var w = doc.createTreeWalker(h, NodeFilter.SHOW_TEXT), n;
      while ((n = w.nextNode())) { var raw = n.nodeValue.trim(), hit = SHELF[raw]; if (hit) n.nodeValue = n.nodeValue.replace(raw, T(hit[0], hit[1])); }
    });
  }

  /* ---------- games that are not offered in the visitor's region ----------
     Sample rule for now: about about one game in six. Replace it with a real list by setting
     window.WB_GEO_BLOCKED = ['pgsoft-FortuneRabbit', ...] (game ids) before this script runs. */
  function blocked(id) {
    if (!id) return false;
    var list = window.WB_GEO_BLOCKED; if (list) return list.indexOf(id) > -1;
    var h = 0; for (var i = 0; i < id.length; i++) h = (h * 31 + id.charCodeAt(i)) >>> 0;
    return h % 6 === 2;
  }
  function geoText() { return T('Not available in your region', 'No disponible en tu región'); }
  function geoCover() {
    var c = el('span', 'wb-geo-cover'); c.setAttribute('aria-hidden', 'true');
    add(c, svg('M21.5 12A9.5 9.5 0 1 1 12 2.5c.6 0 1 0 1.500.1|M2.500 12h19|M12 2.500a14 14 0 0 0 0 19|M17 5.500l4 4|M21 5.500l-4 4'), el('span', null, geoText()));
    return c;
  }
  function gameId(href) { var m = /[?&]title=([^&]+)/.exec(href || ''); return m ? decodeURIComponent(m[1]) : ''; }

  /* ---------- game cards: provider, Play and Demo on hover ---------- */
  function quick() {
    $$('main li.game').forEach(function (li) {
      if ($(':scope>.wb-qp', li) || li.hasAttribute('data-geo')) return;
      var a = $(':scope>a[href*="title="]', li); if (!a) return;
      if (blocked(gameId(a.getAttribute('href')))) {
        li.setAttribute('data-geo', 'blocked'); a.setAttribute('aria-disabled', 'true'); a.setAttribute('tabindex', '-1');
        a.setAttribute('aria-label', ($('.game-name', a) ? $('.game-name', a).textContent + ': ' : '') + geoText());
        var cv = $('.cover', a) || a; cv.appendChild(geoCover());
        a.addEventListener('click', function (e) { e.preventDefault(); });
        return;
      }
      var name = $('.game-name', a), prov = $('.game-provider', a), href = a.getAttribute('href');
      var q = el('div', 'wb-qp'), row = el('span', 'wb-qp-row');
      var play = el('a', 'wb-qp-play', T('Play', 'Jugar')), demo = el('a', 'wb-qp-demo', T('Demo', 'Demo'));
      play.href = href + (href.indexOf('?') > -1 ? '&' : '?') + 'play=1'; demo.href = href + (href.indexOf('?') > -1 ? '&' : '?') + 'demo=1';
      play.setAttribute('aria-label', T('Play ', 'Jugar ') + (name ? name.textContent : '')); demo.setAttribute('aria-label', T('Try the demo of ', 'Probar la demo de ') + (name ? name.textContent : ''));
      var fav = el('button', 'wb-qp-fav'); fav.type = 'button'; fav.setAttribute('aria-pressed', 'false'); fav.setAttribute('aria-label', T('Add to favorites', 'Añadir a favoritos'));
      fav.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l2.8 5.7 6.2.9-4.5 4.4 1.1 6.2L12 17.3 6.4 20.2l1.1-6.2L3 9.6l6.2-.9z"/></svg>';
      add(row, play, fav, demo);
      add(q, add(el('span', 'wb-qp-info'), el('strong', null, name ? name.textContent : ''), el('small', null, prov ? prov.textContent : '')), row);
      li.appendChild(q);
    });
  }

  function gamePage() {
    var st = $('main .wb-stage-card'); if (!st || $('.wb-geo-note', st)) return;
    var id = new URLSearchParams(location.search).get('title'); if (!blocked(id)) return;
    var act = $('.wb-stage-actions', st); if (act) { act.textContent = ''; add(act, el('p', 'wb-geo-note', geoText() + '. ' + T('Browse other games', 'Explora otros juegos'))); }
    var n = $('.wb-demo-note', st); if (n) n.remove();
  }

  /* ---------- keyboard shortcuts ---------- */
  function press(sel) { var b = $(sel); if (b) { b.click(); return true; } return false; }
  doc.addEventListener('keydown', function (e) {
    if (e.defaultPrevented || e.ctrlKey || e.metaKey || e.altKey || e.repeat) return;
    var t = e.target; if (t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName))) return;
    try { if ($('dialog:modal')) return; } catch (x) {}
    var k = e.key;
    if (k === '/') { if (press('header button.search-trigger') || press('.bottom-nav [aria-controls="search-dialog"]')) e.preventDefault(); }
    else if (k === 'c' || k === 'C') { if (press('.wb-dock [data-wb-dock="chat-dialog"]') || press('.bottom-nav [aria-controls="chat-dialog"]')) e.preventDefault(); }
    else if (k === 's' || k === 'S') { if (press('.wb-dock [data-wb-dock="support-panel"]') || press('.bottom-nav [aria-controls="support-panel"]')) e.preventDefault(); }
  });

  /* ---------- support: report a problem, shortcut hint ---------- */
  function support() {
    var box = $('#support-panel .support-links'); if (!box || $('.wb-report', box)) return;
    var mail = $('a[href^="mailto:"]', box); if (!mail) return;
    var r = mail.cloneNode(true); r.classList.add('wb-report');
    r.setAttribute('href', mail.getAttribute('href').split('?')[0] + '?subject=' + encodeURIComponent('Problem report'));
    var first = $('svg', r); if (first) first.replaceWith(svg('M12 9v4|M12 17h.01|M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z'));
    var w = doc.createTreeWalker(r, NodeFilter.SHOW_TEXT), n; while ((n = w.nextNode())) if (n.nodeValue.trim()) { n.nodeValue = T('Report a problem', 'Informar de un problema'); break; }
    box.appendChild(r);
    if (!$('.wb-keys', box.parentNode)) {
      var keys = el('p', 'wb-keys');
      [['/', T('Search', 'Buscar')], ['C', 'Chat'], ['S', T('Support', 'Soporte')]].forEach(function (k) { add(keys, el('kbd', null, k[0]), doc.createTextNode(' ' + k[1] + '   ')); });
      box.parentNode.appendChild(keys);
    }
  }

  /* ---------- dock: unread count, mute, shortcut tips ---------- */
  var muted = get('wb.chat.muted') === '1', unread = 0;
  var coAt = 0, coVal = false;
  function chatOpen() { var n = Date.now(); if (n - coAt < 500) return coVal; coAt = n; var c = $('#chat-dialog'); coVal = !!c && getComputedStyle(c).display !== 'none'; return coVal; }
  var fed = 0;
  /* the sample chat pauses while the panel is closed, so a live feed is mimicked with a slow tick */
  setInterval(function () { if (fed) { fed = 0; return; } if (!muted && !chatOpen() && unread < 99 && $('.wb-dock')) { unread++; dock(); } }, 14000);
  function dock() {
    $$('.wb-dock .wb-dock-fab').forEach(function (b) {
      var tip = b.getAttribute('data-wb-dock') === 'chat-dialog' ? T('Chat', 'Chat') + '  C' : T('Support', 'Soporte') + '  S';
      if (b.getAttribute('data-tip') !== tip) b.setAttribute('data-tip', tip);
    });
    var b = $('.wb-dock [data-wb-dock="chat-dialog"]'); if (!b) return;
    if (chatOpen()) unread = 0;
    var s = $('.wb-dock-badge', b), want = !muted && unread > 0;
    if (!want && s) s.remove();
    if (want) { if (!s) { s = el('span', 'wb-dock-badge'); s.setAttribute('aria-hidden', 'true'); b.appendChild(s); } var tx = unread > 9 ? '9+' : String(unread); if (s.textContent !== tx) s.textContent = tx; }
    if (b.hasAttribute('data-muted') !== muted) b.toggleAttribute('data-muted', muted);
    var label = T('Chat', 'Chat') + (want ? ', ' + unread + T(' new', ' nuevos') : '') + (muted ? T(', muted', ', silenciado') : '');
    if (b.getAttribute('aria-label') !== label) b.setAttribute('aria-label', label);
    var feed = $('#chat-dialog .sim-chat-feed');
    if (feed && !feed.wbWatch) {
      feed.wbWatch = 1;
      new MutationObserver(function (rec) {
        if (chatOpen() || muted) return;
        rec.forEach(function (r) { Array.prototype.forEach.call(r.addedNodes, function (n) { if (n.nodeType === 1 && n.tagName === 'LI') { unread++; fed = 1; } }); });
        dock();
      }).observe(feed, { childList: true });
    }
    var head = $('#chat-dialog .chat-head');
    if (head && !$('.wb-chat-mute', head)) {
      var m = el('button', 'icon-button wb-chat-mute'); m.type = 'button';
      var paint = function () {
        m.textContent = ''; m.appendChild(muted ? svg('M8.7 3A6 6 0 0 1 18 8c0 2.2.4 4 1 5.3|M17 17H3s3-2 3-9c0-.5.1-1 .2-1.500|M10.3 21a1.9 1.9 0 0 0 3.4 0|M2 2l20 20') : svg('M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9|M10.3 21a1.9 1.9 0 0 0 3.4 0'));
        var lab = muted ? T('Unmute chat alerts', 'Activar avisos del chat') : T('Mute chat alerts', 'Silenciar avisos del chat');
        m.setAttribute('aria-pressed', String(muted)); m.title = lab; m.setAttribute('aria-label', lab);
      };
      paint();
      m.addEventListener('click', function () { muted = !muted; put('wb.chat.muted', muted ? '1' : '0'); if (muted) unread = 0; paint(); dock(); });
      var close = $('button[aria-label^="Close"]', head); head.insertBefore(m, close || null);
    }
  }

  /* ---------- wallet: the last method used comes back as one click ---------- */
  function walletPane() { return $('#wb-wallet-pane-deposit'); }
  doc.addEventListener('click', function (e) {
    var pane = walletPane(), b = e.target.closest && e.target.closest('#wb-wallet-pane-deposit section button');
    if (!pane || !b || b.closest('.wb-wallet-last')) return;
    var label = b.textContent.trim(), sec = b.closest('section'), h = $('h4', sec);
    if (label) put('wb.wallet.last', JSON.stringify({ label: label, group: h ? h.textContent.trim() : '' }));
  }, true);
  function wallet() {
    var pane = walletPane(); if (!pane) return;
    var last; try { last = JSON.parse(get('wb.wallet.last')); } catch (e) {}
    var have = $(':scope>.wb-wallet-last', pane);
    var sections = $$(':scope>section:not(.wb-wallet-last)', pane); if (!sections.length) return;
    var orig = null;
    if (last) sections.forEach(function (s) { var h = $('h4', s); if (h && h.textContent.trim() === last.group) $$('button', s).forEach(function (b) { if (!orig && b.textContent.trim() === last.label) orig = b; }); });
    if (!orig) { if (have) have.remove(); return; }
    var key = last.group + '|' + last.label + '|' + (root.lang || '');
    if (have && have.getAttribute('data-key') === key) return;
    if (have) have.remove();
    var sec = sections[0].cloneNode(true); sec.classList.add('wb-wallet-last'); sec.setAttribute('data-key', key); sec.removeAttribute('aria-labelledby');
    var h = $('h4', sec); if (h) { h.removeAttribute('id'); h.textContent = T('Last used', 'Usado por última vez'); }
    var grid = h ? h.nextElementSibling : null;
    if (grid) { grid.textContent = ''; var c = orig.cloneNode(true); c.removeAttribute('id'); c.addEventListener('click', function (ev) { ev.preventDefault(); ev.stopPropagation(); orig.click(); }); grid.appendChild(c); }
    var top = $(':scope>.wb-wallet-top', pane); pane.insertBefore(sec, top ? top.nextSibling : pane.firstChild);
  }

  var queued = false;
  function mount() { shelves(); quick(); gamePage(); support(); dock(); wallet(); }
  new MutationObserver(function () { if (queued) return; queued = true; requestAnimationFrame(function () { queued = false; mount(); }); })
    .observe(doc.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['open', 'aria-expanded', 'lang'] });
  mount();
})();
