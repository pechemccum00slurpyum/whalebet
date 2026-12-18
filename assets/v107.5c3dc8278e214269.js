/* v107: the sign-in banner (and any later slot) comes from the server's banner list when it is present */
(function () {
  'use strict';
  var B = window.WB_BANNERS; if (!B || !B['auth.side'] || !B['auth.side'][0]) return;
  var im = B['auth.side'][0].image || {}, mq = window.matchMedia ? window.matchMedia('(max-width:1000px)') : null;
  function apply() { var u = (mq && mq.matches && im.tablet) || im.desktop; if (u) document.documentElement.style.setProperty('--w7-img', 'url("' + String(u).replace(/["\\()\s]/g, encodeURIComponent) + '")'); }
  apply(); if (mq && mq.addEventListener) mq.addEventListener('change', apply);
})();
