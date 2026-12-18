/* v96: fiat currency dropdown in the header "Wallet settings" */
(function () {
  'use strict';
  var doc = document, F = window.wbFiat; if (!F) return;
  function es() { return (doc.documentElement.lang || '').indexOf('es') === 0; }
  function T(en, sp) { return es() ? sp : en; }
  function el(tag, cls, text) { var e = doc.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
  var NS = 'http://www.w3.org/2000/svg';
  function svg(d, cls) { var s = doc.createElementNS(NS, 'svg'); s.setAttribute('viewBox', '0 0 24 24'); s.setAttribute('width', '16'); s.setAttribute('height', '16'); s.setAttribute('fill', 'none'); s.setAttribute('stroke', 'currentColor'); s.setAttribute('stroke-width', '2'); s.setAttribute('stroke-linecap', 'round'); s.setAttribute('stroke-linejoin', 'round'); s.setAttribute('aria-hidden', 'true'); if (cls) s.setAttribute('class', cls); var p = doc.createElementNS(NS, 'path'); p.setAttribute('d', d); s.appendChild(p); return s; }
  var CHEV = 'm6 9 6 6 6-6', TICK = 'M20 6 9 17l-5-5';
  function symEl(e) { var f = window.wbFlags && window.wbFlags.el(e[0]); return f || el('span', 'wb-fiat-sym', e[1]); }
  function build() {
    var box = el('div', 'wb-fiat'), open = false;
    var label = el('p', 'wb-fiat-label', T('Fiat currency', 'Moneda'));
    var btn = el('button', 'wb-fiat-btn'); btn.type = 'button'; btn.setAttribute('aria-haspopup', 'listbox'); btn.setAttribute('aria-expanded', 'false');
    var list = el('ul', 'wb-fiat-list'); list.setAttribute('role', 'listbox'); list.hidden = true; list.setAttribute('aria-label', T('Fiat currency', 'Moneda'));
    function paintBtn() {
      btn.textContent = '';
      if (!F.has()) {
        var ph = el('span', 'wb-fiat-name'); ph.appendChild(el('strong', null, T('Select currency', 'Elegir moneda')));
        btn.setAttribute('data-empty', 'true'); btn.appendChild(ph); btn.appendChild(svg(CHEV, 'wb-fiat-chev')); return;
      }
      btn.removeAttribute('data-empty');
      var e = F.entry(), sym = symEl(e), name = el('span', 'wb-fiat-name'); name.appendChild(el('strong', null, e[0])); name.appendChild(el('small', null, e[2]));
      btn.appendChild(sym); btn.appendChild(name); btn.appendChild(svg(CHEV, 'wb-fiat-chev'));
    }
    function paintList() {
      list.textContent = '';
      F.list.forEach(function (e) {
        var li = el('li'), b = el('button', 'wb-fiat-opt'); b.type = 'button'; b.setAttribute('role', 'option'); b.setAttribute('aria-selected', String(e[0] === F.code));
        var name = el('span', 'wb-fiat-name'); name.appendChild(el('strong', null, e[0])); name.appendChild(el('small', null, e[2]));
        b.appendChild(symEl(e)); b.appendChild(name); b.appendChild(e[0] === F.code ? svg(TICK, 'wb-fiat-tick') : el('span', 'wb-fiat-tick'));
        b.addEventListener('click', function (ev) { ev.preventDefault(); ev.stopPropagation(); F.set(e[0]); toggle(false); paintBtn(); btn.focus({ preventScroll: true }); showEquivalent(); });
        li.appendChild(b); list.appendChild(li);
      });
    }
    function toggle(v) {
      open = v; list.hidden = !v; btn.setAttribute('aria-expanded', String(v)); box.setAttribute('data-open', String(v));
      if (v) { paintList(); var sel = list.querySelector('[aria-selected=true]'); if (sel) list.scrollTop = Math.max(0, sel.getBoundingClientRect().top - list.getBoundingClientRect().top + list.scrollTop - 60); }
    }
    btn.addEventListener('click', function (e) { e.preventDefault(); e.stopPropagation(); toggle(!open); });
    box.addEventListener('keydown', function (e) {
      if (!open || (e.key !== 'ArrowDown' && e.key !== 'ArrowUp')) return;
      var opts = [].slice.call(list.querySelectorAll('.wb-fiat-opt')), i = opts.indexOf(doc.activeElement);
      e.preventDefault(); (opts[(i + (e.key === 'ArrowDown' ? 1 : -1) + opts.length) % opts.length] || opts[0]).focus({ preventScroll: false });
    });
    paintBtn(); box.appendChild(label); box.appendChild(btn); box.appendChild(list); return box;
  }
  /* choosing a currency also switches the balance display to it */
  function showEquivalent() { setTimeout(function () { var u = doc.querySelector('.wallet-display-choice[data-display=usd]'); if (u && u.getAttribute('aria-pressed') !== 'true') u.click(); }, 0); }
  /* with nothing chosen, "Fiat equivalent" opens the dropdown instead of switching */
  doc.addEventListener('click', function (e) {
    var t = e.target.closest && e.target.closest('.wallet-display-choice[data-display=usd]');
    if (!t || F.has()) return;
    e.preventDefault(); e.stopPropagation();
    var b = doc.querySelector('.wb-fiat-btn'); if (b && b.getAttribute('aria-expanded') !== 'true') b.click();
  }, true);
  /* choosing Crypto drops the currency, so nothing stays preselected for next time */
  doc.addEventListener('click', function (e) {
    var t = e.target.closest && e.target.closest('.wallet-display-choice[data-display=native]');
    if (!t || !F.has()) return;
    setTimeout(function () { F.clear(); var x = doc.querySelectorAll('.wallet-settings-body>.wb-fiat'); for (var i = 0; i < x.length; i++) x[i].remove(); }, 0);
  }, true);
  function sync() {
    var bodies = doc.querySelectorAll('.wallet-settings-body');
    for (var i = 0; i < bodies.length; i++) {
      var b = bodies[i]; if (b.querySelector(':scope>.wb-fiat')) continue;
      b.insertBefore(build(), b.firstChild);
    }
  }
  var queued = false;
  new MutationObserver(function () { if (queued) return; queued = true; requestAnimationFrame(function () { queued = false; sync(); }); }).observe(doc.body, { childList: true, subtree: true });
  sync();
})();
