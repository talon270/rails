/* ============================================================================
   RAILS · CORE
   ----------------------------------------------------------------------------
   Everything the rest of the page is built on:

     · STORAGE   one namespaced localStorage object, `rails.v1`, with an integer
                 SCHEMA_VERSION and a migration chain. An unreadable value is
                 set aside under `rails.v1.corrupt`, never overwritten silently.
     · THEME     auto / light / dark, applied as data-theme on <html>
     · NOTICES   inline messages in place of modal dialogs
     · MODULES   Rails.module(name, fn) fills the <div data-mount="name"> already
                 in index.html, so a new module never edits the page
     · NAV       the section rail, built from each section's data-nav
     · SEARCH    Ctrl/Cmd K command menu over an index modules add to, plus
                 every element marked data-search
     · ROUTING   Rails.hashId(), the one reader of the #fragment; #deep-links open
                 the accordion that holds their target; Rails.closeOnBackdrop()
                 for every modal dialog

   Public namespace: window.Rails
   ========================================================================== */
(function () {
  "use strict";

  var STORAGE_KEY = "rails.v1";
  var CORRUPT_KEY = "rails.v1.corrupt";   // the raw text of a value we could not read
  var SCHEMA_VERSION = 1;
  var THEMES = ["auto", "light", "dark"];
  var MAX_RESULTS = 8;

  var Rails = window.Rails = { data: {}, SCHEMA_VERSION: SCHEMA_VERSION };

  /* ======================================================================
     1. STORAGE
     ====================================================================== */
  function defaultState() {
    var now = new Date().toISOString();
    return {
      version: SCHEMA_VERSION,
      meta: { createdAt: now, updatedAt: now },
      settings: { theme: "auto" },
      quiz: {}                        // slice 7: card id -> { right, wrong }
    };
  }

  // MIGRATIONS[n] upgrades a version-n state to n+1. Add the step in the same
  // change that bumps SCHEMA_VERSION.
  var MIGRATIONS = {};

  function migrate(s) {
    while (s.version < SCHEMA_VERSION) {
      var step = MIGRATIONS[s.version];
      if (!step) throw new Error("no migration from version " + s.version);
      s = step(s);
    }
    return s;
  }

  function withDefaults(s) {
    var d = defaultState();
    s.meta = Object.assign(d.meta, s.meta);
    s.settings = Object.assign(d.settings, s.settings);
    if (THEMES.indexOf(s.settings.theme) < 0) s.settings.theme = "auto";
    s.quiz = s.quiz && typeof s.quiz === "object" ? s.quiz : {};
    return s;
  }

  var state = null;
  var storageOk = true;
  var pendingNotices = [];

  function load() {
    var raw = null;
    try {
      raw = localStorage.getItem(STORAGE_KEY);
    } catch (e) {
      storageOk = false;
      pendingNotices.push({ kind: "warn", text: "This browser is blocking storage, so your settings and quiz progress will not be kept after you close the page." });
      return defaultState();
    }
    if (raw === null) return defaultState();

    try {
      var s = JSON.parse(raw);
      if (!s || typeof s !== "object" || typeof s.version !== "number") throw new Error("not a state object");
      if (s.version > SCHEMA_VERSION) throw new Error("saved by a newer version (" + s.version + ")");
      return withDefaults(migrate(s));
    } catch (err) {
      try { localStorage.setItem(CORRUPT_KEY, raw); } catch (e2) { /* nothing more to do */ }
      pendingNotices.push({ kind: "warn", text: "Your saved settings could not be read (" + err.message + "), so the page started from defaults. The unreadable text is kept in this browser under " + CORRUPT_KEY + "." });
      return defaultState();
    }
  }

  var saveWarned = false;
  function save() {
    state.meta.updatedAt = new Date().toISOString();
    if (!storageOk) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      storageOk = false;
      if (!saveWarned) { saveWarned = true; Rails.notice("Saving failed, so changes from now on will be lost on reload.", { kind: "warn" }); }
    }
  }

  Rails.state = function () { return state; };
  Rails.save = save;

  /* ======================================================================
     2. NOTICES
     ====================================================================== */
  Rails.notice = function (text, opts) {
    opts = opts || {};
    var box = document.getElementById("notices");
    var n = document.createElement("div");
    n.className = "notice " + (opts.kind || "info");
    var p = document.createElement("p");
    p.textContent = text;
    var b = document.createElement("button");
    b.type = "button";
    b.className = "btn small";
    b.textContent = "Dismiss";
    b.addEventListener("click", function () { n.remove(); });
    n.append(p, b);
    box.append(n);
    return n;
  };

  /* ======================================================================
     3. THEME
     ====================================================================== */
  function applyTheme() {
    var t = state.settings.theme;
    if (t === "auto") document.documentElement.removeAttribute("data-theme");
    else document.documentElement.setAttribute("data-theme", t);
    var btn = document.getElementById("btn-theme");
    if (btn) btn.textContent = "Theme: " + t;
  }

  function cycleTheme() {
    var i = THEMES.indexOf(state.settings.theme);
    state.settings.theme = THEMES[(i + 1) % THEMES.length];
    save();
    applyTheme();
  }

  /* ======================================================================
     4. MODULES
     ====================================================================== */
  var modules = [];
  Rails.module = function (name, fn) { modules.push({ name: name, fn: fn }); };

  function mountModules() {
    modules.forEach(function (m) {
      var el = document.querySelector('[data-mount="' + m.name + '"]');
      if (!el) { Rails.notice("Module " + m.name + " has no mount point in index.html.", { kind: "warn" }); return; }
      try {
        m.fn(el);
      } catch (e) {
        // A broken module must not take the rest of the page down with it.
        el.textContent = "";
        var p = document.createElement("p");
        p.className = "todo";
        p.textContent = "This module failed to start: " + e.message;
        el.append(p);
      }
    });
  }

  /* ======================================================================
     5. NAV
     ====================================================================== */
  function buildRail() {
    var list = document.getElementById("rail-list");
    // network.html has no section rail: the map is the whole page (PLAN-network.md A1).
    if (!list) return;
    document.querySelectorAll("section[data-nav]").forEach(function (sec) {
      var li = document.createElement("li");
      var a = document.createElement("a");
      a.href = "#" + sec.id;
      a.textContent = sec.getAttribute("data-nav");
      a.setAttribute("data-for", sec.id);
      // A tool (the sections numbered with a play mark) gets a round stop on the route line.
      var num = sec.querySelector("h2 .num");
      if (num && !/\d/.test(num.textContent)) a.className = "tool";
      li.append(a);
      list.append(li);
      Rails.search.add([{ label: sec.getAttribute("data-nav"), hint: "Section", hash: sec.id }]);
    });
    // A row in a plain-HTML table joins the index by carrying data-search and an id,
    // so a station class is as findable as a catalogue card.
    document.querySelectorAll("[data-search][id]").forEach(function (el) {
      var sec = el.closest("section[data-nav]");
      Rails.search.add([{ label: el.getAttribute("data-search"), hint: sec ? sec.getAttribute("data-nav") : "", hash: el.id }]);
    });

    labelTables();

    if (!("IntersectionObserver" in window)) return;
    var links = {};
    list.querySelectorAll("a").forEach(function (a) { links[a.getAttribute("data-for")] = a; });
    // The band is the top fifth of the viewport: the section crossing it is "current".
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        Object.keys(links).forEach(function (id) { links[id].removeAttribute("aria-current"); });
        links[e.target.id].setAttribute("aria-current", "true");
      });
    }, { rootMargin: "0px 0px -80% 0px" });
    document.querySelectorAll("section[data-nav]").forEach(function (s) { io.observe(s); });
  }

  // Below 860 px a reference table stacks each row into lines (rails.css section 7),
  // so each cell needs its column's name, as the roster tables already carry.
  function labelTables() {
    document.querySelectorAll(".table-wrap table.ref").forEach(function (t) {
      var heads = [].map.call(t.querySelectorAll("thead th"), function (th) { return th.textContent.trim(); });
      if (!heads.length) return;
      t.querySelectorAll("tbody tr").forEach(function (tr) {
        [].forEach.call(tr.children, function (cell, i) { if (heads[i]) cell.setAttribute("data-label", heads[i]); });
      });
    });
  }

  /* ======================================================================
     6. ROUTING
     ====================================================================== */
  // Every module reads the #fragment through this. A malformed escape ("#%") makes
  // decodeURIComponent throw, and the throw stopped both pages loading; the raw
  // text comes back instead, and it matches no id.
  // A click on a modal dialog's backdrop closes it. A click on the dialog's own
  // padding also targets the dialog, so the test is the box, not the target.
  Rails.closeOnBackdrop = function (dlg) {
    dlg.addEventListener("click", function (e) {
      var r = dlg.getBoundingClientRect();
      if (e.target === dlg && (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom)) dlg.close();
    });
  };

  Rails.hashId = function () {
    var raw = location.hash.slice(1);
    try { return decodeURIComponent(raw); } catch (e) { return raw; }
  };

  function goToHash() {
    var id = Rails.hashId();
    if (!id) return;
    var el = document.getElementById(id);
    if (!el) return;
    if (el.tagName === "DETAILS") el.open = true;
    for (var p = el.parentElement; p; p = p.parentElement) if (p.tagName === "DETAILS") p.open = true;
    el.scrollIntoView();
  }

  /* ======================================================================
     7. SEARCH
     ====================================================================== */
  var index = [];
  Rails.search = { add: function (items) { index = index.concat(items); } };

  function query(q) {
    var words = q.toLowerCase().split(/\s+/).filter(Boolean);
    // Nothing typed: every section, so the menu doubles as the phone's section list.
    if (!words.length) return index.filter(function (it) { return it.hint === "Section" || it.href; });
    return index.map(function (it) {
      var hay = (it.label + " " + (it.hint || "")).toLowerCase();
      if (!words.every(function (w) { return hay.indexOf(w) >= 0; })) return null;
      return { it: it, score: it.label.toLowerCase().indexOf(words[0]) === 0 ? 0 : 1 };
    }).filter(Boolean).sort(function (a, b) { return a.score - b.score; })
      .slice(0, MAX_RESULTS).map(function (r) { return r.it; });
  }

  function wireSearch() {
    var dlg = document.getElementById("cmd");
    var input = document.getElementById("cmd-input");
    var list = document.getElementById("cmd-list");
    var results = [], active = 0;

    function draw() {
      results = query(input.value);
      active = Math.min(active, Math.max(results.length - 1, 0));
      list.textContent = "";
      list.classList.toggle("all", !input.value.trim());
      if (!results.length) {
        var none = document.createElement("li");
        none.className = "cmd-none";
        none.textContent = "Nothing matches “" + input.value + "”.";
        list.append(none);
        return;
      }
      results.forEach(function (r, i) {
        var li = document.createElement("li");
        li.setAttribute("role", "option");
        if (i === active) li.setAttribute("aria-selected", "true");
        var a = document.createElement("a");
        a.href = r.href || "#" + r.hash;   // href: another page, as in "The network map"
        a.textContent = r.label;
        var h = document.createElement("span");
        h.className = "tag";
        h.textContent = r.hint || "";
        a.append(h);
        a.addEventListener("click", function () { dlg.close(); same(r); });
        li.append(a);
        list.append(li);
      });
    }

    // Choosing the entry whose hash is current already changes no URL, so no
    // hashchange fires and the choice did nothing; send one, so it acts again.
    function same(r) {
      if (r.href || Rails.hashId() !== r.hash) return false;
      window.dispatchEvent(new HashChangeEvent("hashchange"));
      return true;
    }

    function open() {
      input.value = "";
      active = 0;
      draw();
      if (!dlg.open) dlg.showModal();
      input.focus();
    }

    document.getElementById("btn-search").addEventListener("click", open);
    var sections = document.getElementById("btn-sections");   // index.html only
    if (sections) sections.addEventListener("click", open);
    document.addEventListener("keydown", function (e) {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") { e.preventDefault(); open(); }
    });
    input.addEventListener("input", function () { active = 0; draw(); });
    input.addEventListener("keydown", function (e) {
      if (e.key === "ArrowDown") { e.preventDefault(); active = Math.min(active + 1, results.length - 1); draw(); }
      else if (e.key === "ArrowUp") { e.preventDefault(); active = Math.max(active - 1, 0); draw(); }
      // A search field clears itself on the first Esc and only the second closes the
      // dialog; closing on the first is what a command menu is expected to do.
      else if (e.key === "Escape") { e.preventDefault(); dlg.close(); }
      else if (e.key === "Enter" && results[active]) {
        e.preventDefault();
        dlg.close();
        if (results[active].href) location.href = results[active].href;
        else if (!same(results[active])) location.hash = results[active].hash;
      }
    });
    Rails.closeOnBackdrop(dlg);
  }

  /* ======================================================================
     BOOT
     ====================================================================== */
  document.addEventListener("DOMContentLoaded", function () {
    state = load();
    applyTheme();
    pendingNotices.forEach(function (n) { Rails.notice(n.text, { kind: n.kind }); });
    document.getElementById("btn-theme").addEventListener("click", cycleTheme);
    buildRail();
    mountModules();
    wireSearch();
    window.addEventListener("hashchange", goToHash);
    goToHash();
    Rails.ready = true;
  });
})();
