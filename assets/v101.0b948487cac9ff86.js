/* v101: marks the chat while its language list is open, so the CSS can dim the messages behind it */
(function () {
  function mark(t) {
    var p = t.closest && (t.closest('.chat-panel') || t.closest('.royal-chat'));
    if (p) p.classList.toggle('wb-lang-open', t.getAttribute('aria-expanded') === 'true');
  }
  new MutationObserver(function (list) {
    for (var i = 0; i < list.length; i++) { var t = list[i].target; if (t.classList && t.classList.contains('chat-room-trigger')) mark(t); }
  }).observe(document.documentElement, { attributes: true, subtree: true, attributeFilter: ['aria-expanded'] });
})();
