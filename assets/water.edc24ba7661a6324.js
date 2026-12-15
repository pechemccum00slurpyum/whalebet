/* v91 water: three soft swells and slow bubbles inside the VIP panels. Decorative only. */
(function () {
  var doc = document, live = /(^|\.)whalebet\.(com|gg)$/i.test(location.hostname);
  if (live) doc.documentElement.classList.add('wb-live-site');
  var PLACES = [['.wb-vip-hero', 'wb-sea-hero', 12], ['.wb-detail', 'wb-sea-detail', 6], ['.wb-vip-intro', 'wb-sea-club', 7], ['.wb-levelup-stage', 'wb-sea-level', 0]];
  function sea(cls, bubbles) {
    var box = doc.createElement('div'); box.className = 'wb-sea ' + cls; box.setAttribute('aria-hidden', 'true');
    for (var i = 0; i < 3; i++) box.appendChild(doc.createElement('i'));
    for (var k = 0; k < bubbles; k++) {
      var b = doc.createElement('u');
      b.style.cssText = '--x:' + ((k * 31 + 7) % 94) + '%;--s:' + (4 + k % 4 * 2) + 'px;--t:' + (7 + k % 5 * 1.4) + 's;--d:' + (-k * 1.7).toFixed(1) + 's';
      box.appendChild(b);
    }
    return box;
  }
  function mount() {
    PLACES.forEach(function (p) {
      Array.prototype.forEach.call(doc.querySelectorAll(p[0]), function (host) {
        if (!host.querySelector(':scope>.wb-sea')) host.insertBefore(sea(p[1], p[2]), host.firstChild);
      });
    });
  }
  var queued = false;
  new MutationObserver(function () { if (queued) return; queued = true; requestAnimationFrame(function () { queued = false; mount(); }); })
    .observe(doc.body, { childList: true, subtree: true });
  mount();
})();
