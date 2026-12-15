/* v97: vault balances (funds moved out of the wallet). Loaded before the app so the header balance can follow it. */
(function () {
  'use strict';
  var KEY = 'wb.vault.v1';
  function read() { try { var o = JSON.parse(localStorage.getItem(KEY) || 'null'); if (o && o.v && typeof o.v === 'object' && Array.isArray(o.h)) return o; } catch (e) {} return { v: {}, h: [] }; }
  function write(o) { try { localStorage.setItem(KEY, JSON.stringify(o)); } catch (e) {} }
  function r8(n) { return Math.round(n * 1e8) / 1e8; }
  var V = {
    amount: function (c) { return +read().v[c] || 0; },
    /* amount in the app's integer unit (1e-8), for the header balance */
    units: function (c) { var a = V.amount(c); return a > 0 && typeof BigInt === 'function' ? BigInt(Math.round(a * 1e8)) : 0; },
    history: function () { return read().h; },
    coins: function () { var v = read().v; return Object.keys(v).filter(function (k) { return v[k] > 0; }); },
    /* dir 'in' = wallet → vault (limited by `avail`), 'out' = vault → wallet */
    move: function (dir, coin, amt, avail) {
      if (!(amt > 0)) return { error: 'amount' };
      var o = read(), held = +o.v[coin] || 0, limit = dir === 'in' ? avail : held;
      if (amt > limit + 1e-9) return { error: 'limit' };
      amt = Math.min(amt, limit); amt = r8(amt);
      var next = r8(held + (dir === 'in' ? amt : -amt)); if (next > 0) o.v[coin] = next; else delete o.v[coin];
      o.h.unshift({ t: Date.now(), d: dir, c: coin, a: amt }); if (o.h.length > 30) o.h.length = 30;
      write(o);
      window.dispatchEvent(new Event('wb:wallet-transfer')); window.dispatchEvent(new CustomEvent('wb:vault'));
      return { ok: true, amount: amt };
    }
  };
  window.wbVault = V;
  window.addEventListener('storage', function (e) { if (e.key === KEY) window.dispatchEvent(new Event('wb:wallet-transfer')); });
})();
