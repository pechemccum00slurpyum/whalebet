/* v90: sections below the fold arrive as they scroll into view, and perk ticks draw when first seen.
   Nothing is hidden unless the browser can reveal it again. */
(function () {
  if (!window.IntersectionObserver || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var SEL = '.stage .catalog>section,.stage .shelf,.stage>main>section.bet-activity,.wb-vip>.wb-card,.wb-page>.wb-card,.wb-page>.wb-offers,footer';
  var seen = new WeakSet();
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('wb-seen'); io.unobserve(e.target); setTimeout(function () { e.target.classList.remove('wb-reveal'); }, 1300); } });
  }, { rootMargin: '0px 0px -6% 0px' });
  function scan() {
    document.querySelectorAll(SEL).forEach(function (n) {
      if (seen.has(n)) return; seen.add(n);
      if (n.getBoundingClientRect().top < innerHeight * .96) { n.classList.add('wb-seen'); return; }
      n.classList.add('wb-reveal'); io.observe(n);
    });
  }
  var queued = false;
  new MutationObserver(function () { if (queued) return; queued = true; requestAnimationFrame(function () { queued = false; scan(); }); }).observe(document.body, { childList: true, subtree: true });
  scan();
  addEventListener('beforeprint', function () { document.querySelectorAll('.wb-reveal').forEach(function (n) { n.classList.remove('wb-reveal'); }); });
})();
