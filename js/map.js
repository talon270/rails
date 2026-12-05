/* ============================================================================
   RAILS · MAP
   ----------------------------------------------------------------------------
   Slice 6. Draws the zone and division map into the #map mount:
     · OUTLINE   Rails.data.outline (Natural Earth India point of view), a
                 silhouette only
     · DOTS      one per division HQ from Rails.data.zones, coloured by region;
                 dots nearer than their own width are nudged
                 apart (relaxation pass) so each stays clickable
     · LIST      the same rows as a table beside the map; a zone chip filters it
                 and dims the other dots
     · CHECKS    on every mount: each row has src and conf, each src resolves,
                 and the counts match ASOF.expected. A mismatch is shown, not hidden

   Public namespace: window.Rails
   ========================================================================== */
(function () {
  "use strict";

  var SVG_NS = "http://www.w3.org/2000/svg";

  // Dots are nudged until no two centres are closer than SPACING (SVG units, 1000 wide): the dot's full width,
  // 2 x DOT_R plus its stroke, plus a 3-unit gap, so no two dots touch.
  var DOT_R = 7;
  // In SVG units, not pixels: the stroke scales with the dot, so spacing stays right at 390 px and 1920 px.
  var STROKE = 2.5;
  var SPACING = 2 * DOT_R + STROKE + 3;
  var MAX_PASSES = 200;
  // The invisible circle behind each dot that makes it easy to hit on a phone (the list is the exact fallback).
  var HIT_R = 20;
  // Margin inside the viewBox so the outline and a dot's hit circle are never cut by the frame.
  var PAD = 24;

  // Region colours: none is red, yellow, green or white, which are reserved for signal aspects.
  // Light values are >= 4.5:1 on white and dark values >= 7:1 on #1f2328.
  var STYLE = [
    ".zm{--zm-north:#2b5fb4;--zm-east:#7a3fa8;--zm-central:#0d7f8f;--zm-south:#b0306f;--zm-west:#7a5230}",
    "@media (prefers-color-scheme: dark){:root:not([data-theme=\"light\"]) .zm{--zm-north:#8ab4ff;--zm-east:#c39bff;--zm-central:#5fd0e0;--zm-south:#ff8fc4;--zm-west:#d6ab7e}}",
    ":root[data-theme=\"dark\"] .zm{--zm-north:#8ab4ff;--zm-east:#c39bff;--zm-central:#5fd0e0;--zm-south:#ff8fc4;--zm-west:#d6ab7e}",
    ".zm-grid{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:24px;align-items:start}",
    ".zm-map{margin:0;background:var(--panel);border:3px solid var(--line);box-shadow:4px 4px 0 var(--shadow)}",
    ".zm-map svg{display:block;width:100%;height:auto}",
    ".zm-land{fill:var(--paper);stroke:var(--line);stroke-width:2px;vector-effect:non-scaling-stroke;stroke-linejoin:round}",
    ".zm-dot{stroke:var(--ink);stroke-width:"+STROKE+"px}",
    ".zm-dot.region{fill:var(--panel);stroke-dasharray:3 2}",
    ".zm-pt{cursor:pointer}.zm-pt:focus-visible{outline:none}.zm-pt:focus-visible .zm-ring{stroke:var(--link);stroke-width:3px}",
    ".zm-ring{fill:transparent;stroke:transparent;stroke-width:2px;vector-effect:non-scaling-stroke}",
    ".zm-pt[aria-pressed=\"true\"] .zm-ring{stroke:var(--ink);stroke-width:3px}",
    ".zm-pt.dim{opacity:.22}",
    ".zm-label{font:700 22px system-ui,sans-serif;fill:var(--ink);stroke:var(--panel);stroke-width:5px;paint-order:stroke;pointer-events:none}",
    ".zm-cap{margin:0;padding:10px 14px;border-top:3px solid var(--line);font-size:.85rem;color:var(--ink-soft)}",
    ".zm-key{display:flex;flex-wrap:wrap;gap:6px 16px;margin:0 0 12px;padding:0;list-style:none;font-size:.88rem}",
    ".zm-sw{display:inline-block;width:12px;height:12px;border-radius:50%;border:2px solid var(--ink);vertical-align:-1px;margin-right:6px}",
    ".zm-chips{display:flex;flex-wrap:wrap;gap:6px;margin:0 0 12px}",
    ".zm-chips .btn{min-height:32px;padding:2px 10px;box-shadow:2px 2px 0 var(--shadow)}",
    ".zm-chips .btn[aria-pressed=\"true\"]{background:var(--board);color:var(--board-ink)}",
    ".zm-card{margin:0 0 12px;padding:12px 16px;background:var(--panel);border:3px solid var(--line);box-shadow:4px 4px 0 var(--shadow)}",
    ".zm-card h3{margin:0 0 6px;font-size:1.1rem}.zm-card p{margin:0 0 6px}.zm-card p:last-child{margin:0}",
    // The list grows the page instead of scrolling inside a box (rules/ui.md), so it sits under the map, full width.
    ".zm-table{margin:16px 0 0;border:3px solid var(--line);background:var(--panel)}",
    ".zm-table table{width:100%;border-collapse:collapse;font-size:.9rem}",
    ".zm-table th,.zm-table td{padding:4px 10px;text-align:left;border-bottom:1px solid var(--ink-soft)}",
    ".zm-table th{background:var(--board);color:var(--board-ink)}",
    ".zm-table td:last-child,.zm-table th:last-child{text-align:right}",
    ".zm-table tr[aria-current=\"true\"] td{background:var(--paper);font-weight:700}",
    ".zm-row{font:inherit;color:var(--link);background:none;border:0;padding:6px 0;min-height:32px;cursor:pointer;text-align:left;text-decoration:underline}",
    ".zm-stamp{margin:0 0 16px}",
    "@media (max-width:860px){.zm-grid{grid-template-columns:minmax(0,1fr)}}",
    // On a phone the HQ column is dropped: it repeats the division name in 60 of 72 rows, and the card has it.
    "@media (max-width:520px){.zm-hq{display:none}}"
  ].join("\n");

  function el(tag, attrs, kids) {
    var n = document.createElement(tag);
    for (var k in attrs || {}) {
      if (k === "text") n.textContent = attrs[k];
      else n.setAttribute(k, attrs[k]);
    }
    (kids || []).forEach(function (c) { n.append(c); });
    return n;
  }

  function svg(tag, attrs) {
    var n = document.createElementNS(SVG_NS, tag);
    for (var k in attrs || {}) {
      if (k === "text") n.textContent = attrs[k];
      else n.setAttribute(k, attrs[k]);
    }
    return n;
  }

  function confTag(conf) {
    return el("span", { "class": "tag" + (conf === "secondary" ? " gold" : ""), text: conf });
  }

  // Fixed-point positions: the projection numbers come with the outline, so outline and dots cannot disagree.
  function place(divs, o) {
    var pts = divs.map(function (d) {
      return { d: d, x: (d.lon - o.minLon) * o.cos0 * o.k, y: (o.maxLat - d.lat) * o.k };
    });
    // Relaxation: start every dot at its true position, then push apart any pair closer than SPACING until
    // none is. Unlike cluster-then-fan, a dot moved for one neighbour cannot land on another. Pairs sharing a
    // spot (both Mumbai divisions) separate along x, so the result is the same on every load.
    pts.forEach(function (p) { p.fx = p.x; p.fy = p.y; });
    for (var pass = 0; pass < MAX_PASSES; pass++) {
      var moved = false;
      for (var i = 0; i < pts.length; i++) {
        for (var j = i + 1; j < pts.length; j++) {
          var a = pts[i], b = pts[j];
          var dx = b.fx - a.fx, dy = b.fy - a.fy, dist = Math.hypot(dx, dy);
          if (dist >= SPACING - 0.01) continue;
          if (dist < 0.01) { dx = 1; dy = 0; dist = 1; }
          var push = (SPACING - dist) / 2 + 0.05;
          a.fx -= dx / dist * push; a.fy -= dy / dist * push;
          b.fx += dx / dist * push; b.fy += dy / dist * push;
          moved = true;
        }
      }
      if (!moved) break;
    }
    return pts;
  }

  // The checks a reader would otherwise have to trust. Returns a list of problems; empty means clean.
  function selfCheck(Z) {
    var bad = [];
    var src = Rails.data.sources || {};
    var zoneCodes = {};
    Z.zones.forEach(function (z) { zoneCodes[z.code] = true; });
    Z.divisions.forEach(function (d) {
      if (!d.src || !d.conf) bad.push(d.id + " lacks src or conf");
      else if (!src[d.src]) bad.push(d.id + " cites " + d.src + ", which is not in sources");
      (d.also || []).forEach(function (a) { if (!src[a]) bad.push(d.id + " also-cites unknown " + a); });
      if (!zoneCodes[d.zone]) bad.push(d.id + " names unknown zone " + d.zone);
    });
    var divs = Z.divisions.filter(function (d) { return d.kind !== "region"; });
    var regions = Z.divisions.length - divs.length;
    var zonesWithDivs = {};
    divs.forEach(function (d) { zonesWithDivs[d.zone] = true; });
    var e = Z.asOf.expected;
    if (divs.length !== e.divisions) bad.push("expected " + e.divisions + " divisions, data has " + divs.length);
    if (Object.keys(zonesWithDivs).length !== e.zones) bad.push("expected " + e.zones + " zones with divisions, data has " + Object.keys(zonesWithDivs).length);
    if (regions !== e.regions) bad.push("expected " + e.regions + " Konkan regions, data has " + regions);
    return bad;
  }

  Rails.module("map", function (mount) {
    var Z = Rails.data.zones;
    var O = Rails.data.outline;
    mount.textContent = "";
    mount.classList.add("zm");
    if (!Z || !O) {
      mount.append(el("p", { "class": "todo", text: "The map data did not load (data/zones.js or data/india-outline.js), so there is nothing to draw." }));
      return;
    }

    if (!document.getElementById("zm-style")) {
      var st = el("style", { id: "zm-style" });
      st.textContent = STYLE;
      document.head.append(st);
    }

    var zoneBy = {};
    Z.zones.forEach(function (z) { zoneBy[z.code] = z; });
    var divs = Z.divisions;
    var pts = place(divs, O);
    var ids = {};
    var state = { sel: null, zone: null };

    var counted = divs.filter(function (d) { return d.kind !== "region"; }).length;
    var zonesN = Z.zones.filter(function (z) { return !z.corporation; }).length;

    mount.append(el("p", { "class": "zm-stamp" }, [
      el("strong", { text: "Division list checked " + Z.asOf.label + "." }),
      document.createTextNode(" " + counted + " divisions on " + zonesN + " zones, plus Konkan Railway's " +
        (divs.length - counted) + " regions. Checked against " + Z.asOf.against +
        ". Every row is secondary: none was read in a Railway Board or gazette document.")
    ]));

    var problems = selfCheck(Z);
    if (problems.length) {
      mount.append(el("p", { "class": "todo", text: "Map data check failed: " + problems.join("; ") + "." }));
    }

    var key = el("ul", { "class": "zm-key", "aria-label": "Colour key" });
    Object.keys(Z.groups).forEach(function (g) {
      var sw = el("span", { "class": "zm-sw" });
      sw.style.background = "var(--zm-" + g + ")";
      key.append(el("li", {}, [sw, document.createTextNode(Z.groups[g])]));
    });
    var regionSw = el("span", { "class": "zm-sw" });
    regionSw.style.cssText = "background:var(--panel);border-style:dashed";
    key.append(el("li", {}, [regionSw, document.createTextNode("Konkan region, not a division")]));

    // ---- map -----------------------------------------------------------
    var root = svg("svg", { viewBox: -PAD + " " + -PAD + " " + (O.width + 2 * PAD) + " " + (O.height + 2 * PAD), role: "group", "aria-label": "Schematic map of India with one dot per railway division headquarters" });
    root.append(svg("path", { "class": "zm-land", d: O.path, "fill-rule": "evenodd" }));
    var gDots = svg("g", {});
    var label = svg("text", { "class": "zm-label", visibility: "hidden" });
    root.append(gDots, label);

    pts.forEach(function (p) {
      var d = p.d;
      var g = svg("g", {
        "class": "zm-pt", tabindex: "0", role: "button", "aria-pressed": "false",
        "aria-label": d.name + (d.kind === "region" ? " region" : " division") + ", " + zoneBy[d.zone].name
      });
      g.append(svg("circle", { cx: p.fx, cy: p.fy, r: HIT_R, "class": "zm-ring", fill: "transparent", style: "pointer-events:all" }));
      var dot = svg("circle", { cx: p.fx, cy: p.fy, r: DOT_R, "class": "zm-dot" + (d.kind === "region" ? " region" : "") });
      if (d.kind !== "region") dot.style.fill = "var(--zm-" + zoneBy[d.zone].group + ")";
      g.append(dot);
      g.addEventListener("click", function () { select(d.id); });
      g.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); select(d.id); } });
      gDots.append(g);
      ids[d.id] = { pt: p, g: g };
    });

    var cap = el("figcaption", { "class": "zm-cap" }, [
      document.createTextNode("Dots, not borders: zones are defined by lines, not territory. Colour is a region, not a zone. " +
        "Dots sit at city level, and ones too close to tell apart are nudged apart, by at most 0.26 degrees (about 29 km). " +
        "Outline: " + O.source + ", " + O.pov + ", simplified to about 4 km; it is a silhouette, not a survey-grade boundary.")
    ]);
    var fig = el("figure", { "class": "zm-map" }, [root, cap]);

    // ---- panel ---------------------------------------------------------
    var chips = el("div", { "class": "zm-chips", role: "group", "aria-label": "Filter by zone" });
    var allBtn = el("button", { type: "button", "class": "btn small", "aria-pressed": "true", text: "All" });
    allBtn.addEventListener("click", function () { filter(null); });
    chips.append(allBtn);
    var chipBy = {};
    Z.zones.forEach(function (z) {
      var n = divs.filter(function (d) { return d.zone === z.code; }).length;
      var b = el("button", { type: "button", "class": "btn small", "aria-pressed": "false", title: z.name, text: z.code + " " + n });
      b.addEventListener("click", function () { filter(state.zone === z.code ? null : z.code); });
      chips.append(b);
      chipBy[z.code] = b;
    });

    var card = el("div", { "class": "zm-card", "aria-live": "polite" }, [
      el("p", { text: "Select a dot or a row for the zone, headquarters, source and confidence. Every row carries the gold secondary tag." })
    ]);
    var tbody = el("tbody");
    var rowBy = {};
    Z.zones.forEach(function (z) {
      divs.filter(function (d) { return d.zone === z.code; }).forEach(function (d) {
        var btn = el("button", { type: "button", "class": "zm-row", text: d.name + (d.kind === "region" ? " (region)" : "") });
        btn.addEventListener("click", function () { select(d.id); });
        var tr = el("tr", { "data-zone": z.code }, [
          el("td", { text: z.code }),
          el("td", {}, [btn]),
          el("td", { "class": "zm-hq", text: d.hq }),
          el("td", { text: d.routeKm ? d.routeKm.toLocaleString("en-IN") : "n/s" })
        ]);
        tbody.append(tr);
        rowBy[d.id] = tr;
      });
    });
    var table = el("div", { "class": "zm-table", role: "region", "aria-label": "All divisions" }, [
      el("table", {}, [
        el("thead", {}, [el("tr", {}, [
          el("th", { scope: "col", text: "Zone" }), el("th", { scope: "col", text: "Division" }),
          el("th", { scope: "col", "class": "zm-hq", text: "HQ" }), el("th", { scope: "col", text: "Route-km", title: "n/s = not sourced" })
        ])]),
        tbody
      ])
    ]);
    var tnote = el("p", { "class": "count", text: "Route-km appears only where a source gave it (the new South Coast Railway divisions and Rayagada); n/s means not sourced, not zero." });

    mount.append(el("div", { "class": "zm-grid" }, [fig, el("div", {}, [key, chips, card])]), table, tnote);

    // ---- behaviour -----------------------------------------------------
    function describe(d) {
      var z = zoneBy[d.zone];
      var srcs = [d.src].concat(d.also || []).map(function (s) { return (Rails.data.sources[s] || { title: s + " (unresolved)" }).title; });
      card.textContent = "";
      card.append(el("h3", { text: d.name + (d.kind === "region" ? " region" : " division") + " · " + z.code }));
      card.append(el("p", { text: z.name + ", zone headquarters " + z.hq + ". Division headquarters: " + d.hq + "." }));
      card.append(el("p", { text: d.routeKm ? "Route-km: " + d.routeKm.toLocaleString("en-IN") + " (one source; see the note)." : "Route-km: not sourced." }));
      if (d.note) card.append(el("p", { text: d.note }));
      if (z.note && d.kind === "region") card.append(el("p", { text: z.note }));
      card.append(el("p", {}, [confTag(d.conf), document.createTextNode(" " + srcs.join(" · "))]));
    }

    function select(id) {
      state.sel = id;
      Object.keys(ids).forEach(function (k) {
        ids[k].g.setAttribute("aria-pressed", k === id ? "true" : "false");
        if (rowBy[k]) { if (k === id) rowBy[k].setAttribute("aria-current", "true"); else rowBy[k].removeAttribute("aria-current"); }
      });
      var d = divs.find(function (x) { return x.id === id; });
      var p = ids[id].pt;
      label.textContent = d.name + " (" + d.zone + ")";
      label.setAttribute("x", p.fx > O.width * 0.7 ? p.fx - HIT_R + 4 : p.fx + HIT_R - 4);
      label.setAttribute("y", p.fy + 7);
      label.setAttribute("text-anchor", p.fx > O.width * 0.7 ? "end" : "start");
      label.setAttribute("visibility", "visible");
      // Re-append so the label draws over any neighbouring dot.
      root.append(label);
      describe(d);
      var row = rowBy[id];
      table.scrollTop = Math.max(0, row.offsetTop - table.clientHeight / 2);
    }

    function filter(code) {
      state.zone = code;
      allBtn.setAttribute("aria-pressed", code === null ? "true" : "false");
      Object.keys(chipBy).forEach(function (c) { chipBy[c].setAttribute("aria-pressed", c === code ? "true" : "false"); });
      divs.forEach(function (d) {
        var on = code === null || d.zone === code;
        ids[d.id].g.classList.toggle("dim", !on);
        rowBy[d.id].hidden = !on;
      });
    }

    Rails.search.add(divs.map(function (d) {
      return { label: d.name + (d.kind === "region" ? " region" : " division") + " (" + d.zone + ")", hint: "Division", hash: "map" };
    }));
    Rails.search.add([{ label: "The network map: every line and station", hint: "Page", href: "network.html" }]);
  });
})();
