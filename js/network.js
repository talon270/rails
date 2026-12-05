/* ============================================================================
   RAILS · NETWORK
   ----------------------------------------------------------------------------
   The all-India map on network.html (PLAN-network.md). Fills <div
   data-mount="network">:
     · DECODE   Rails.data.network's integer lon/lat into outline units, once,
                with the outline's own projection, so the dots sit on the same
                India as the zone map; lines go into a GRID x GRID set of cells
                so a zoomed view strokes only the cells it can see
     · CAMERA   drag, flick, pinch, wheel, keys and buttons. Flicks and button
                zooms run on the gesture spring (designs.md Motion tokens) and
                any new input retargets them from where they are
     · DRAW     a full vector render when the camera is at rest; while it moves,
                the last render is moved as a bitmap, so a frame costs one
                drawImage whatever the line count
     · LABELS   placed greedily, stations before halts, never over another
                label or dot (rules/ui.md, nothing overlaps)
     · TRUST    the count line: OSM's count, the data date and its age (G1),
                against PIB 2017's total
     · FIND     every station in the Ctrl K index; #CODE opens its card, and
                #osm-<id> opens any station's, so a link sent by id survives a
                rebuild in which its code becomes shared

   Public namespace: window.Rails
   ========================================================================== */
(function () {
  "use strict";

  // G1: after this many days the date line turns into a persistent warning.
  // A starting value: OSM's Indian rail data changes weekly, but a half-year-old
  // network is still right for almost every station.
  var STALE_AFTER_DAYS = 180;
  var DAY_MS = 86400000;
  var PIB_2017_TOTAL = 8613;            // research.md ST-119
  var STATION_SCALE = 1e5, LINE_SCALE = 1e4;   // as written by build/make_network.py

  // Camera. Scale is CSS px per outline unit; one unit is about 3 km (k = 37.06 per
  // degree). MAX_SCALE lets a 390 px phone show about 5 km, where the build's 30 m
  // simplification is about 2 px; closer would show nothing new.
  var MAX_SCALE = 240;
  var MIN_SCALE_OF_FIT = 0.8;           // zoom out to 80% of the fitted India, no further
  var FIT_MARGIN = 0.94;
  var WHEEL_ZOOM = 0.0015;              // per wheel pixel: one notch (100 px) is about 16%
  var KEY_PAN_PX = 80, BUTTON_ZOOM = 2;
  var FLY_SCALE = 30;                   // a found station is shown about 150 km across a 1500 px map
  var HIT_RADIUS_PX = 22;               // a tap this close to a dot picks it: a 44 px target (ui-tips hit slop)
  var TAP_SLOP_PX = 6, TAP_MS = 500;    // a press that moves less and lasts less is a tap, not a drag
  var PHONE = "(max-width: 860px)";
  var SETTLE_MS = 140;                  // camera still this long: draw the vectors again

  // The handbook's motion tokens (md/designs.md § Motion tokens). Rest thresholds
  // are in CSS px and are converted to outline units at the current scale.
  var MOTION = { gesture: { stiffness: 380, damping: 0.75 }, rubberBand: 0.55, flickProjection: 0.2,
                 velocityWindowMs: 100, substep: 1 / 240, restSpeed: 2, restDistance: 0.1 };

  // Marks. Lines and dots thicken with zoom so India at 1x reads as a network,
  // not as a blot of 56,000 lines and 9,300 dots.
  var GRID = 32;
  var LINE_W = { min: 0.7, max: 2.2, perScale: 0.12 };
  var DOT_R = { min: 0.8, max: 3, perScale: 0.22 };
  var RING_R = 8;
  var SMALL_PX = 1.0;                   // a dot radius or line width under this many CSS px draws the cheap shape;
                                        // at 1.2 the zoomed dots read as squares on a 2x screen
  var LABEL_MIN_SCALE = 6;              // labels from about 560 km across a 1500 px map
  var LABEL_FONT = "600 12px Inter, system-ui, sans-serif";
  var LABEL_PAD = 2, LABEL_CELL = 64;

  // Gauge groups, in legend and drawing order. None is red, yellow, green or
  // white, which belong to signal aspects (verify_rails.py is_signal_colour).
  // Metre and narrow were validated with the dataviz palette script on
  // 2026-12-04 against --paper in both themes, all pairs: CVD dE 23.4 light and
  // 25.1 dark, contrast >= 3:1. Broad gauge is the neutral base, in --ink.
  var GROUPS = [
    { id: "broad", label: "Broad, 1676 mm", v: "--nw-broad", mm: [1676] },
    { id: "metre", label: "Metre, 1000 mm", v: "--nw-metre", mm: [1000] },
    { id: "narrow", label: "Narrow, 610 or 762 mm", v: "--nw-narrow", mm: [610, 762] },
    { id: "untagged", label: "Gauge not tagged in OSM", v: "--nw-untagged", mm: [0], dash: [4, 3] },
    { id: "mixed", label: "More than one gauge", v: "--nw-untagged", mm: [-1], dash: [1, 2] },
    { id: "other", label: "Other gauge", v: "--nw-untagged", mm: [] }
  ];

  function el(tag, attrs, kids) {
    var n = document.createElement(tag);
    for (var k in attrs || {}) {
      if (k === "text") n.textContent = attrs[k];
      else n.setAttribute(k, attrs[k]);
    }
    (kids || []).forEach(function (c) { n.append(c); });
    return n;
  }

  function fmtInt(n) { return n.toLocaleString("en-IN"); }
  function clamp(v, lo, hi) { return Math.max(lo, Math.min(hi, v)); }

  function fmtDate(ms) {
    return new Date(ms).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
  }

  // Copied from design-catalogue/animations.html. Position and velocity carry
  // over between frames, so a new target turns the motion from where it is.
  // Rest thresholds live on the state, because this camera moves in outline units.
  function springStep(st, dt) {
    var c = 2 * st.damping * Math.sqrt(st.stiffness);
    for (var left = dt; left > 1e-9; left -= MOTION.substep) {
      var h = Math.min(MOTION.substep, left);
      st.velocity += (-st.stiffness * (st.position - st.target) - c * st.velocity) * h;
      st.position += st.velocity * h;
    }
    if (Math.abs(st.velocity) > st.restSpeed || Math.abs(st.position - st.target) > st.restDistance) return false;
    st.position = st.target; st.velocity = 0;
    return true;
  }
  function rubberBand(x, d) { return Math.sign(x) * d * (1 - 1 / (Math.abs(x) * MOTION.rubberBand / d + 1)); }

  function groupOf(mm) {
    for (var i = 0; i < GROUPS.length - 1; i++) if (GROUPS[i].mm.indexOf(mm) >= 0) return GROUPS[i];
    return GROUPS[GROUPS.length - 1];
  }

  // G1. The date printed is always asOf.min, the oldest data in the file. Age is
  // shown only when positive: a viewer clock set before the snapshot proves nothing.
  function ageLine(asOf, now) {
    var t = Date.parse(asOf && asOf.min);
    if (!isFinite(t)) return { text: "the data file carries no date, so its age is unknown", stale: true, nodate: true };
    var days = Math.floor((now - t) / DAY_MS);
    var text = "data as of " + fmtDate(t);
    if (days >= 0) text += ", " + fmtInt(days) + (days === 1 ? " day" : " days") + " old";
    return { text: text, stale: days > STALE_AFTER_DAYS, days: days >= 0 ? days : null };
  }

  // The outline's projection (data/india-outline.js header), applied once at load.
  function decode(N, O) {
    function px(lon) { return (lon - O.minLon) * O.cos0 * O.k; }
    function py(lat) { return (O.maxLat - lat) * O.k; }
    var codeCount = {};
    N.stations.forEach(function (r) { if (r[1]) codeCount[r[1]] = (codeCount[r[1]] || 0) + 1; });
    var stations = N.stations.map(function (r) {
      var lon = r[4] / STATION_SCALE, lat = r[5] / STATION_SCALE;
      // A code shared by two nodes cannot name one place, so both link by OSM id (G2).
      var key = r[1] && codeCount[r[1]] === 1 ? r[1] : "osm-" + r[0];
      return { id: r[0], code: r[1], name: r[2], halt: r[3] === 1, lon: lon, lat: lat,
               x: px(lon), y: py(lat), key: key, shared: !!r[1] && codeCount[r[1]] > 1 };
    });
    // Each line goes to the cell holding its first point; the cell's box grows to
    // hold the whole line, so a culling test on the box never drops a visible line.
    var cw = O.width / GRID, ch = O.height / GRID, cells = {}, counts = {};
    N.lines.forEach(function (r) {
      var g = groupOf(r[0]);
      counts[g.id] = (counts[g.id] || 0) + 1;
      var x0 = px(r[1] / LINE_SCALE), y0 = py(r[2] / LINE_SCALE);
      var ci = clamp(Math.floor(x0 / cw), 0, GRID - 1) + GRID * clamp(Math.floor(y0 / ch), 0, GRID - 1);
      var cell = cells[ci] || (cells[ci] = { x0: Infinity, y0: Infinity, x1: -Infinity, y1: -Infinity, paths: {} });
      var path = cell.paths[g.id] || (cell.paths[g.id] = new Path2D());
      path.moveTo(x0, y0);
      for (var i = 1; i < r.length; i += 2) {
        var x = px(r[i] / LINE_SCALE), y = py(r[i + 1] / LINE_SCALE);
        if (i > 1) path.lineTo(x, y);
        if (x < cell.x0) cell.x0 = x; if (x > cell.x1) cell.x1 = x;
        if (y < cell.y0) cell.y0 = y; if (y > cell.y1) cell.y1 = y;
      }
    });
    // No prototype: the key comes from the URL, and #constructor must not find Object's.
    var byKey = Object.create(null);
    stations.forEach(function (s) { byKey[s.key] = s; byKey["osm-" + s.id] = s; });
    // Stations first, then halts, so when labels compete the station wins.
    var labelOrder = stations.slice().sort(function (a, b) { return a.halt - b.halt; });
    return { stations: stations, cells: Object.keys(cells).map(function (k) { return cells[k]; }),
             counts: counts, byKey: byKey, labelOrder: labelOrder };
  }

  Rails.module("network", function (mount) {
    var N = Rails.data.network;
    var O = Rails.data.outline;
    mount.textContent = "";
    if (!N || !O) {
      mount.append(el("p", { "class": "todo", text: "The network data did not load (data/network.js or data/india-outline.js), so there is nothing to draw." }));
      return;
    }
    var reduced = window.matchMedia("(prefers-reduced-motion: reduce)");

    var D = decode(N, O);
    var outline = new Path2D(O.path);
    var selected = null;

    // ---- layout ------------------------------------------------------------
    var phone = window.matchMedia(PHONE);
    var canvas = el("canvas", { tabindex: "0", role: "img",
      "aria-label": "Map of India's railway lines and stations. Drag or use the arrow keys to move, the wheel or plus and minus to zoom, Ctrl K to find a station." });
    function ctlButton(text, label) { return el("button", { type: "button", "class": "btn", "aria-label": label, text: text }); }
    var zin = ctlButton("+", "Zoom in"), zout = ctlButton("\u2212", "Zoom out"), zfit = ctlButton("Fit", "Show all of India");
    var keyBtn = ctlButton("Key", "Show the key and the data credit");
    keyBtn.classList.add("nw-keybtn");
    var ctl = el("div", { "class": "nw-ctl" }, [zin, zout, zfit, keyBtn]);
    var map = el("figure", { "class": "nw-map", id: "nw-map", tabindex: "-1" }, [canvas, ctl]);
    var trust = el("div", { "class": "nw-box nw-trust", role: "status" });
    var card = el("div", { "class": "nw-box nw-card", "aria-live": "polite" });
    var key = el("details", { "class": "nw-box nw-keybox" });
    var credit = el("p", { "class": "nw-credit" });
    var root = el("div", { "class": "nw" }, [map, trust, card, key, credit]);
    mount.append(root);
    // On a phone the card, or the key and credit, open in a bottom sheet on a scrim (rules/ui.md).
    var sheet = el("dialog", { "class": "nw-sheet", "aria-label": "Details" });
    document.body.append(sheet);

    // ---- trust (G1) --------------------------------------------------------
    var age = ageLine(N.asOf, Date.now());
    var c = N.counts;
    var where = N.scope === "India" ? "in India" : "in " + N.scope;
    trust.classList.toggle("stale", age.stale);
    trust.append(el("p", {}, [
      el("strong", { text: "OpenStreetMap, " + age.text + ": " }),
      el("span", { "class": "nw-num", text: fmtInt(c.stations) + " stations and " + fmtInt(c.halts) + " halts " + where + "." }),
      document.createTextNode(" The last official total is " + fmtInt(PIB_2017_TOTAL) + " stations (PIB, 2017). "),
      el("span", { "class": "tag gold", text: "secondary" })
    ]));
    if (age.stale) trust.append(el("p", {}, [el("span", { "class": "tag hazard", text: "old data" }),
      document.createTextNode(age.nodate ? " This file carries no date, so treat every station on it as possibly out of date."
        : " This snapshot is older than " + STALE_AFTER_DAYS + " days: stations opened or closed since then are not shown as they are now.")]));

    key.append(el("summary", {}, [el("h2", { text: "Key" })]));
    var ul = el("ul", { "class": "nw-key" });
    GROUPS.forEach(function (g) {
      if (!D.counts[g.id]) return;
      var sw = el("span", { "class": "nw-sw" });
      sw.style.borderTopColor = "var(" + g.v + ")";
      if (g.dash) sw.style.borderTopStyle = "dashed";
      ul.append(el("li", {}, [sw, document.createTextNode(g.label + " "), el("span", { "class": "nw-num", text: "(" + fmtInt(D.counts[g.id]) + " ways)" })]));
    });
    [["Station", "--ink", c.stations], ["Halt", "--nw-halt", c.halts]].forEach(function (d) {
      var dot = el("span", { "class": "nw-dot" });
      dot.style.background = "var(" + d[1] + ")";
      ul.append(el("li", {}, [dot, document.createTextNode(d[0] + " "), el("span", { "class": "nw-num", text: "(" + fmtInt(d[2]) + ")" })]));
    });
    key.append(ul);
    // Coverage per layer: how much of each layer carries the tag the map draws from.
    var stops = c.stations + c.halts, ways = c.lines, gaugeTagged = ways - (c.linesByGauge["0"] || 0);
    function pct(n, d) { return (100 * n / d).toFixed(1) + "%"; }
    key.append(el("p", { "class": "nw-cov nw-num", text: "Gauge tagged on " + fmtInt(gaugeTagged) + " of " + fmtInt(ways) + " ways (" + pct(gaugeTagged, ways) + "). " +
      "Code on " + fmtInt(c.withCode) + " of " + fmtInt(stops) + " stops (" + pct(c.withCode, stops) + "), name on " + fmtInt(c.withName) + " (" + pct(c.withName, stops) + "). " +
      fmtInt(Object.keys(c.repeatedCodes).length) + " codes sit on more than one node." }));
    // The key opens only when the column still fits the window, so the page need not
    // scroll. Once you open or fold it yourself, it stays as you left it.
    var keyTouched = false;
    key.querySelector("summary").addEventListener("click", function () { keyTouched = true; });
    function fitKey() {
      if (keyTouched || phone.matches) return;
      key.open = true;
      if (document.scrollingElement.scrollHeight > window.innerHeight) key.open = false;
    }
    window.addEventListener("resize", fitKey);
    credit.textContent = N.credit + ", " + N.licence + " (" + N.creditAt + "). Simplified to " + N.toleranceM + " m.";

    // ---- card --------------------------------------------------------------
    function showCard(s) {
      card.textContent = "";
      if (!s) {
        card.append(el("p", { text: "Search for a station (Ctrl K) to see its code, name and where OpenStreetMap places it." }));
        return;
      }
      var close = el("button", { type: "button", "class": "btn nw-close", text: "Close", "aria-label": "Close the station card" });
      close.addEventListener("click", closeCard);
      card.append(el("div", { "class": "nw-card-head" }, [el("h2", { text: s.name || "No name in OpenStreetMap" }), close]));
      var dl = el("dl");
      function row(k, v, mono) { dl.append(el("dt", { text: k }), el("dd", { text: v, "class": mono ? "mono" : "" })); }
      row("Code", s.code || "no code in OpenStreetMap", !!s.code);
      row("Kind", s.halt ? "Halt" : "Station");
      row("Position", s.lat.toFixed(5) + ", " + s.lon.toFixed(5), true);
      row("OSM node", String(s.id), true);
      card.append(dl);
      if (s.shared) card.append(el("p", { text: "Another node in OpenStreetMap carries the code " + s.code + ", so this page links each by its node id." }));
      card.append(el("p", {}, [el("span", { "class": "tag gold", text: "secondary" }), document.createTextNode(" Volunteer-mapped, not checked against an Indian Railways list.")]));
    }

    // ---- camera ------------------------------------------------------------
    var cam = { x: O.width / 2, y: O.height / 2, s: 1 };
    var fitScale = 1, userMoved = false;
    function viewSize() { var r = canvas.getBoundingClientRect(); return { w: r.width, h: r.height, left: r.left, top: r.top }; }
    function minScale() { return fitScale * MIN_SCALE_OF_FIT; }
    // fitScale is measured on every resize; the camera moves to it only until the
    // user has moved it. Measuring only then left Fit and the zoom-out floor on the
    // first window size after a rotate (review finding 1).
    function fit(moveCam) {
      var v = viewSize();
      fitScale = Math.min(v.w / O.width, v.h / O.height) * FIT_MARGIN;
      if (moveCam) { cam.s = fitScale; cam.x = O.width / 2; cam.y = O.height / 2; }
    }
    // Past the edge of India the camera gives way with rubber-band resistance.
    function bounded(v, lo, hi, d) { return v < lo ? lo + rubberBand(v - lo, d) : v > hi ? hi + rubberBand(v - hi, d) : v; }
    function clampCam() { cam.x = clamp(cam.x, 0, O.width); cam.y = clamp(cam.y, 0, O.height); }
    function worldAt(px, py) { var v = viewSize(); return { x: cam.x + (px - v.w / 2) / cam.s, y: cam.y + (py - v.h / 2) / cam.s }; }
    function zoomAbout(px, py, factor) {
      var v = viewSize(), w = worldAt(px, py);
      cam.s = clamp(cam.s * factor, minScale(), MAX_SCALE);
      cam.x = w.x - (px - v.w / 2) / cam.s; cam.y = w.y - (py - v.h / 2) / cam.s;
      clampCam();
    }

    var anim = null, raf = 0, last = 0, settleTimer = 0;
    function spring(from, to, v, restScale) {
      return { position: from, target: to, velocity: v, stiffness: MOTION.gesture.stiffness, damping: MOTION.gesture.damping,
               restSpeed: MOTION.restSpeed / restScale, restDistance: MOTION.restDistance / restScale };
    }
    // Move the camera to (x, y, scale) on the gesture spring, carrying (vx, vy)
    // in outline units per second. Under reduced motion it jumps.
    function moveTo(x, y, s, vx, vy) {
      s = clamp(s, minScale(), MAX_SCALE);
      x = clamp(x, 0, O.width); y = clamp(y, 0, O.height);
      if (reduced.matches) { anim = null; cam.x = x; cam.y = y; cam.s = s; render(); return; }
      // A new target keeps the speed already in flight (rules/ui.md: interruptible).
      var cur = anim;
      anim = { x: spring(cam.x, x, vx != null ? vx : cur ? cur.x.velocity : 0, cam.s),
               y: spring(cam.y, y, vy != null ? vy : cur ? cur.y.velocity : 0, cam.s),
               z: spring(Math.log(cam.s), Math.log(s), cur ? cur.z.velocity : 0, 100) };
      kick();
    }
    function kick() { if (!raf) { last = 0; raf = requestAnimationFrame(frame); } }
    function frame(t) {
      raf = 0;
      var dt = last ? Math.min(0.05, (t - last) / 1000) : 1 / 60;
      last = t;
      if (anim) {
        var a = springStep(anim.x, dt), b = springStep(anim.y, dt), z = springStep(anim.z, dt);
        cam.x = anim.x.position; cam.y = anim.y.position; cam.s = Math.exp(anim.z.position);
        if (a && b && z) anim = null;
      }
      blit();
      if (anim || pointers.size) raf = requestAnimationFrame(frame);
      settleSoon();
    }
    function settleSoon() {
      clearTimeout(settleTimer);
      settleTimer = setTimeout(function () { if (!anim && !pointers.size) render(); }, SETTLE_MS);
    }

    // ---- pointer, wheel, keys ----------------------------------------------
    var pointers = new Map(), grab = null, samples = [], multi = false;
    function local(e) { var v = viewSize(); return { x: e.clientX - v.left, y: e.clientY - v.top }; }
    function startGrab() {
      var pts = Array.from(pointers.values());
      if (pts.length === 1) grab = { mode: "pan", px: pts[0].x, py: pts[0].y, cx: cam.x, cy: cam.y, t0: performance.now(), moved: 0 };
      else {
        multi = true;                       // a pinch in this press: its release is never a tap
        var mid = { x: (pts[0].x + pts[1].x) / 2, y: (pts[0].y + pts[1].y) / 2 };
        grab = { mode: "pinch", dist: Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y) || 1, s: cam.s, w: worldAt(mid.x, mid.y) };
      }
      samples = [];
    }
    canvas.addEventListener("pointerdown", function (e) {
      if (e.button > 0 || pointers.size >= 2) return;
      canvas.setPointerCapture(e.pointerId);
      anim = null;                          // a grab stops a flick or a fly-to where it is
      if (!pointers.size) multi = false;
      pointers.set(e.pointerId, local(e));
      userMoved = true;
      canvas.classList.add("grabbing");
      startGrab();
      kick();
    });
    canvas.addEventListener("pointermove", function (e) {
      if (!pointers.has(e.pointerId)) return;
      pointers.set(e.pointerId, local(e));
      var v = viewSize(), pts = Array.from(pointers.values());
      if (grab.mode === "pan") {
        var p = pts[0];
        grab.moved = Math.max(grab.moved, Math.hypot(p.x - grab.px, p.y - grab.py));
        cam.x = bounded(grab.cx - (p.x - grab.px) / cam.s, 0, O.width, v.w / cam.s);
        cam.y = bounded(grab.cy - (p.y - grab.py) / cam.s, 0, O.height, v.h / cam.s);
        samples.push({ t: e.timeStamp, x: p.x, y: p.y });
        while (samples.length > 2 && samples[samples.length - 1].t - samples[0].t > MOTION.velocityWindowMs) samples.shift();
      } else if (pts.length === 2) {
        var mid = { x: (pts[0].x + pts[1].x) / 2, y: (pts[0].y + pts[1].y) / 2 };
        cam.s = clamp(grab.s * Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y) / grab.dist, minScale(), MAX_SCALE);
        cam.x = grab.w.x - (mid.x - v.w / 2) / cam.s; cam.y = grab.w.y - (mid.y - v.h / 2) / cam.s;
        clampCam();
      }
    });
    function release(e) {
      if (!pointers.has(e.pointerId)) return;
      pointers.delete(e.pointerId);
      if (pointers.size) { startGrab(); return; }      // pinch -> pan with the finger left
      canvas.classList.remove("grabbing");
      // A short, still press is a tap: it picks the nearest station within the hit radius.
      if (grab && grab.mode === "pan" && !multi && e.type === "pointerup" && grab.moved < TAP_SLOP_PX && performance.now() - grab.t0 < TAP_MS) {
        grab = null;
        var hit = pick(local(e));
        if (hit) {
          // The card is one history layer: a tap with a card open swaps it, so Close
          // goes back to the map, not to the last station (review finding 2).
          var url = "#" + encodeURIComponent(hit.key);
          if (selected) history.replaceState(history.state, "", url); else history.pushState({ nw: 1 }, "", url);
          route();
        }
        else settleSoon();
        return;
      }
      var vx = 0, vy = 0;
      if (grab && grab.mode === "pan" && samples.length > 1 && e.type === "pointerup" && e.timeStamp - samples[samples.length - 1].t < MOTION.velocityWindowMs) {
        var a = samples[0], b = samples[samples.length - 1], span = (b.t - a.t) / 1000;
        if (span > 0) { vx = -(b.x - a.x) / span / cam.s; vy = -(b.y - a.y) / span / cam.s; }
      }
      grab = null;
      if (reduced.matches) { vx = vy = 0; }
      // A flick carries on to where its speed projects (flickProjection), then rests;
      // a release past the edge springs back inside.
      moveTo(cam.x + vx * MOTION.flickProjection, cam.y + vy * MOTION.flickProjection, cam.s, vx, vy);
    }
    canvas.addEventListener("pointerup", release);
    canvas.addEventListener("pointercancel", release);
    canvas.addEventListener("wheel", function (e) {
      e.preventDefault();                   // the page does not scroll, so the wheel belongs to the map
      anim = null; userMoved = true;
      var dy = e.deltaMode === 1 ? e.deltaY * 16 : e.deltaY;
      var p = local(e);
      zoomAbout(p.x, p.y, Math.exp(-dy * WHEEL_ZOOM));
      kick();
    }, { passive: false });
    function zoomCentre(f) { userMoved = true; moveTo(cam.x, cam.y, cam.s * f); }
    canvas.addEventListener("keydown", function (e) {
      if (e.ctrlKey || e.metaKey || e.altKey) return;   // Ctrl - and Alt Left are the browser's zoom and Back
      var k = e.key, step = KEY_PAN_PX / cam.s;
      if (k === "ArrowLeft") moveTo(cam.x - step, cam.y, cam.s);
      else if (k === "ArrowRight") moveTo(cam.x + step, cam.y, cam.s);
      else if (k === "ArrowUp") moveTo(cam.x, cam.y - step, cam.s);
      else if (k === "ArrowDown") moveTo(cam.x, cam.y + step, cam.s);
      else if (k === "+" || k === "=") zoomCentre(BUTTON_ZOOM);
      else if (k === "-" || k === "_") zoomCentre(1 / BUTTON_ZOOM);
      else if (k === "0") { userMoved = false; moveTo(O.width / 2, O.height / 2, fitScale); }
      else return;
      userMoved = userMoved || k !== "0";
      e.preventDefault();
    });
    zin.addEventListener("click", function () { zoomCentre(BUTTON_ZOOM); });
    zout.addEventListener("click", function () { zoomCentre(1 / BUTTON_ZOOM); });
    zfit.addEventListener("click", function () { userMoved = false; moveTo(O.width / 2, O.height / 2, fitScale); });

    // ---- draw --------------------------------------------------------------
    var snap = document.createElement("canvas"), snapCam = null, colours = null;
    function readColours() {
      var css = getComputedStyle(root), col = {};
      ["--panel", "--paper", "--line", "--ink", "--nw-halt", "--board"].concat(GROUPS.map(function (g) { return g.v; }))
        .forEach(function (n) { col[n] = css.getPropertyValue(n).trim(); });
      return col;
    }
    function sizeCanvas() {
      var dpr = window.devicePixelRatio || 1, v = viewSize();
      var W = Math.max(1, Math.round(v.w * dpr)), H = Math.max(1, Math.round(v.h * dpr));
      if (canvas.width !== W || canvas.height !== H) { canvas.width = W; canvas.height = H; snapCam = null; }
      return { dpr: dpr, W: W, H: H, v: v };
    }
    function grow(spec, s) { return clamp(spec.min + spec.perScale * s, spec.min, spec.max); }

    // The full vector render, run when the camera is at rest.
    function render() {
      var t0 = performance.now();
      var z = sizeCanvas(), dpr = z.dpr, W = z.W, H = z.H, v = z.v;
      colours = colours || readColours();
      var g = canvas.getContext("2d");
      var s = cam.s * dpr, ox = W / 2 - cam.x * s, oy = H / 2 - cam.y * s;
      var view = { x0: cam.x - v.w / 2 / cam.s, x1: cam.x + v.w / 2 / cam.s, y0: cam.y - v.h / 2 / cam.s, y1: cam.y + v.h / 2 / cam.s };

      g.setTransform(1, 0, 0, 1, 0, 0);
      g.fillStyle = colours["--panel"]; g.fillRect(0, 0, W, H);
      g.setTransform(s, 0, 0, s, ox, oy);
      g.lineJoin = "round"; g.lineCap = "round";
      g.fillStyle = colours["--paper"]; g.fill(outline);
      g.strokeStyle = colours["--line"]; g.lineWidth = 1.5 * dpr / s; g.stroke(outline);
      var lw = grow(LINE_W, cam.s) * dpr / s;
      // A hairline's round cap and join cannot be seen, and 56,061 ways carry 112,122
      // caps: butt and bevel under SMALL_PX took all India from 106 to 88 ms at 4x CPU.
      var thin = grow(LINE_W, cam.s) < SMALL_PX;
      g.lineCap = thin ? "butt" : "round"; g.lineJoin = thin ? "bevel" : "round";
      var cells = D.cells.filter(function (c) { return c.x1 >= view.x0 && c.x0 <= view.x1 && c.y1 >= view.y0 && c.y0 <= view.y1; });
      GROUPS.forEach(function (grp) {
        g.strokeStyle = colours[grp.v]; g.lineWidth = lw;
        g.setLineDash(grp.dash ? grp.dash.map(function (d) { return d * dpr / s; }) : []);
        cells.forEach(function (c) { if (c.paths[grp.id]) g.stroke(c.paths[grp.id]); });
      });
      g.setLineDash([]);

      // Dots and labels in screen space, so they keep their size at every zoom.
      g.setTransform(1, 0, 0, 1, 0, 0);
      var r = grow(DOT_R, cam.s) * dpr, seen = [];
      [false, true].forEach(function (halt) {
        g.fillStyle = colours[halt ? "--nw-halt" : "--ink"];
        g.beginPath();
        D.stations.forEach(function (st) {
          if (st.halt !== halt) return;
          var x = st.x * s + ox, y = st.y * s + oy;
          if (x < -r || y < -r || x > W + r || y > H + r) return;
          // Under SMALL_PX a square cannot be told from a circle and costs a fraction to
          // rasterise: 155 ms to 109 ms from click to frame for all India at 390 px, 4x CPU.
          if (r < SMALL_PX * dpr) g.rect(x - r, y - r, 2 * r, 2 * r); else { g.moveTo(x + r, y); g.arc(x, y, r, 0, 2 * Math.PI); }
          seen.push(st);
        });
        g.fill();
      });
      if (cam.s >= LABEL_MIN_SCALE) drawLabels(g, s, ox, oy, r, dpr, W, H, seen);
      if (selected) {
        var sx = selected.x * s + ox, sy = selected.y * s + oy;
        g.strokeStyle = colours["--board"]; g.lineWidth = 3 * dpr;
        g.beginPath(); g.arc(sx, sy, RING_R * dpr, 0, 2 * Math.PI); g.stroke();
        g.strokeStyle = colours["--ink"]; g.lineWidth = 1 * dpr;
        g.beginPath(); g.arc(sx, sy, (RING_R + 2) * dpr, 0, 2 * Math.PI); g.stroke();
      }

      snap.width = W; snap.height = H;
      snap.getContext("2d").drawImage(canvas, 0, 0);
      snapCam = { x: cam.x, y: cam.y, s: cam.s };
      canvas.dataset.renders = String(+(canvas.dataset.renders || 0) + 1);   // read by verify_network.py
      canvas.dataset.renderMs = (performance.now() - t0).toFixed(1);
      canvas.dataset.cam = [cam.x, cam.y, cam.s, fitScale].map(function (v) { return v.toFixed(3); }).join(" ");
    }

    // Greedy labels: every visible dot is an obstacle first, then the selected
    // station, stations, then halts each take the first free side, right or left.
    var widths = new Map();
    function drawLabels(g, s, ox, oy, r, dpr, W, H, seen) {
      g.font = LABEL_FONT.replace(/(\d+)px/, function (m, n) { return n * dpr + "px"; });
      g.textBaseline = "middle";
      var cell = LABEL_CELL * dpr, grid = new Map();
      function cellsOf(b, fn) {
        for (var cx = Math.floor(b.x0 / cell); cx <= Math.floor(b.x1 / cell); cx++)
          for (var cy = Math.floor(b.y0 / cell); cy <= Math.floor(b.y1 / cell); cy++) if (fn(cx + "," + cy) === false) return false;
        return true;
      }
      function free(b) {
        return cellsOf(b, function (k) {
          var list = grid.get(k);
          // Boxes that only touch do not overlap: a label sits flush beside its own dot.
          return !list || list.every(function (o) { return o.x1 <= b.x0 || o.x0 >= b.x1 || o.y1 <= b.y0 || o.y0 >= b.y1; });
        });
      }
      function fits(b) { return b.x0 >= 0 && b.x1 <= W && b.y0 >= 0 && b.y1 <= H && free(b); }
      function take(b) { cellsOf(b, function (k) { (grid.get(k) || grid.set(k, []).get(k)).push(b); }); }
      var pad = LABEL_PAD * dpr;
      // The selected station's obstacle is its ring, so neither its label nor a neighbour's runs under the ring.
      var ringR = (RING_R + 3) * dpr;
      // The floating buttons, shadow included, are an obstacle too: no label runs under them.
      var cb = canvas.getBoundingClientRect(), kb = ctl.getBoundingClientRect(), sh = 5;
      take({ x0: (kb.left - cb.left) * dpr - pad, x1: (kb.right - cb.left + sh) * dpr + pad, y0: (kb.top - cb.top) * dpr - pad, y1: (kb.bottom - cb.top + sh) * dpr + pad });
      function radius(st) { return st === selected ? ringR : r; }
      seen.forEach(function (st) { var x = st.x * s + ox, y = st.y * s + oy, rr = radius(st); take({ x0: x - rr - pad, x1: x + rr + pad, y0: y - rr - pad, y1: y + rr + pad }); });
      var order = selected ? [selected].concat(D.labelOrder) : D.labelOrder;
      var h = 14 * dpr, placed = [];
      for (var i = 0; i < order.length; i++) {
        var st = order[i], text = st.name || st.code;
        if (!text || (i > 0 && st === selected)) continue;
        var x = st.x * s + ox, y = st.y * s + oy;
        if (x < 0 || y < 0 || x > W || y > H) continue;
        var w = widths.get(text);
        if (w === undefined) { w = g.measureText(text).width / dpr; widths.set(text, w); }
        w *= dpr;
        var rr = radius(st);
        var right = { x0: x + rr + pad, x1: x + rr + pad + w, y0: y - h / 2, y1: y + h / 2, tx: x + rr + pad, align: "left" };
        var left = { x0: x - rr - pad - w, x1: x - rr - pad, y0: y - h / 2, y1: y + h / 2, tx: x - rr - pad, align: "right" };
        var b = fits(right) ? right : fits(left) ? left : null;
        if (!b) continue;
        take(b);
        placed.push({ b: b, text: text });
      }
      g.lineJoin = "round"; g.lineWidth = 3 * dpr; g.strokeStyle = colours["--paper"]; g.fillStyle = colours["--ink"];
      placed.forEach(function (p) { g.textAlign = p.b.align; g.strokeText(p.text, p.b.tx, (p.b.y0 + p.b.y1) / 2); g.fillText(p.text, p.b.tx, (p.b.y0 + p.b.y1) / 2); });
      canvas.dataset.labels = String(placed.length);
    }

    // While the camera moves: the last full render, moved and scaled to match.
    function blit() {
      var z = sizeCanvas(), dpr = z.dpr, W = z.W, H = z.H;
      if (!snapCam) { render(); return; }
      var g = canvas.getContext("2d"), f = cam.s / snapCam.s;
      g.setTransform(1, 0, 0, 1, 0, 0);
      g.fillStyle = colours["--panel"]; g.fillRect(0, 0, W, H);
      var dx = W / 2 * (1 - f) + (snapCam.x - cam.x) * cam.s * dpr, dy = H / 2 * (1 - f) + (snapCam.y - cam.y) * cam.s * dpr;
      g.drawImage(snap, dx, dy, W * f, H * f);
    }

    // ---- find --------------------------------------------------------------
    // "Section" puts it in the list the empty menu shows (core.js query()).
    Rails.search.add([{ label: "Show all of India", hint: "Section", hash: "india" },
                      { label: "Rails page: Indian Railways, end to end", hint: "Page", href: "index.html" }]);
    Rails.search.add(D.stations.map(function (s) {
      return { label: (s.code ? s.code + " · " : "") + (s.name || "No name"), hint: s.halt ? "Halt" : "Station", hash: s.key };
    }));

    function pick(p) {
      var v = viewSize(), best = null, bd = HIT_RADIUS_PX;
      D.stations.forEach(function (st) {
        var d = Math.hypot((st.x - cam.x) * cam.s + v.w / 2 - p.x, (st.y - cam.y) * cam.s + v.h / 2 - p.y);
        if (d <= bd) { bd = d; best = st; }
      });
      return best;
    }

    function flyTo(s) {
      var scale = Math.max(cam.s, FLY_SCALE), dy = 0;
      if (sheet.open) {
        // Centre the station in the part of the map the sheet leaves uncovered.
        var r = canvas.getBoundingClientRect();
        dy = (Math.min(r.bottom, sheet.getBoundingClientRect().top) - r.top - r.height) / 2;
      }
      userMoved = true;
      moveTo(s.x, s.y - dy / scale, scale);
    }

    // The card is the top layer. Opening one pushes its hash; Close, Esc and Back
    // take it off, and Back never leaves the page while a card is open
    // (ui-tips predictive back). Search sets the hash through core.js.
    function closeCard() {
      if (history.state && history.state.nw) history.back();
      else { history.replaceState(null, "", location.pathname + location.search); route(); }
    }
    var watcher = null;
    function armClose() {
      if (watcher || phone.matches || !("CloseWatcher" in window)) return;
      watcher = new CloseWatcher();
      watcher.onclose = function () { watcher = null; closeCard(); };
    }
    function disarmClose() { if (watcher) { var w = watcher; watcher = null; w.destroy(); } }
    // Without CloseWatcher: Esc closes the card unless a dialog took the key first.
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && selected && !watcher && !e.defaultPrevented && !document.querySelector("dialog[open]")) closeCard();
    });

    function openSheet(what) {
      sheet.dataset.holds = what;
      if (what === "card") sheet.replaceChildren(card);
      else { key.open = true; sheet.replaceChildren(key, credit); }
      if (!sheet.open) sheet.showModal();
    }
    sheet.addEventListener("close", function () {
      var held = sheet.dataset.holds;
      sheet.dataset.holds = "";
      root.append(card, key, credit);       // back into the page grid
      fitKey();                             // resize fires before the width change, so measure again now
      if (held === "card" && selected) closeCard();   // Esc, Back or the scrim closed it
    });
    Rails.closeOnBackdrop(sheet);
    keyBtn.addEventListener("click", function () { openSheet("key"); });
    phone.addEventListener("change", function () {
      if (sheet.open) { sheet.dataset.holds = ""; sheet.close(); }
      if (selected) { if (phone.matches) { disarmClose(); openSheet("card"); } else armClose(); }
    });

    function route() {
      var k = Rails.hashId();
      var s = D.byKey[k] || null;
      selected = s;
      showCard(s);
      fitKey();
      if (s) {
        if (phone.matches) openSheet("card"); else armClose();
        flyTo(s);                           // also when it is open already: search flies back to it
        return;
      }
      disarmClose();
      if (sheet.open && sheet.dataset.holds === "card") sheet.close();
      if (k === "india") {
        // An action, not a place: the hash goes, so Close never lands back on it
        // and choosing it again changes the hash and runs again.
        userMoved = false; moveTo(O.width / 2, O.height / 2, fitScale);
        history.replaceState(null, "", location.pathname + location.search);
      }
      else render();
    }
    window.addEventListener("hashchange", function () {
      var k = Rails.hashId();
      // An id the map does not own, such as the skip link's #nw-map, is not a route.
      if (k && k !== "india" && !D.byKey[k] && document.getElementById(k)) return;
      // A card opened by search over the bare map is one layer above it, as a
      // tapped card is, so Close goes back and the first Back works (finding 13).
      if (D.byKey[k] && !selected && !history.state) history.replaceState({ nw: 1 }, "");
      route();
    });

    // Redraw on resize and on a theme change (core.js sets data-theme on <html>).
    function restyle() { colours = null; render(); }
    new ResizeObserver(function () { fit(!userMoved); render(); }).observe(map);
    new MutationObserver(restyle).observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", restyle);

    fit(true);
    route();
  });
})();
