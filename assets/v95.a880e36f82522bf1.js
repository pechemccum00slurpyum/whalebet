/* v95: hide zero balances in the header balance list */
(function () {
  'use strict';
  var doc = document;
  function es() { return (doc.documentElement.lang || '').indexOf('es') === 0; }
  function get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function put(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  function sync() {
    var pops = doc.querySelectorAll('.wallet-popover');
    for (var i = 0; i < pops.length; i++) {
      var pop = pops[i], list = pop.querySelector('.wallet-list[aria-label="Local currency balances"]'), have = pop.querySelector(':scope>.wb-zero');
      if (!list) { if (have) have.remove(); continue; }
      var on = get('wb.wallet.hidezero') !== '0';
      if (pop.getAttribute('data-hide-zero') !== String(on)) pop.setAttribute('data-hide-zero', String(on));
      if (have) { var sw = have.querySelector('button'); if (sw && sw.getAttribute('aria-checked') !== String(on)) sw.setAttribute('aria-checked', String(on)); continue; }
      var row = doc.createElement('div'); row.className = 'wb-zero';
      var t = doc.createElement('span'); t.textContent = es() ? 'Ocultar saldos en cero' : 'Hide zero balances';
      var b = doc.createElement('button'); b.type = 'button'; b.className = 'cx-toggle'; b.setAttribute('role', 'switch'); b.setAttribute('aria-checked', String(on)); b.setAttribute('aria-label', t.textContent); b.appendChild(doc.createElement('i'));
      (function (pop, b) { b.addEventListener('click', function (e) { e.preventDefault(); e.stopPropagation(); var next = b.getAttribute('aria-checked') !== 'true'; put('wb.wallet.hidezero', next ? '1' : '0'); b.setAttribute('aria-checked', String(next)); pop.setAttribute('data-hide-zero', String(next)); }); })(pop, b);
      row.appendChild(t); row.appendChild(b); list.parentNode.insertBefore(row, list);
    }
  }
  var queued = false;
  new MutationObserver(function () { if (queued) return; queued = true; requestAnimationFrame(function () { queued = false; sync(); }); }).observe(doc.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['open'] });
  sync();
})();
