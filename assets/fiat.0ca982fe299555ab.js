/* v96: display currency (fiat equivalent). Loaded before the app so every balance can follow it. */
(function () {
  'use strict';
  var KEY = 'wb.wallet.fiat';
  /* code, symbol, name, units per 1 USD (fixed estimates; a rates feed replaces these) */
  var LIST = [['USD', '$', 'US dollar', 1], ['EUR', '€', 'Euro', 0.92], ['GBP', '£', 'British pound', 0.79], ['CAD', 'C$', 'Canadian dollar', 1.37], ['AUD', 'A$', 'Australian dollar', 1.52], ['BRL', 'R$', 'Brazilian real', 5.05], ['TRY', '₺', 'Turkish lira', 34.2], ['INR', '₹', 'Indian rupee', 83.5], ['NGN', '₦', 'Nigerian naira', 1540]];
  function read() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function find(c) { for (var i = 0; i < LIST.length; i++) if (LIST[i][0] === c) return LIST[i]; return null; }
  function has() { return !!find(read()); }
  /* nothing is preselected: until the player picks a currency, amounts keep their USD base and the dropdown is empty */
  function cur() { return find(read()) || LIST[0]; }
  function group(n) { return n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }); }
  var F = {
    list: LIST,
    has: has,
    entry: cur,
    find: find,
    rate: function (c) { var e = find(c); return e ? e[3] : NaN; },
    /* an amount in USD → text in the chosen currency, or in `code` when given */
    fmt: function (usd, code) { var e = (code && find(code)) || cur(), v = usd * e[3]; return (v < 0 ? '-' : '') + e[1] + group(Math.abs(v)); },
    /* "$1,234.56" (what the app prints) → text in the chosen currency */
    conv: function (s) { var n = parseFloat(String(s).replace(/[^0-9.\-]/g, '')); return isFinite(n) ? F.fmt(n) : s; },
    set: function (c) {
      if (!find(c)) return;
      try { localStorage.setItem(KEY, c); } catch (e) {}
      window.dispatchEvent(new CustomEvent('wb:fiat', { detail: c }));
      window.dispatchEvent(new Event('wb:wallet-transfer'));
    }
  };
  Object.defineProperty(F, 'code', { get: function () { return has() ? cur()[0] : 'Fiat'; } });
  window.wbFiat = F;
  window.addEventListener('storage', function (e) { if (e.key === KEY) window.dispatchEvent(new Event('wb:wallet-transfer')); });
})();
