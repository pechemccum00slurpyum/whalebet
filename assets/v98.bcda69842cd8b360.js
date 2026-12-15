/* v98: page-level flags for CSS. These used to be `html:has(...)` and `body:has(...)` selectors, which made the browser
   re-style the whole page on every insert anywhere (50 to 100 ms each on the home page, several times a second). Flags only change when a panel opens. */
(function () {
  'use strict';
  var root = document.documentElement;
  var PANELS = 'dialog.wb-rewards[open],dialog.profile-menu[open],dialog.notification-dialog[open],dialog.search-dialog[open],dialog.menu-dialog[open],dialog.discovery-dialog[open]';
  function flag(el, name, on, val) {
    if (on) { if (el.getAttribute(name) !== val) el.setAttribute(name, val); }
    else if (el.hasAttribute(name)) el.removeAttribute(name);
  }
  function sync() {
    var b = document.body; if (!b) return;
    flag(root, 'data-wb-modal', !!document.querySelector('body>dialog:modal'), '');
    flag(b, 'data-wb-panel', !!document.querySelector(PANELS), '');
    var shell = document.querySelector('.app-shell');
    flag(b, 'data-wb-chat', !!shell && shell.getAttribute('data-chat-open') === 'true', 'true');
    var cat = document.querySelector('.app-shell .catalog');
    if (cat) flag(cat, 'data-wb-recent', !!cat.querySelector(':scope>.collections #recent-games li'), '');
  }
  var queued = false;
  function soon() { if (queued) return; queued = true; requestAnimationFrame(function () { queued = false; sync(); }); }
  function start() {
    sync();
    var mo = new MutationObserver(soon);
    mo.observe(root, { subtree: true, childList: true, attributes: true, attributeFilter: ['open', 'data-chat-open'] });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
