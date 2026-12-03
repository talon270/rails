/* ============================================================================
   RAILS · ROSTERS
   ----------------------------------------------------------------------------
   The two long lists the page carries as data, each filling its own mount:

     · LOCOS     #locos: every class in Wikipedia's "Locomotives of India"
                 tables, the standard steam classes it lists, and the classes it
                 names only in prose (Rails.data.locos.roster, .steam, .prose)
     · BODIES    #bodies: every body in Rails.data.bodies, one table per group,
                 then the historic railway companies as a closed list

   Shared by both:
     · CHIPS     one row per facet (group, and status for locos); a row shows
                 when it matches every facet and the text filter
     · ROWS      <tr id="loco-…"> / <tr id="body-…">, so a #deep-link lands on a
                 row; a link to a row the filters hide clears the filters first
     · STACKING  below 860 px each row becomes a stack of labelled lines, so no
                 table ever scrolls inside a frame (rules/ui.md: no secondary
                 scroll bars)
     · SOURCES   every row names its research.md row; a group's caption names
                 its source, and any row that is not primary carries its tag
     · SEARCH    every row goes into the Ctrl K index

   Public namespace: window.Rails
   ========================================================================== */
(function () {
  "use strict";

  var ANY = "All";

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text !== undefined && text !== null) n.textContent = text;
    return n;
  }

  function tag(text, cls) { return el("span", "tag" + (cls ? " " + cls : ""), text); }

  // The tag a conf value earns, as the reference sections print it.
  function confTag(conf) {
    if (conf === "primary") return tag("primary");
    if (conf === "UNSOURCED" || conf === "UNCONFIRMED") return tag(conf.toLowerCase(), "hazard");
    return tag(conf || "secondary", "gold");
  }

  function slug(text) {
    return String(text).replace(/[^A-Za-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
  }

  function sourceTitle(id) {
    var s = (Rails.data.sources || {})[id];
    return s ? s.title : id;
  }

  /* ======================================================================
     1. ONE ROSTER
     cfg: {
       name, intro: [nodes], facets: [{ label, of(item) }],
       groups: [{ label, caption: [nodes], columns: [{ h, get(item) -> string|node, n }],
                  items, idOf(item), search(item) -> { label, hint } }],
       list: optional { label, summary, items: [string], idOf(name), note: [nodes] }
     }
     ====================================================================== */
  function roster(mount, cfg) {
    mount.textContent = "";
    (cfg.intro || []).forEach(function (n) { mount.append(n); });

    var rows = [];          // { tr, item, text, facets: [value per facet] }
    var tables = [];        // { wrap, rows }
    var active = cfg.facets.map(function () { return ANY; });

    var bar = el("div", "roster-bar");
    var chipRows = cfg.facets.map(function (f, fi) {
      var box = el("div", "chips");
      box.setAttribute("role", "group");
      box.setAttribute("aria-label", "Filter by " + f.label.toLowerCase());
      var values = [];
      cfg.groups.forEach(function (g) {
        g.items.forEach(function (it) { var v = f.of(it); if (values.indexOf(v) < 0) values.push(v); });
      });
      [ANY].concat(values).forEach(function (v) {
        var n = v === ANY ? null : 0;
        if (n !== null) cfg.groups.forEach(function (g) { g.items.forEach(function (it) { if (f.of(it) === v) n++; }); });
        var b = el("button", "chip", (v === ANY ? f.anyLabel || ANY : v) + (n === null ? "" : " (" + n + ")"));
        b.type = "button";
        b.setAttribute("data-facet", fi);
        b.setAttribute("data-value", v);
        b.addEventListener("click", function () { active[fi] = v; apply(); });
        box.append(b);
      });
      bar.append(box);
      return box;
    });

    var label = el("label", "roster-label", "Filter by text");
    var input = el("input", "roster-input");
    input.type = "search";
    input.id = cfg.name + "-filter";
    input.autocomplete = "off";
    input.spellcheck = false;
    input.placeholder = cfg.placeholder || "Type to filter";
    label.setAttribute("for", input.id);
    var count = el("p", "count");
    count.setAttribute("aria-live", "polite");
    count.setAttribute("data-role", "roster-count");
    bar.append(label, input, count);
    mount.append(bar);

    // Each group is a closed accordion: 300 rows stacked at phone width would make
    // the page some 200,000 px long. A chip, the text filter or a #deep-link opens
    // the groups that hold what was asked for.
    cfg.groups.forEach(function (g) {
      var wrap = el("details", "roster-wrap");
      var sum = el("summary");
      g.caption.forEach(function (n) { sum.append(n); });
      wrap.append(sum);
      var table = el("table", "ref roster-table");
      // Fixed widths, because auto layout cannot fit nine columns of long words
      // into the page column and pushes the last ones out of the frame.
      if (g.columns.every(function (c) { return c.w; })) {
        table.classList.add("fixed");
        var cg = el("colgroup");
        g.columns.forEach(function (c) { var col = el("col"); col.style.width = c.w + "%"; cg.append(col); });
        table.append(cg);
      }
      var thead = el("thead");
      var hr = el("tr");
      g.columns.forEach(function (c) { var th = el("th", null, c.h); th.scope = "col"; hr.append(th); });
      thead.append(hr);
      table.append(thead);
      var tbody = el("tbody");
      var mine = [];
      g.items.forEach(function (it) {
        var tr = el("tr");
        tr.id = g.idOf(it);
        g.columns.forEach(function (c, ci) {
          var cell = el(ci === 0 ? "th" : "td", c.n ? "n" : null);
          if (ci === 0) cell.scope = "row";
          cell.setAttribute("data-label", c.h);
          var v = c.get(it);
          if ((v === null || v === undefined || v === "") && !c.blank) cell.append(el("span", "roster-none", "not given"));
          else if (v === null || v === undefined) cell.textContent = "";
          else if (typeof v === "string") cell.textContent = v;
          else if (Array.isArray(v)) v.forEach(function (n) { cell.append(n); });
          else cell.append(v);
          tr.append(cell);
        });
        tbody.append(tr);
        var r = { tr: tr, item: it, text: tr.textContent.toLowerCase(), facets: cfg.facets.map(function (f) { return f.of(it); }) };
        rows.push(r);
        mine.push(r);
        var s = g.search(it);
        Rails.search.add([{ label: s.label, hint: s.hint, hash: tr.id }]);
      });
      table.append(tbody);
      wrap.append(table);
      mount.append(wrap);
      tables.push({ wrap: wrap, rows: mine });
    });

    var list = null;
    if (cfg.list) {
      list = el("details", "card roster-list");
      list.id = cfg.list.id;
      var sum = el("summary", null, cfg.list.summary);
      list.append(sum);
      (cfg.list.note || []).forEach(function (n) { list.append(n); });
      var ul = el("ul", "roster-cols");
      cfg.list.items.forEach(function (name) {
        var li = el("li", null, name);
        li.id = cfg.list.idOf(name);
        ul.append(li);
        Rails.search.add([{ label: name, hint: cfg.list.hint, hash: li.id }]);
      });
      list.append(ul);
      mount.append(list);
    }

    var wasFiltering = false;
    function apply() {
      var q = input.value.trim().toLowerCase();
      var words = q.split(/\s+/).filter(Boolean);
      var shown = 0;
      rows.forEach(function (r) {
        var ok = r.facets.every(function (v, fi) { return active[fi] === ANY || active[fi] === v; }) &&
                 words.every(function (w) { return r.text.indexOf(w) >= 0; });
        r.tr.hidden = !ok;
        if (ok) shown++;
      });
      var filtering = words.length > 0 || active.some(function (v) { return v !== ANY; });
      tables.forEach(function (t) {
        var any = t.rows.some(function (r) { return !r.tr.hidden; });
        t.wrap.hidden = !any;
        if (filtering) t.wrap.open = any;
        else if (wasFiltering) t.wrap.open = false;     // a filter opened it; clearing closes it again
      });
      wasFiltering = filtering;
      chipRows.forEach(function (box, fi) {
        Array.prototype.forEach.call(box.children, function (b) {
          b.setAttribute("aria-pressed", b.getAttribute("data-value") === active[fi] ? "true" : "false");
        });
      });
      var listShown = 0;
      if (list) {
        Array.prototype.forEach.call(list.querySelectorAll("li"), function (li) {
          var ok = words.every(function (w) { return li.textContent.toLowerCase().indexOf(w) >= 0; });
          li.hidden = !ok;
          if (ok) listShown++;
        });
        if (words.length && listShown) list.open = true;
      }
      count.textContent = shown + (shown === 1 ? " row" : " rows") + " shown of " + rows.length +
        (list ? "; " + listShown + " of " + cfg.list.items.length + " " + cfg.list.unit : "") + ".";
    }

    input.addEventListener("input", apply);
    apply();

    // A #deep-link to a row the filters hide clears the filters first; core then
    // scrolls to it, and opens the list if the target sits inside it.
    function reveal() {
      var id = decodeURIComponent(location.hash.slice(1));
      var target = id && document.getElementById(id);
      if (!target || !mount.contains(target) || !target.hidden) return;
      active = active.map(function () { return ANY; });
      input.value = "";
      apply();
    }
    window.addEventListener("hashchange", reveal);
    reveal();
  }

  Rails.roster = roster;

  /* ======================================================================
     2. LOCOS
     ====================================================================== */
  function cite(rowId) { return el("code", "roster-row", rowId); }

  Rails.module("locos", function (mount) {
    var L = Rails.data.locos;
    var src = sourceTitle(L.rosterSrc);
    var intro = [
      el("p", null, "Every class in the six class tables of Wikipedia’s “Locomotives of India”, " + L.roster.length +
        " rows, then the " + L.steam.length + " standard steam classes the same article lists and the " + L.prose.length +
        " classes it names only in its prose. One source, so every row is secondary: the counts built, the years and the status are the article’s, not the Railway Board’s."),
      el("p", "count", "A row whose code names two or three classes, such as WAG-6B/C, is one row because the article prints it as one. Power is in brake horsepower as printed. Status is the article’s word: “In service” does not say how many are left.")
    ];
    function caption(label, n) {
      return [document.createTextNode(label + ": " + n + (n === 1 ? " class" : " classes") + ". " + src + " "), tag("secondary", "gold")];
    }
    var main = ["Electric, broad gauge", "Electric, metre gauge", "Diesel, broad gauge", "Diesel, metre gauge",
                "Diesel, 2 ft 6 in gauge", "Diesel, 2 ft gauge"];
    var cols = [
      { h: "Class", w: 9, get: function (r) { return r.code; } },
      { h: "Traction, duty", w: 12, get: function (r) { return r.traction + ", " + r.duty.toLowerCase(); } },
      { h: "Built by", w: 13, get: function (r) { return r.builders; } },
      { h: "Wheels", w: 9, get: function (r) { return r.wheels; } },
      { h: "Built", w: 7, get: function (r) { return r.built; }, n: true },
      { h: "Years", w: 10, get: function (r) { return r.years; }, n: true },
      { h: "Power", w: 9, get: function (r) { return r.power; } },
      { h: "Status", w: 8, get: function (r) { return r.status; } },
      { h: "Note", w: 17, blank: true, get: function (r) { return [r.aliases ? "Also printed as " + r.aliases.join(", ") + ". " : "", r.note || "", r.numbers ? "Numbers " + r.numbers + "." : ""].join(" ").trim(); } },
      { h: "Row", w: 6, get: function (r) { return cite(r.row); } }
    ];
    function id(r) { return "loco-" + slug(r.code); }
    var groups = main.map(function (g) {
      var items = L.roster.filter(function (r) { return r.group === g; });
      return { label: g, caption: caption(g, items.length), columns: cols, items: items, idOf: id,
               search: function (r) { return { label: r.code + " locomotive", hint: g }; } };
    });
    groups.push({
      label: "Steam, standard classes", caption: caption("Steam, standard classes (BESA, IRS and the post-war series)", L.steam.length),
      items: L.steam, idOf: function (r) { return "loco-steam-" + slug(r.code); },
      search: function (r) { return { label: r.code + " steam locomotive", hint: r.gauge }; },
      columns: [
        { h: "Class", w: 10, get: function (r) { return r.code; } },
        { h: "Gauge", w: 14, get: function (r) { return r.gauge; } },
        { h: "Wheel arrangement", w: 16, get: function (r) { return r.type; } },
        { h: "Built", w: 24, get: function (r) { return r.built; } },
        { h: "Note", w: 28, get: function (r) { return r.note; } },
        { h: "Row", w: 8, get: function (r) { return cite(r.row); } }
      ]
    });
    groups.push({
      label: "Named in prose only", caption: caption("Named in the article’s prose, with no table row", L.prose.length),
      items: L.prose, idOf: id,
      search: function (r) { return { label: r.code + " locomotive", hint: "Named in prose only" }; },
      columns: [
        { h: "Class", w: 12, get: function (r) { return r.code; } },
        { h: "What the article says", w: 80, get: function (r) { return r.text; } },
        { h: "Row", w: 8, get: function (r) { return cite(r.row); } }
      ]
    });
    groups.forEach(function (g) { g.items.forEach(function (it) { it._group = g.label; }); });

    roster(mount, {
      name: "locos", intro: intro, placeholder: "WAP-7, Co-Co, CLW, 1962",
      facets: [
        { label: "Table", of: function (r) { return r._group; }, anyLabel: "Every table" },
        { label: "Status", of: function (r) { return r.status || "No status in the source"; }, anyLabel: "Any status" }
      ],
      groups: groups
    });

    var mu = el("p", "src");
    mu.append(document.createTextNode(L.units + " "), tag("secondary", "gold"));
    mount.append(mu);
  });

  /* ======================================================================
     3. BODIES
     ====================================================================== */
  Rails.module("bodies", function (mount) {
    var B = Rails.data.bodies;
    var Z = Rails.data.zones;

    // A status cell may carry [S] or [U] before a weaker fact (data/bodies.js); print
    // those as tags, and drop [P], because primary is the row's own tag already.
    function tagged(text) {
      if (!text) return text;
      var out = [];
      text.split(/\[(P|S|U)\]\s*/).forEach(function (part, i) {
        if (i % 2 === 1) {
          if (part === "S") out.push(tag("secondary", "gold"), document.createTextNode(" "));
          if (part === "U") out.push(tag("unconfirmed", "hazard"), document.createTextNode(" "));
        } else if (part) out.push(document.createTextNode(part));
      });
      return out;
    }
    function srcCell(r) { return [document.createTextNode(r.source + " "), confTag(r.conf)]; }
    function rowCell(r) { return el("code", "roster-row", r.row); }
    function nameCell(r) {
      var nodes = [document.createTextNode(r.name + (r.abbr ? " (" + r.abbr + ")" : ""))];
      if (r.see) {
        var a = el("a", null, "section 7");
        a.href = "#" + r.see;
        nodes.push(document.createTextNode(" · "), a);
      }
      return nodes;
    }
    // A short abbreviation makes the id (#body-rdso); an abbreviation with a note in it
    // ("KRCL (not Konkan ...)", used by two companies) falls back to the name.
    var usedIds = {};
    function id(r) {
      if (r._id) return r._id;
      var base = "body-" + slug(/^[A-Za-z&]+$/.test(r.abbr || "") ? r.abbr : r.name).toLowerCase();
      var out = usedIds[base] ? base + "-" + slug(r.row).toLowerCase() : base;
      usedIds[out] = true;
      r._id = out;
      return out;
    }
    var bodyCols = [
      { h: "Body", w: 15, get: nameCell },
      { h: "What it does", w: 21, get: function (r) { return r.what; } },
      { h: "Parent or owner", w: 16, get: function (r) { return r.parent; } },
      { h: "Based at", w: 14, get: function (r) { return r.place; } },
      { h: "Founded or status", w: 15, get: function (r) { return tagged(r.status); } },
      { h: "Source", w: 12, get: srcCell },
      { h: "Row", w: 7, get: rowCell }
    ];
    function caption(label, n, note) {
      return [document.createTextNode(label + ": " + n + (n === 1 ? " row" : " rows") + ". " + note)];
    }

    // The zones come from data/zones.js, the same list the map draws, plus Metro
    // Railway Kolkata, which has no divisions and so is not on the map.
    var counts = {};
    Z.divisions.forEach(function (d) { counts[d.zone] = (counts[d.zone] || 0) + 1; });
    var zoneRows = Z.zones.map(function (z) {
      var konkan = z.code === "KR";
      return { row: konkan ? "O6-21" : "O6-22", name: z.name, abbr: z.code, hq: z.hq,
               divisions: konkan ? counts[z.code] + " regions, which Wikipedia counts as divisions" : String(counts[z.code] || 0),
               source: "WIKI-ZONES", conf: "secondary", see: "map" };
    });
    zoneRows.push({ row: "O6-20", name: "Metro Railway Kolkata", abbr: null, hq: "Kolkata", divisions: "none; a zone since 29 Dec 2010 (research.md OM-003)",
                    source: "O-SCOR-NEWS; OM-WP-KOL", conf: "secondary", see: "bodies-operators" });
    var groups = [{
      label: "Zonal railways", items: zoneRows, idOf: id,
      caption: caption("Zonal railways", zoneRows.length, "The map draws every division; this table counts them per zone."),
      search: function (r) { return { label: r.name + (r.abbr ? " (" + r.abbr + ")" : ""), hint: "Zonal railway" }; },
      columns: [
        { h: "Zone", w: 32, get: function (r) { var n = [document.createTextNode(r.name + (r.abbr ? " (" + r.abbr + ")" : ""))]; var a = el("a", null, r.see === "map" ? "map" : "metro row"); a.href = "#" + r.see; n.push(document.createTextNode(" · "), a); return n; } },
        { h: "Headquarters", w: 18, get: function (r) { return r.hq; } },
        { h: "Divisions", w: 24, get: function (r) { return r.divisions; } },
        { h: "Source", w: 18, get: srcCell },
        { h: "Row", w: 8, get: rowCell }
      ]
    }];
    B.groups.forEach(function (g) {
      groups.push({ label: g.label, items: g.rows, columns: bodyCols, idOf: id, caption: caption(g.label, g.rows.length, g.note),
                    search: function (r) { return { label: r.name + (r.abbr ? " (" + r.abbr + ")" : ""), hint: g.label }; } });
    });
    groups.push({
      label: "Metro, regional, high-speed, monorail and tram", items: B.operators,
      idOf: function (r) { return "body-" + slug(r.system).toLowerCase(); },
      caption: caption("Metro, regional, high-speed, monorail and tram systems", B.operators.length,
        "Owners and operators were read on the operator’s own site where it opened; opening dates and sizes are Wikipedia’s unless the source cell names another document. A planned system tagged unsourced has no operator named in any source read."),
      // The hint carries the operator's abbreviation, so Ctrl K finds "NCRTC" or "BMRCL".
      search: function (r) {
        var abbr = (r.operator.match(/(?<![\w-])[A-Z][A-Z&]{2,}(?![\w-])/) || [""])[0];
        return { label: r.system, hint: abbr ? abbr + " · " + r.city.split(" (")[0] : r.city.split(" (")[0] };
      },
      columns: [
        { h: "System", w: 11, get: function (r) { return r.system; } },
        { h: "City", w: 8, get: function (r) { return r.city; } },
        { h: "Operator", w: 12, get: function (r) { return r.operator; } },
        { h: "Owner", w: 15, get: function (r) { return r.owner; } },
        { h: "Opened", w: 8, get: function (r) { return r.opened; } },
        { h: "Size, as of", w: 13, get: function (r) { return r.size; } },
        { h: "Status", w: 11, get: function (r) { return r.status; } },
        { h: "Source", w: 15, get: srcCell },
        { h: "Row", w: 7, get: rowCell }
      ]
    });
    groups.forEach(function (g) { g.items.forEach(function (it) { it._group = g.label; }); });

    var intro = [el("p", null, B.intro)];
    var note = el("p", "count");
    note.append(document.createTextNode(B.companies.note + " "), tag("secondary", "gold"));
    roster(mount, {
      name: "bodies", intro: intro, placeholder: "metro, Lucknow, wagons, 1957",
      facets: [{ label: "Group", of: function (r) { return r._group; }, anyLabel: "Every group" }],
      groups: groups,
      list: {
        id: "body-historic", summary: "Historic railway companies: " + B.companies.defunct.length + " names, all since merged or closed",
        items: B.companies.defunct, unit: "historic names", hint: "Historic railway company",
        idOf: function (n) { return "company-" + slug(n).toLowerCase(); }, note: [note]
      }
    });
    // The operators' table is the target of the Metro Railway Kolkata row's link.
    var opTable = mount.querySelector("#body-delhi-metro");
    if (opTable) opTable.closest(".roster-wrap").id = "bodies-operators";
  });
})();
