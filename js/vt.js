/* A cross-fade between index.html and network.html (PLAN-network.md A8).
   Served from a web server it runs. From file:// Chromium aborts it and logs an
   error on every page change, so the pages opt in only when served. Loaded in <head>, because
   the opt-in must exist before the first render or the new page skips it.
   Off under reduced motion. */
(function () {
  "use strict";
  if (location.protocol === "file:") return;
  var st = document.createElement("style");
  st.textContent = "@media (prefers-reduced-motion: no-preference) { @view-transition { navigation: auto; } }";
  document.head.append(st);
})();
