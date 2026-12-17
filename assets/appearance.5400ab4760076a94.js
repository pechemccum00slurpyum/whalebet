/* Color modes + the search shortcut hint. Loaded before the stylesheets so the saved mode applies on first paint. */
(function () {
  var KEY = 'wb.appearance.v2', root = document.documentElement;
  var MODES = [
    { id: 'classic', en: 'Classic', es: 'Clásico', swatch: '#23252e', bar: '#12141e' },
    { id: 'deep', en: 'Deep', es: 'Profundo', swatch: '#191b23', bar: '#0c0d16' },
    { id: 'abyss', en: 'Abyss', es: 'Abismo', swatch: '#0c121e', bar: '#03060c' }
  ];
  function find(id) { for (var i = 0; i < MODES.length; i++) if (MODES[i].id === id) return MODES[i]; return MODES[0]; }
  var current = 'deep';
  try { localStorage.removeItem(KEY); } catch (e) {}
  root.setAttribute('data-theme', current);

  function es() { return (root.lang || '').indexOf('es') === 0; }
  function label(m) { return es() ? m.es : m.en; }

  function paint() {
    var m = find(current), meta = document.querySelector('meta[name="theme-color"]');
    root.setAttribute('data-theme', current);
    if (meta) meta.setAttribute('content', m.bar);
    var boxes = document.querySelectorAll('.wb-appearance');
    for (var i = 0; i < boxes.length; i++) {
      var title = es() ? 'Apariencia' : 'Appearance';
      var head = boxes[i].querySelector('.wb-appearance-title');
      if (head.textContent !== title) { head.textContent = title; boxes[i].setAttribute('aria-label', title); }
      var buttons = boxes[i].querySelectorAll('button[data-mode]');
      for (var j = 0; j < buttons.length; j++) {
        var mode = find(buttons[j].getAttribute('data-mode')), on = mode.id === current;
        var text = buttons[j].lastChild;
        if (text.textContent !== label(mode)) text.textContent = label(mode);
        buttons[j].setAttribute('aria-pressed', String(on));
        buttons[j].title = title + ': ' + label(mode);
      }
    }
  }

  function choose(id) {
    current = find(id).id;
    try { localStorage.setItem(KEY, current); } catch (e) {}
    paint();
  }

  function control(place) {
    var box = document.createElement('div');
    box.className = 'wb-appearance wb-appearance-' + place;
    box.setAttribute('role', 'group');
    var title = document.createElement('span');
    title.className = 'wb-appearance-title';
    box.appendChild(title);
    var row = document.createElement('div');
    row.className = 'wb-appearance-options';
    MODES.forEach(function (m) {
      var b = document.createElement('button');
      b.type = 'button';
      b.setAttribute('data-mode', m.id);
      var dot = document.createElement('i');
      dot.style.background = 'linear-gradient(135deg,' + m.bar + ' 50%,' + m.swatch + ' 50%)';
      dot.setAttribute('aria-hidden', 'true');
      b.appendChild(dot);
      b.appendChild(document.createElement('span'));
      b.addEventListener('click', function () {
        /* In the collapsed rail only the active swatch shows, so a click moves to the next mode. */
        var collapsed = place === 'rail' && box.getBoundingClientRect().width < 120;
        var at = MODES.indexOf(find(current));
        choose(collapsed ? MODES[(at + 1) % MODES.length].id : m.id);
      });
      row.appendChild(b);
    });
    box.appendChild(row);
    return box;
  }

  var mac = /Mac|iPhone|iPad/.test(navigator.platform || '');

  function mount() {
    var added = false;
    function ensure(host, place, before) {
      return; /* v103: one theme (Deep), no picker */
      if (!host || host.querySelector(':scope > .wb-appearance')) return;
      host.insertBefore(control(place), before || null);
      added = true;
    }
    ensure(document.querySelector('#sidebar-nav > nav.side-links'), 'rail');
    var menu = document.querySelector('#menu-dialog');
    if (menu) ensure(menu, 'menu', menu.querySelector(':scope > nav.side-links'));
    ensure(document.querySelector('#profile-menu'), 'profile');
    var search = document.querySelector('.catalog-search-launch');
    if (search && !search.querySelector('.wb-kbd')) {
      var kbd = document.createElement('kbd');
      kbd.className = 'wb-kbd';
      kbd.setAttribute('aria-hidden', 'true');
      kbd.textContent = mac ? '⌘ K' : 'Ctrl K';
      search.appendChild(kbd);
    }
    if (added) paint();
  }

  window.addEventListener('storage', function (e) { if (e.key === KEY) { current = find(e.newValue).id; paint(); } });

  document.addEventListener('DOMContentLoaded', function () {
    var queued = false;
    new MutationObserver(function () {
      if (queued) return;
      queued = true;
      requestAnimationFrame(function () { queued = false; mount(); });
    }).observe(document.body, { childList: true, subtree: true });
    new MutationObserver(paint).observe(root, { attributes: true, attributeFilter: ['lang'] });
    mount();
  });
})();
