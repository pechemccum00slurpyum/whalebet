/* v104: designed 404 page inside the site layout (shell from any content page, this block appended to <main>) */
(function () {
  'use strict';
  var doc = document, root = doc.documentElement;
  if (!root.hasAttribute('data-w2-404')) return;
  function el(t, c, x) { var e = doc.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; }
  function link(c, href, x) { var a = el('a', c, x); a.href = href; return a; }
  var SECTIONS = [['Casino', 'Slots, live tables and fast games', 'casino.html'], ['Sports', 'Live odds, schedule and results', 'sports.html'], ['Promotions', 'Bonuses and offers you can claim', 'bonuses.html'], ['VIP Club', 'Ranks, rewards and cashback', 'vip-club.html']];
  var GAMES = [['evolution-crazytime', 'Crazy Time', 'Evolution'], ['pgsoft-FortuneRabbit', 'Fortune Rabbit', 'PG Soft'], ['inout-ChickenRoad2', 'Chicken Road 2', 'InOut'], ['evolution-vip_roulette', 'VIP Roulette', 'Evolution'], ['evolution-IceFishing', 'Ice Fishing', 'Evolution'], ['evolution-poker', 'Poker', 'Evolution']];
  function searchOpen() {
    var s = [].slice.call(doc.querySelectorAll('aside.sidebar a, aside.sidebar button, .bottom-nav a, .bottom-nav button')).filter(function (e) { return /^search/i.test(e.textContent.trim()); })[0];
    if (s) s.click(); else location.href = 'casino.html';
  }
  function build() {
    var s = el('section', 'w2-nf'), hero = el('div', 'w2-nf-hero');
    var digits = el('div', 'w2-nf-digits'); digits.setAttribute('aria-hidden', 'true');
    var o = el('span', 'o'), im = el('img'); im.src = 'assets/whale.svg'; im.alt = ''; o.appendChild(im);
    digits.appendChild(el('span', null, '4')); digits.appendChild(o); digits.appendChild(el('span', null, '4'));
    hero.appendChild(digits);
    hero.appendChild(el('h1', null, 'This page took a dive'));
    hero.appendChild(el('p', null, 'We could not find what you were looking for. The link may be old or mistyped, or the page has moved.'));
    var acts = el('div', 'w2-nf-acts');
    acts.appendChild(link('w2-btn', 'index.html', 'Back to lobby'));
    var sb = el('button', 'w2-btn quiet', 'Search games'); sb.type = 'button'; sb.addEventListener('click', searchOpen); acts.appendChild(sb);
    acts.appendChild(link('w2-btn quiet', 'support.html', 'Contact support'));
    hero.appendChild(acts);
    var path = location.pathname.replace(/^.*\//, '') ; if (path && !/^404(\.html)?$/.test(path)) { var c = el('code', 'w2-nf-path', location.pathname); hero.appendChild(c); }
    s.appendChild(hero);
    var h = el('h2', null, 'Where to next'); s.appendChild(h);
    var grid = el('div', 'w2-nf-grid');
    SECTIONS.forEach(function (x) { var a = link('w2-nf-card', x[2]); a.appendChild(el('strong', null, x[0])); a.appendChild(el('span', null, x[1])); a.appendChild(el('i')); grid.appendChild(a); });
    s.appendChild(grid);
    s.appendChild(el('h2', null, 'Popular games'));
    var ul = el('ul', 'w2-nf-games');
    GAMES.forEach(function (g) { var li = el('li'), a = link(null, 'game.html?title=' + g[0]), im2 = el('img'); im2.src = 'assets/' + g[0] + '.webp'; im2.alt = ''; im2.loading = 'lazy'; a.appendChild(im2); a.appendChild(el('strong', null, g[1])); a.appendChild(el('small', null, g[2])); li.appendChild(a); ul.appendChild(li); });
    s.appendChild(ul);
    return s;
  }
  var busy = false;
  function ensure() {
    if (busy) return; var m = doc.querySelector('main#main'); if (!m || m.querySelector(':scope > .w2-nf')) return;
    busy = true; m.appendChild(build()); busy = false;
  }
  ensure();
  new MutationObserver(ensure).observe(doc.documentElement, { childList: true, subtree: true });
})();
