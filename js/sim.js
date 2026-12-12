/* ============================================================================
   RAILS · SIMULATOR
   ----------------------------------------------------------------------------
   Slice 4. Two layouts in the #simulator mount. Aspects are derived from track
   occupancy after every step, never stored:

     · RULES     every rule the code applies, with the research.md rows behind
                 it. The table under the diagram is built from this list, and a
                 rule the ledger does not support is tagged unconfirmed there
     · AUTO      a double-line automatic section, signals 1–5 numbered as in the
                 GR 9.16 diagrams, three or four aspects. The model tracks three
                 signals past the drawing so signal 5 can run its whole sequence
     · STATION   an absolute-block station on Southern Railway's rules: Distant,
                 Home with route indicator and calling-on, main and loop
                 Starters, Advanced Starter
     · ENGINE    step, add, hold, pass an "A" signal at red, calling-on
     · DRAW      signal heads, markers, route indicator, track circuits, trains.
                 The aspect colour tokens are defined and used here only

   A refused action is an inline line above the diagram, never a dialog.
   Nothing is written to storage.

   Public namespace: window.Rails
   ========================================================================== */
(function () {
  "use strict";

  var SVG_NS = "http://www.w3.org/2000/svg";
  var EXIT = "exit";

  /* ---- pace --------------------------------------------------------------- */
  var RUN_MS = 700;          // one step per 0.7 s on Run: long enough to read each aspect change
  var MAX_TRAINS = 3;        // a fourth adds clutter, not a new situation
  var LOG_MAX = 8;

  // A train never closes to within this many empty cells of the one ahead.
  // C9-14 (SR): a train following through on an "A" signal at red keeps at
  // least 150 m or two OHE spans behind. Cells are not to scale, so one cell.
  var GAP_CELLS = 1;

  /* ---- automatic section geometry, in cells ------------------------------- */
  // A cell is no fixed distance: the GR 9.16 diagrams are "not drawn to scale"
  // and show no overlap, so they fix the order of aspects only (IX-D).
  var APPROACH_CELLS = 3;
  var OVERLAP_CELLS = 1;     // the overlap track circuit beyond each signal, >= 120 m (C9-04, C9-05)
  var BLOCK_CELLS = 3;
  var DRAWN_SIGNALS = 5;     // signals 1 to 5, as numbered in the diagrams (C9-36)
  var TRACKED_SIGNALS = 8;   // 5 + 3: a four-aspect signal needs the train three signals on to show green again
  var AUTO_CELL_W = 41;
  var AUTO_X0 = 20;
  var AUTO_Y = 190;

  /* ---- station geometry, in SVG units ------------------------------------- */
  var MAIN_Y = 270;
  var LOOP_Y = 110;

  /* ---- signal heads -------------------------------------------------------- */
  var LAMP_R = 6.5;
  var LAMP_PITCH = 16;
  var HEAD_PAD = 4.5;
  var HEAD_W = 23;
  var MARK_R = 8;
  var POST = 38;             // head bottom sits this far above the rail, leaving room for a marker
  // Labels under the rail: track circuit names clear the train glyph (18 units tall), aspect letters below them.
  var TC_LABEL_DY = 23;
  var ASPECT_LABEL_DY = 41;

  // Lamp colours top to bottom, and which lamps each aspect lights.
  var HEADS = {
    // C3-47 / C9-41: yellow, green, yellow, red; Attention lights the top and third, Caution the third only.
    four: { lamps: ["y", "g", "y", "r"], lit: { R: [3], Y: [2], YY: [0, 2], G: [1] } },
    // C3-259: GR 3.08(4)'s figure, green, yellow, red from the top.
    three: { lamps: ["g", "y", "r"], lit: { R: [2], Y: [1], G: [0] } },
    // C3-32: yellow, green, yellow and no red. Which yellow is Caution is not stated (an unconfirmed row in RULES).
    distant: { lamps: ["y", "g", "y"], lit: { Y: [2], YY: [0, 2], G: [1] } }
  };

  var WORD = { R: "red", Y: "single yellow", YY: "double yellow", G: "green" };
  // GR 3.08(4)(c), C3-46. Three-aspect Stop signals use the same words without Attention (C3-45).
  var MEANING = {
    R: "Stop.",
    Y: "Caution: proceed, be prepared to stop at the next Stop signal.",
    YY: "Attention: proceed, prepared to pass the next signal at the speed set by special instructions.",
    G: "Proceed."
  };

  /* ======================================================================
     1. RULES
     ====================================================================== */
  // "src" lists research.md row IDs. "primary" means each row is primary and
  // says what the text says; "unconfirmed" means the simulator needed something
  // the ledger does not say, and the text names the gap.
  var RULES = [
    { layout: "auto", src: "C3-138, C9-36, C9-38", conf: "primary",
      text: "An automatic signal normally shows green (Proceed). All five are green while the train is still in rear of signal 1." },
    { layout: "auto", src: "C9-40, C9-03", conf: "primary",
      text: "A signal turns red as soon as the train has passed it." },
    { layout: "auto", src: "C9-39", conf: "primary",
      text: "Four-aspect: the signal just passed is red, the one behind it single yellow, the next double yellow, the rest green. Behind the train: R, Y, YY, G." },
    { layout: "auto", src: "C9-37", conf: "primary",
      text: "Three-aspect: the signal just passed is red, the one behind it yellow, the rest green. Behind the train: R, Y, G." },
    { layout: "auto", src: "C9-05", conf: "primary",
      text: "On SR a signal is controlled by the track circuit up to the next signal plus the overlap track circuit beyond it, so a train in that overlap still holds it at red." },
    { layout: "auto", src: "C3-47, C9-41", conf: "primary",
      text: "Four-aspect head, top to bottom: yellow, green, yellow, red. Double yellow lights the top and third lamps, single yellow the third only." },
    { layout: "auto", src: "C3-90", conf: "primary",
      text: "Automatic signals carry the “A” marker, black on a white disc." },
    { layout: "auto", src: "C9-09", conf: "primary",
      text: "At an “A” signal at red: stop in rear, wait 1 minute by day or 2 by night, sound the code whistle, exchange signals with the Guard, then proceed with great caution as far as the line is clear." },
    { layout: "auto", src: "C9-13, C9-11", conf: "primary",
      text: "Past it, at most 15 km/h on SR even in good visibility, and never above 10 km/h when the line ahead cannot be seen." },
    { layout: "auto", src: "C9-14", conf: "primary",
      text: "On SR a train following through keeps at least 150 m or two OHE spans behind the train ahead. Drawn as one empty cell." },
    { layout: "auto", src: "C9-12", conf: "primary",
      text: "The Loco Pilot stays cautious up to the next Stop signal and acts on it only after reaching it, even if it shows off." },

    { layout: "station", src: "C3-137", conf: "primary",
      text: "Home, Starters and Advanced Starter normally show their most restrictive aspect, red." },
    { layout: "station", src: "C3-139", conf: "primary",
      text: "No signal goes off until the facing points are set and locked, the trailing points set, and the line clear of obstruction." },
    { layout: "station", src: "C3-142, C3-143, C3-144", conf: "primary",
      text: "For a train that has not stopped, the Home goes off only if the line is clear for an adequate distance beyond the Starter: at least 120 m with multiple-aspect signals. Once the train has stopped at the Home, clear up to the Starter is enough." },
    { layout: "station", src: "C3-148, C3-61", conf: "primary",
      text: "The Advanced Starter is the Last Stop signal and goes off only with Line Clear from the station ahead." },
    { layout: "station", src: "C3-64", conf: "primary",
      text: "On SR departure signals go off outermost first: the Advanced Starter, then the Starter behind it." },
    { layout: "station", src: "C3-27, C3-28, C3-29, C3-37", conf: "primary",
      text: "Distant, in single-Distant Absolute Block territory: single yellow while the Home is at red; double yellow when the train is received on the main to stop at the Starter, or on the loop; green when the block section ahead is clear and the train runs through on the main." },
    { layout: "station", src: "C3-32, C3-92", conf: "primary",
      text: "The Distant has no red lamp: yellow, green, yellow from the top, with a “P” marker." },
    { layout: "station", src: "C3-52", conf: "primary",
      text: "On SR, Home at double yellow for the main: stop at the main Starter, at no more than 50 km/h over the facing points." },
    { layout: "station", src: "C3-51", conf: "primary",
      text: "On SR, Home at double yellow for the loop: stop at the loop Starter or run through the loop, 15 km/h over the facing points unless special instructions allow more." },
    { layout: "station", src: "C3-53", conf: "primary",
      text: "On SR, Home at green: block section ahead clear, run through on the main at the maximum permitted speed." },
    { layout: "station", src: "C3-105, C3-106", conf: "primary",
      text: "On SR the route indicator shows a route only when its signal is off: a row of white lights toward the diverging side, and nothing for the straight route." },
    { layout: "station", src: "C3-152, C3-74, C3-75, C3-95", conf: "primary",
      text: "The calling-on goes off only after the train has stopped at the Home. The Home stays at red, and the Loco Pilot draws ahead with caution, ready to stop short of any obstruction. At on it shows no light; it carries a “C” marker." },
    { layout: "station", src: "C3-134", conf: "primary",
      text: "A signal taken off is not put back until the whole train has passed it, except to avert an accident. The simulator refuses route and departure changes that would do that." },

    { layout: "both", src: "C3-259", conf: "primary",
      text: "The three-lamp head is drawn green, yellow, red from the top, as GR 3.08(4)’s figure shows it." },
    { layout: "station", src: "C3-45", conf: "unconfirmed",
      text: "Starters and Advanced Starter show green when off. The ledger gives a three-aspect Stop signal’s aspects (C3-45) but not which one a departure signal shows when off." },
    { layout: "station", src: "C3-54", conf: "unconfirmed",
      text: "The Home never shows single yellow here. SR has a Caution aspect for the main (C3-54), but the ledger does not say when it is used instead of double yellow." },
    { layout: "station", src: "C8-01, C8-02, C8-06, C14-28", conf: "unconfirmed",
      text: "Line Clear is granted whenever the block section ahead is empty, and a second train is admitted only while the section in rear is empty. Chapter VIII also requires the last train complete and the necessary signals back at \u201con\u201d, and for this layout the line clear up to the outermost facing points, or the Block Section Limit Board if there is one (C8-06). GR 14.10 also lets the station in advance close the section only once it is satisfied that the train has arrived complete (C14-28). The model checks only that the sections in rear are empty; it tests neither the last train complete nor its signals back at \u201con\u201d." },
    { layout: "station", src: "C3-76, C3-77, G-08", conf: "unconfirmed",
      text: "The calling-on lamp is drawn yellow. The open-line rule names no colour (C3-76); “miniature yellow” is the DFC rulebook’s wording (C3-77)." },
    { layout: "station", src: "C3-32", conf: "unconfirmed",
      text: "The Distant’s single yellow lights the lower yellow lamp, by analogy with the four-aspect head. C3-32 gives the lamp order, not which yellow is Caution." },
    { layout: "station", src: "C3-106", conf: "unconfirmed",
      text: "The route indicator is drawn as five lamps at 45 degrees. C3-106 says “a row of white lights”, not how many or at what angle." },
    { layout: "station", src: "C3-74", conf: "unconfirmed",
      text: "After the calling-on, the train is shown under caution until it reaches the Starter. C3-74 says “draw ahead with caution” but not where that ends." },
    { layout: "station", src: "not in research.md", conf: "unconfirmed",
      text: "Points lock while a train stands on them, and the route releases once the train is on the main line or loop, so each train needs its own route. That is interlocking practice, not a ledger row." }
  ];

  function asp(a, why, src, unconfirmed) {
    return { a: a, why: why, src: src, unconfirmed: !!unconfirmed };
  }

  function occupancy(m) {
    var occ = {};
    m.trains.forEach(function (t) {
      var tc = m.L.cells[t.cell].tc;
      if (!occ[tc]) occ[tc] = t.id;
    });
    return occ;
  }

  function trainAt(m, cellId, except) {
    for (var i = 0; i < m.trains.length; i++) {
      if (m.trains[i] !== except && m.trains[i].cell === cellId) return m.trains[i];
    }
    return null;
  }

  function trainsIn(m, tcs) {
    return m.trains.filter(function (t) { return tcs.indexOf(m.L.cells[t.cell].tc) >= 0; });
  }

  /* ======================================================================
     2. AUTOMATIC SECTION
     ====================================================================== */
  var AUTO = (function () {
    var cells = {}, n = 0, sigX = {};
    var drawnCells = APPROACH_CELLS + DRAWN_SIGNALS * (OVERLAP_CELLS + BLOCK_CELLS);

    function add(tc) {
      var id = "c" + n;
      cells[id] = { id: id, tc: tc, ord: n, x: AUTO_X0 + (n + 0.5) * AUTO_CELL_W, y: AUTO_Y, drawn: n < drawnCells, sig: null, nxt: null };
      if (n > 0) cells["c" + (n - 1)].nxt = id;
      n += 1;
    }
    var i;
    for (i = 0; i < APPROACH_CELLS; i++) add("A");
    for (var k = 1; k <= TRACKED_SIGNALS; k++) {
      cells["c" + (n - 1)].sig = String(k);
      sigX[k] = AUTO_X0 + n * AUTO_CELL_W;
      for (i = 0; i < OVERLAP_CELLS; i++) add(k + ".ol");
      for (i = 0; i < BLOCK_CELLS; i++) add(k + ".b");
    }

    function aspects(m) {
      var occ = occupancy(m), A = {};
      for (var k = TRACKED_SIGNALS; k >= 1; k--) {
        var own = occ[k + ".ol"] || occ[k + ".b"];
        var ol = occ[(k + 1) + ".ol"];
        if (own) { A[k] = asp("R", own + " has passed it", "C9-40"); continue; }
        if (ol) { A[k] = asp("R", ol + " is in the overlap beyond signal " + (k + 1) + ", which is part of what controls this signal", "C9-05"); continue; }
        // Beyond the last tracked signal the line is taken as clear.
        var next = k === TRACKED_SIGNALS ? "G" : A[k + 1].a;
        if (next === "R") A[k] = asp("Y", "signal " + (k + 1) + " is red", m.aspects === 4 ? "C9-39" : "C9-37");
        else if (next === "Y" && m.aspects === 4) A[k] = asp("YY", "signal " + (k + 1) + " is single yellow", "C9-39");
        else if (next === "G") A[k] = asp("G", "the line is clear to signal " + (k + 1) + " and its overlap, and signal " + (k + 1) + " is green", "C3-138");
        else A[k] = asp("G", "signal " + (k + 1) + " is " + (m.aspects === 4 ? "double yellow" : "yellow"), m.aspects === 4 ? "C9-39" : "C9-37");
      }
      return A;
    }

    function where(m, t) {
      var tc = cells[t.cell].tc;
      if (tc === "A") return "approaching signal 1";
      var k = parseInt(tc, 10);
      var off = k > DRAWN_SIGNALS ? " (off the drawing)" : "";
      return (/\.ol$/.test(tc) ? "in the overlap beyond signal " : "past signal ") + k + off;
    }

    return {
      id: "auto",
      cells: cells,
      sigX: sigX,
      entry: "c0",
      signals: (function () { var s = []; for (var k = 1; k <= DRAWN_SIGNALS; k++) s.push(String(k)); return s; })(),
      init: function (m, opts) { m.aspects = opts.aspects || 4; },
      next: function (m, t, id) { return cells[id].nxt || EXIT; },
      aspects: aspects,
      canAdd: function (m) {
        for (var i = 0; i <= GAP_CELLS; i++) {
          var u = trainAt(m, "c" + i);
          if (u) return "The entry is occupied by " + u.id + ". Step until it has moved on, then add the next train.";
        }
        return null;
      },
      onPass: function () {},
      onEnter: function () {},
      where: where,
      sigName: function (s) { return "Signal " + s; }
    };
  })();

  /* ======================================================================
     3. STATION
     ====================================================================== */
  var STATION = (function () {
    // id, track circuit, x, y, signal at the far end of the cell
    var rows = [
      ["TA0", "TA", 40, MAIN_Y], ["TA1", "TA", 90, MAIN_Y], ["TA2", "TA", 140, MAIN_Y, "D"],
      ["TB0", "TB", 200, MAIN_Y], ["TB1", "TB", 250, MAIN_Y], ["TB2", "TB", 300, MAIN_Y, "H"],
      ["TP0", "TP", 365, MAIN_Y],
      ["TM0", "TM", 445, MAIN_Y], ["TM1", "TM", 505, MAIN_Y], ["TM2", "TM", 565, MAIN_Y, "SM"],
      ["TL0", "TL", 495, LOOP_Y], ["TL1", "TL", 555, LOOP_Y], ["TL2", "TL", 615, LOOP_Y, "SL"],
      ["TX0", "TX", 745, MAIN_Y], ["TX1", "TX", 790, MAIN_Y, "AS"],
      ["TS0", "TS", 855, MAIN_Y], ["TS1", "TS", 905, MAIN_Y], ["TS2", "TS", 955, MAIN_Y]
    ];
    var ORD = { TA: 0, TB: 3, TP: 6, TM: 7, TL: 7, TX: 10, TS: 12 };
    var NEXT = { TA0: "TA1", TA1: "TA2", TA2: "TB0", TB0: "TB1", TB1: "TB2", TB2: "TP0",
      TM0: "TM1", TM1: "TM2", TM2: "TX0", TL0: "TL1", TL1: "TL2", TL2: "TX0",
      TX0: "TX1", TX1: "TS0", TS0: "TS1", TS1: "TS2" };
    var cells = {};
    rows.forEach(function (r) {
      cells[r[0]] = { id: r[0], tc: r[1], ord: ORD[r[1]] + Number(r[0].slice(2)), x: r[2], y: r[3], drawn: true, sig: r[4] || null };
    });

    var NAMES = { D: "Distant", H: "Home", SM: "Main Starter", SL: "Loop Starter", AS: "Advanced Starter" };
    var LINE_TC = { main: "TM", loop: "TL" };
    var STARTER = { main: "SM", loop: "SL" };

    function stoppedAtHome(m) {
      var t = trainAt(m, "TB2");
      return !!(t && t.stoodAt === "H");
    }

    function aspects(m) {
      var occ = occupancy(m), A = {};
      // Departure first, because the Starter depends on the Advanced Starter (C3-64).
      if (m.dep === "none") A.AS = asp("R", "no departure is set", "C3-137");
      else if (occ.TS) A.AS = asp("R", "no Line Clear: " + occ.TS + " is in the block section ahead", "C3-148");
      else A.AS = asp("G", "Line Clear from the station ahead", "C3-148", true);

      ["main", "loop"].forEach(function (line) {
        var id = STARTER[line];
        if (m.dep !== line) A[id] = asp("R", "no departure is set from the " + line + (line === "main" ? " line" : ""), "C3-137");
        else if (A.AS.a === "R") A[id] = asp("R", "the Advanced Starter is not off, and on SR the outermost signal goes off first", "C3-64");
        else if (occ.TX) A[id] = asp("R", occ.TX + " is on the line to the Advanced Starter", "C3-139");
        else A[id] = asp("G", "the Advanced Starter is off and the line to it is clear", "C3-64", true);
      });

      var route = m.route;
      var other = route === "main" ? "loop" : "main";
      // The overlap beyond the Starter runs over the trailing points, so a departure from the other line takes it.
      var overlapClear = !occ.TX && m.dep !== other;
      var H;
      if (route === "none") H = asp("R", "no route is set, and no signal goes off before the facing points are set and locked", "C3-139");
      else if (occ.TP) H = asp("R", occ.TP + " is on the facing points", "C3-139");
      else if (occ[LINE_TC[route]]) H = asp("R", "the " + (route === "main" ? "main line" : "loop") + " is occupied by " + occ[LINE_TC[route]], "C3-139");
      else if (!overlapClear && !stoppedAtHome(m)) {
        H = asp("R", "the overlap beyond the " + (route === "main" ? "main" : "loop") + " Starter is not clear" +
          (occ.TX ? " (" + occ.TX + " is on it)" : " (the trailing points are set for the " + other + " departure)") +
          ", and no train has stopped at the Home yet", "C3-142");
      } else if (route === "loop") H = asp("YY", "received on the loop: stop at the loop Starter or run through the loop, 15 km/h over the facing points", "C3-51");
      else if (A.SM.a !== "R") H = asp("G", "block section ahead clear: run through on the main at the maximum permitted speed", "C3-53");
      else H = asp("YY", "received on the main to stop at the main Starter, at no more than 50 km/h over the facing points", "C3-52");
      if (H.a !== "R" && !overlapClear) H.why += "; the overlap is not clear, but the train has stopped at the Home, so clear up to the Starter is enough (C3-144)";
      A.H = H;

      if (H.a === "R") A.D = asp("Y", "the Home is at red: proceed, be prepared to stop at it", "C3-27");
      else if (H.a === "G") A.D = asp("G", "the block section ahead is clear and the train runs through on the main", "C3-29");
      else A.D = asp("YY", route === "loop" ? "the train is received on the loop, to stop at the loop Starter or run through" : "the train is received on the main to stop at the Starter", "C3-28");

      // C3-105: a route only when the signal is off. C3-106: nothing for the straight route.
      A.RI = H.a !== "R" && route === "loop";
      A.CO = m.callOn;
      return A;
    }

    function where(m, t) {
      return {
        TA: "approaching the Distant", TB: "between the Distant and the Home", TP: "on the facing points",
        TM: "on the main line", TL: "on the loop", TX: "past the Starter", TS: "in the block section ahead"
      }[cells[t.cell].tc];
    }

    return {
      id: "station",
      cells: cells,
      entry: "TA0",
      signals: ["D", "H", "SM", "SL", "AS"],
      names: NAMES,
      init: function (m) { m.route = "none"; m.dep = "none"; m.callOn = false; },
      next: function (m, t, id) {
        if (id === "TP0") return (t.line || m.route) === "loop" ? "TL0" : "TM0";
        return NEXT[id] || EXIT;
      },
      aspects: aspects,
      canAdd: function (m) {
        var rear = trainsIn(m, ["TA", "TB"]);
        if (rear.length) return rear[0].id + " is still in the block section in rear of the Home, and Absolute Block admits one train there at a time. Step until it has passed the Home.";
        return null;
      },
      onPass: function (m, t, sig) {
        if (sig === "H") {
          t.line = m.route;
          if (m.callOn) { m.callOn = false; log(m, "Calling-on back to on behind " + t.id + ".", "C3-134"); }
        }
        if (sig === "AS") {
          m.dep = "none";
          log(m, t.id + " is in the block section. Its Line Clear is used, so the departure signals stay at red until the next departure is set.", "C3-148");
        }
      },
      onEnter: function (m, t, id) {
        var tc = cells[id].tc;
        if ((tc === "TM" || tc === "TL") && id.slice(2) === "0" && m.route !== "none") {
          m.route = "none";
          log(m, "Route released behind " + t.id + ": the next train needs its own route.", null);
        }
      },
      where: where,
      sigName: function (s) { return NAMES[s]; },
      lineTc: LINE_TC,
      starter: STARTER
    };
  })();

  /* ======================================================================
     4. ENGINE
     ====================================================================== */
  function log(m, text, src) {
    m.log.unshift({ step: m.stepNo, text: text, src: src });
    if (m.log.length > LOG_MAX) m.log.length = LOG_MAX;
  }

  function newModel(L, opts) {
    var m = { L: L, trains: [], stepNo: 0, nextId: 1, asp: {}, log: [] };
    L.init(m, opts || {});
    addTrain(m);
    return m;
  }

  function addTrain(m) {
    if (m.trains.length >= MAX_TRAINS) return "Three trains is the most this drawing holds. Step until one leaves.";
    var why = m.L.canAdd(m);
    if (why) return why;
    var t = { id: "T" + m.nextId, cell: m.L.entry, held: false, caution: false, authority: null, line: null, stoodAt: null, moved: false };
    m.nextId += 1;
    m.trains.push(t);
    recompute(m);
    log(m, t.id + " enters, " + m.L.where(m, t) + ".", null);
    return null;
  }

  // Free means: no other train in the cell, nor in the GAP_CELLS after it on this train's path.
  function blockedBy(m, t, cellId) {
    var c = cellId;
    for (var i = 0; i <= GAP_CELLS && c !== EXIT; i++) {
      var u = trainAt(m, c, t);
      if (u) return u;
      c = m.L.next(m, t, c);
    }
    return null;
  }

  function canPass(m, t, sig) {
    return m.asp[sig].a !== "R" || t.authority === sig;
  }

  function step(m) {
    m.stepNo += 1;
    // Front train first, so a following train sees where the leader has moved to.
    var order = m.trains.slice().sort(function (a, b) { return m.L.cells[b.cell].ord - m.L.cells[a.cell].ord; });
    order.forEach(function (t) {
      t.moved = false;
      if (t.held) return;
      var here = m.L.cells[t.cell];
      var sig = here.sig;
      if (sig && !canPass(m, t, sig)) return;
      var nx = m.L.next(m, t, t.cell);
      if (nx === EXIT) {
        m.trains.splice(m.trains.indexOf(t), 1);
        log(m, t.id + " has left the drawing.", null);
        return;
      }
      if (blockedBy(m, t, nx)) return;
      t.cell = nx;
      t.moved = true;
      t.stoodAt = null;
      if (sig) {
        if (t.authority === sig) {
          t.authority = null;
          t.caution = true;
          log(m, t.id + " passes " + m.L.sigName(sig) + " at red, with caution.", m.L.id === "auto" ? "C9-09" : "C3-74");
        }
        m.L.onPass(m, t, sig);
      }
      // Caution ends on reaching the next Stop signal; its aspect governs from there. C9-12 says so for an
      // automatic signal; for the calling-on the ledger does not say where caution ends (unconfirmed rule).
      if (t.caution && m.L.cells[nx].sig && m.L.cells[nx].sig !== "D") {
        t.caution = false;
        log(m, t.id + " has reached " + m.L.sigName(m.L.cells[nx].sig) + ": caution ends, and its aspect governs from here.", m.L.id === "auto" ? "C9-12" : null);
      }
      m.L.onEnter(m, t, nx);
    });
    recompute(m);
  }

  function recompute(m) {
    m.asp = m.L.aspects(m);
    m.trains.forEach(function (t) {
      var sig = m.L.cells[t.cell].sig;
      if (sig && m.asp[sig].a === "R" && t.authority !== sig) t.stoodAt = sig;
    });
  }

  function status(m, t) {
    if (t.held) return { k: "held", text: "held" };
    var sig = m.L.cells[t.cell].sig;
    if (t.authority) return { k: "authorised", text: "authorised to pass " + m.L.sigName(t.authority) + " at red" };
    if (sig && m.asp[sig].a === "R") return { k: "standing", at: sig, text: "standing at " + m.L.sigName(sig) + " (red)" };
    var nx = m.L.next(m, t, t.cell);
    var u = nx === EXIT ? null : blockedBy(m, t, nx);
    if (u) return { k: "waiting", text: "waiting behind " + u.id };
    if (t.caution) return { k: "caution", text: m.L.id === "auto" ? "under caution, at most 15 km/h on SR" : "drawing ahead with caution" };
    return { k: t.moved ? "running" : "ready", text: t.moved ? "running" : "ready" };
  }

  function standingAtRed(m) {
    var list = m.trains.filter(function (t) {
      var sig = m.L.cells[t.cell].sig;
      return sig && !t.held && !t.authority && m.asp[sig].a === "R" && t.stoodAt === sig;
    });
    return list.sort(function (a, b) { return m.L.cells[b.cell].ord - m.L.cells[a.cell].ord; });
  }

  /* ---- station controls ---------------------------------------------------- */
  function setRoute(m, r) {
    if (r === m.route) return null;
    var onPoints = trainsIn(m, ["TP"])[0];
    if (onPoints) return "The facing points are locked under " + onPoints.id + ", which is standing on them.";
    var approaching = trainsIn(m, ["TB"])[0];
    if (approaching && (m.asp.H.a !== "R" || m.callOn)) {
      return "The " + (m.callOn ? "calling-on" : "Home") + " is off for " + approaching.id + ", which has passed the Distant. A signal taken off is not put back until the whole train has passed it (C3-134).";
    }
    m.route = r;
    recompute(m);
    log(m, r === "none" ? "Route cancelled; the facing points lie normal." : "Route set for the " + (r === "main" ? "main line" : "loop") + ": facing points set and locked.", r === "none" ? null : "C3-139");
    return null;
  }

  function setDeparture(m, d) {
    if (d === m.dep) return null;
    if (m.dep !== "none") {
      var line = m.dep;
      var off = m.asp.AS.a !== "R" || m.asp[STATION.starter[line]].a !== "R";
      var relying = m.trains.filter(function (t) {
        var tc = m.L.cells[t.cell].tc;
        return tc === "TX" || (t.line === line && (tc === "TP" || tc === STATION.lineTc[line])) ||
          (tc === "TB" && m.route === line && m.asp.H.a !== "R");
      })[0];
      if (off && relying) {
        return "The departure signals are off for " + relying.id + ", which has not passed them. A signal taken off is not put back until the whole train has passed it (C3-134).";
      }
    }
    m.dep = d;
    recompute(m);
    log(m, d === "none" ? "Departure cancelled." : "Departure set from the " + (d === "main" ? "main line" : "loop") + ". The Advanced Starter goes off with Line Clear, then the Starter.", d === "none" ? null : "C3-64");
    return null;
  }

  function callingOn(m) {
    if (m.route === "none") return "Set a route first. The calling-on is a signal, and no signal goes off before the facing points are set and locked (C3-139).";
    if (m.asp.H.a !== "R") return "The Home is already off. The calling-on is for a train the Home holds at red (C3-74).";
    var t = trainAt(m, "TB2");
    if (!t || t.stoodAt !== "H") return "The calling-on goes off only after the train has stopped at the Home (C3-152), and no train is standing there yet.";
    if (m.callOn) return null;
    m.callOn = true;
    t.authority = "H";
    recompute(m);
    log(m, "Calling-on off for " + t.id + ". The Home stays at red; " + t.id + " draws ahead with caution, ready to stop short of any obstruction.", "C3-152, C3-74");
    return null;
  }

  function passAtRed(m) {
    var t = standingAtRed(m)[0];
    if (!t) return "No train is standing at an automatic signal at red. The rule applies only to a train that has stopped in rear of one (C9-09).";
    var sig = m.L.cells[t.cell].sig;
    t.authority = sig;
    recompute(m);
    log(m, t.id + " at signal " + sig + ": waited 1 minute by day or 2 by night, whistled and exchanged signals with the Guard. It may now go on at no more than 15 km/h on SR (10 km/h if the line ahead cannot be seen), as far as the line is clear.", "C9-09, C9-13, C9-11");
    return null;
  }

  /* ======================================================================
     5. DRAW
     ====================================================================== */
  var STYLE = [
    // Aspect colours: a copy of ASPECT, LAMP_OFF and HOUSING in js/draw.js, which does not export them
    // and is not loaded by index.html yet. Change both together. Lamps sit on a black head in both
    // themes, so one set serves both; these tokens are used by .sim-lamp and nothing else on the page.
    ".sim{--asp-red:#e8281e;--asp-yellow:#ffc400;--asp-green:#17b556;--asp-white:#f4f7ff;--asp-dark:#2b2e34;--sim-head:#121316;--sim-plate:#ffffff;--sim-plate-ink:#141414}",
    // .sim-group sets display:flex, which would otherwise beat the hidden attribute.
    ".sim [hidden]{display:none!important}",
    ".sim-bar{display:flex;flex-wrap:wrap;gap:10px 18px;align-items:center;margin:0 0 12px}",
    ".sim-group{display:flex;flex-wrap:wrap;gap:6px;align-items:center}",
    ".sim-group>span{font-weight:700;font-size:.88rem;margin-right:2px}",
    ".sim .btn.small[aria-pressed=\"true\"]{background:var(--board);color:var(--board-ink)}",
    ".sim-steps{font-size:.9rem;color:var(--ink-soft);font-variant-numeric:tabular-nums}",
    ".sim-msg{margin:0 0 12px}",
    ".sim-fig{margin:0 0 16px;background:var(--panel);border:3px solid var(--line);box-shadow:4px 4px 0 var(--shadow)}",
    // No sideways scroll (rules/ui.md): under NARROW_SIM_PX the drawing turns (turnUpright).
    ".sim-fig svg{display:block;width:100%;height:auto}",
    // Turned, the drawing keeps its own width (turnUpright sets it) and its type grows,
    // so the smallest label reads at 11 px or more on a 390 px phone.
    ".sim-fig[data-narrow=\"true\"] svg{margin:0 auto}",
    ".sim-fig[data-narrow=\"true\"] .sim-soft,.sim-fig[data-narrow=\"true\"] .sim-plate-t,.sim-fig[data-narrow=\"true\"] .sim-train text,.sim-fig[data-narrow=\"true\"] .sim-asp{font-size:14px}",
    ".sim-fig[data-narrow=\"true\"] .sim-lbl{font-size:15px}",
    ".sim-cap{margin:0;padding:10px 14px;border-top:3px solid var(--line);font-size:.85rem;color:var(--ink-soft)}",
    ".sim-tc{fill:none;stroke:var(--ink-soft);stroke-width:3px;stroke-linejoin:round}",
    ".sim-tc.occ{stroke:var(--ink);stroke-width:8px}",
    ".sim-joint{stroke:var(--ink);stroke-width:2px}",
    ".sim-blade{stroke:var(--ink);stroke-width:6px;stroke-linecap:round}",
    ".sim-post{stroke:var(--ink);stroke-width:3px}",
    ".sim-head{fill:var(--sim-head);stroke:var(--line);stroke-width:2px}",
    ".sim-lamp{fill:var(--asp-dark)}",
    ".sim-lamp[data-lit=\"1\"][data-colour=\"r\"]{fill:var(--asp-red)}",
    ".sim-lamp[data-lit=\"1\"][data-colour=\"y\"]{fill:var(--asp-yellow)}",
    ".sim-lamp[data-lit=\"1\"][data-colour=\"g\"]{fill:var(--asp-green)}",
    ".sim-lamp[data-lit=\"1\"][data-colour=\"w\"]{fill:var(--asp-white)}",
    ".sim-plate{fill:var(--sim-plate);stroke:var(--sim-plate-ink);stroke-width:1.5px}",
    ".sim-plate-t{font:800 11px system-ui,sans-serif;fill:var(--sim-plate-ink)}",
    ".sim-lbl{font:700 13px system-ui,sans-serif;fill:var(--ink)}",
    ".sim-asp{font:800 14px system-ui,sans-serif;fill:var(--ink)}",
    ".sim-soft{font:600 11px system-ui,sans-serif;fill:var(--ink-soft)}",
    ".sim-train rect{fill:var(--link);stroke:var(--ink);stroke-width:2.5px}",
    ".sim-train text{font:800 12px system-ui,sans-serif;fill:var(--panel)}",
    ".sim-train[data-caution=\"1\"] rect{stroke-dasharray:5 3}",
    ".sim-train[data-held=\"1\"] rect{fill:var(--ink-soft)}",
    // Travel along a path at Linear; aspects change instantly, as LED heads do.
    ".sim-train{transition:transform 560ms linear}",
    "@media (prefers-reduced-motion: reduce){.sim-train{transition:none}}",
    ".sim-grid{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:16px 24px;margin:0 0 16px;align-items:start}",
    ".sim h3{font-size:1rem;margin:0 0 8px}",
    ".sim-list{list-style:none;margin:0;padding:0;display:grid;gap:6px}",
    ".sim-list li{padding:6px 10px;background:var(--panel);border:2px solid var(--line)}",
    ".sim-list .btn{margin-left:8px}",
    ".sim-chip{display:inline-block;min-width:2.8em;text-align:center;padding:0 6px;margin-right:8px;border:2px solid var(--line);font-weight:800;font-size:.85rem}",
    ".sim-why{display:block;color:var(--ink-soft);font-size:.88rem}",
    ".sim-log{list-style:none;margin:0;padding:0;font-size:.9rem}",
    ".sim-log li{margin:0 0 6px}",
    // No scroll of its own (rules/ui.md): below 600 px the table stacks instead. As a
    // scroll box on an opaque panel it also stalled every Playwright capture taller
    // than the window (PLAN-visual.md, V2).
    ".sim-rules-wrap{border:3px solid var(--line);background:var(--panel)}",
    ".sim-rules td{overflow-wrap:anywhere}",
    ".sim-rules{width:100%;border-collapse:collapse;font-size:.9rem}",
    ".sim-rules th,.sim-rules td{padding:6px 10px;text-align:left;vertical-align:top;border-bottom:1px solid var(--ink-soft)}",
    ".sim-rules th{background:var(--board);color:var(--board-ink)}",
    ".sim-rules .tag{margin-left:0}",
    "@media (max-width:860px){.sim-grid{grid-template-columns:minmax(0,1fr)}}",
    // On a phone three columns leave the rule text a few words wide, so each row stacks instead.
    "@media (max-width:600px){.sim-rules thead{display:none}.sim-rules tr,.sim-rules td{display:block}" +
      ".sim-rules tr{padding:6px 0;border-bottom:1px solid var(--ink-soft)}.sim-rules td{border:0;padding:2px 10px}" +
      ".sim-rules td:nth-child(2){display:inline-block;color:var(--ink-soft)}.sim-rules td:nth-child(3){display:inline-block}}"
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

  function headHeight(kind) {
    return 2 * HEAD_PAD + 2 * LAMP_R + (HEADS[kind].lamps.length - 1) * LAMP_PITCH;
  }

  // One signal: post from the rail, head, optional marker plate on the post, name above.
  function drawSignal(parent, id, kind, x, railY, opts) {
    opts = opts || {};
    var g = svg("g", { "class": "sim-sig", "data-sig": id, "data-head": kind, role: "img" });
    var bottom = railY - (opts.post || POST);
    var h = headHeight(kind);
    var top = bottom - h;
    g.append(svg("line", { "class": "sim-post", x1: x, y1: railY, x2: x, y2: bottom }));
    // The head and its lamps pivot on the post top, so turnUpright() can stand them up on a phone.
    var hg = svg("g", { "class": "sim-headg", "data-pivot": x + " " + bottom });
    g.append(hg);
    hg.append(svg("rect", { "class": "sim-head", x: x - HEAD_W / 2, y: top, width: HEAD_W, height: h, rx: HEAD_W / 2 }));
    var lamps = HEADS[kind].lamps.map(function (c, i) {
      var l = svg("circle", { "class": "sim-lamp", cx: x, cy: top + HEAD_PAD + LAMP_R + i * LAMP_PITCH, r: LAMP_R, "data-colour": c, "data-lamp": i, "data-lit": "0" });
      hg.append(l);
      return l;
    });
    if (opts.marker) {
      var my = opts.markerY || (bottom + (railY - bottom) / 2);
      g.append(svg("circle", { "class": "sim-plate", cx: x + (opts.markerDx || 0), cy: my, r: MARK_R, "data-marker": opts.marker }));
      g.append(svg("text", { "class": "sim-plate-t", x: x + (opts.markerDx || 0), y: my + 4, "text-anchor": "middle", text: opts.marker }));
    }
    var nameY = (opts.nameY || top - 8);
    // Turned for a phone, the name sits beside the upright head instead of above it.
    if (NARROW) g.append(svg("text", { "class": "sim-lbl", x: x - h / 2 + 5, y: bottom - HEAD_W / 2 - 6, "data-side": "start", text: opts.label }));
    else g.append(svg("text", { "class": "sim-lbl", x: x, y: nameY, "text-anchor": "middle", text: opts.label }));
    var aspText = svg("text", { "class": "sim-asp", x: x, y: railY + ASPECT_LABEL_DY, "text-anchor": "middle", "data-role": "aspect" });
    g.append(aspText);
    parent.append(g);
    return { g: g, head: hg, kind: kind, lamps: lamps, aspText: aspText, top: top, bottom: bottom };
  }

  function tcPath(parent, tc, d, label, lx, ly) {
    var p = svg("path", { "class": "sim-tc", d: d, "data-tc": tc });
    parent.append(p);
    if (label) parent.append(svg("text", { "class": "sim-soft", x: lx, y: ly, "text-anchor": "middle", text: label }));
    return p;
  }

  function joint(parent, x, y) {
    parent.append(svg("line", { "class": "sim-joint", x1: x, y1: y - 7, x2: x, y2: y + 7 }));
  }

  function drawAuto(m) {
    var L = AUTO;
    var V = { sig: {}, tc: {}, trains: {} };
    var drawnEnd = AUTO_X0 + (APPROACH_CELLS + DRAWN_SIGNALS * (OVERLAP_CELLS + BLOCK_CELLS)) * AUTO_CELL_W;
    var root = svg("svg", { viewBox: "0 0 1000 240", role: "group", "aria-label": "Automatic block section, signals 1 to 5, train running left to right" });
    var gT = svg("g", {}), gS = svg("g", {}), gR = svg("g", {});
    root.append(gT, gS, gR);

    V.tc.A = tcPath(gT, "A", "M" + 6 + " " + AUTO_Y + " H" + L.sigX[1], "approach", (AUTO_X0 + L.sigX[1]) / 2, AUTO_Y + TC_LABEL_DY);
    for (var k = 1; k <= DRAWN_SIGNALS; k++) {
      var x0 = L.sigX[k], x1 = x0 + OVERLAP_CELLS * AUTO_CELL_W, x2 = x1 + BLOCK_CELLS * AUTO_CELL_W;
      V.tc[k + ".ol"] = tcPath(gT, k + ".ol", "M" + x0 + " " + AUTO_Y + " H" + x1, "ol", (x0 + x1) / 2, AUTO_Y + TC_LABEL_DY);
      V.tc[k + ".b"] = tcPath(gT, k + ".b", "M" + x1 + " " + AUTO_Y + " H" + x2, "block " + k, (x1 + x2) / 2, AUTO_Y + TC_LABEL_DY);
      joint(gT, x0, AUTO_Y);
      joint(gT, x1, AUTO_Y);
    }
    joint(gT, drawnEnd, AUTO_Y);
    gT.append(svg("path", { "class": "sim-tc", d: "M" + drawnEnd + " " + AUTO_Y + " H992 M984 " + (AUTO_Y - 6) + " L992 " + AUTO_Y + " L984 " + (AUTO_Y + 6) }));
    V.onward = svg("text", { "class": "sim-soft", x: 994, y: AUTO_Y - 14, "text-anchor": "end", "data-role": "onward" });
    gT.append(V.onward);

    var kind = m.aspects === 4 ? "four" : "three";
    L.signals.forEach(function (s) {
      V.sig[s] = drawSignal(gS, s, kind, L.sigX[Number(s)], AUTO_Y, { label: s, marker: "A" });
    });
    V.root = root;
    V.gTrains = gR;
    return V;
  }

  function drawStation() {
    var V = { sig: {}, tc: {}, trains: {} };
    var root = svg("svg", { viewBox: "0 -12 1000 346", role: "group", "aria-label": "Absolute block station: Distant, Home, main line and loop, Starters, Advanced Starter; train running left to right" });
    var gT = svg("g", {}), gS = svg("g", {}), gR = svg("g", {});
    root.append(gT, gS, gR);

    var M = MAIN_Y, Lp = LOOP_Y;
    // Facing points P1 at x 395, trailing points P2 at x 725. The loop is on the left of the train, so drawn above.
    V.tc.TA = tcPath(gT, "TA", "M6 " + M + " H170", "approach", 88, M + TC_LABEL_DY);
    V.tc.TB = tcPath(gT, "TB", "M170 " + M + " H330", "berth", 250, M + TC_LABEL_DY);
    V.tc.TP = tcPath(gT, "TP", "M330 " + M + " H420 M395 " + M + " L428 " + (M - 88), "points", 368, M + TC_LABEL_DY);
    V.tc.TM = tcPath(gT, "TM", "M420 " + M + " H605", "main line", 505, M + TC_LABEL_DY);
    V.tc.TL = tcPath(gT, "TL", "M428 " + (M - 88) + " L455 " + Lp + " H665 L692 " + (M - 88), "loop", 555, Lp + TC_LABEL_DY);
    V.tc.TX = tcPath(gT, "TX", "M605 " + M + " H820 M692 " + (M - 88) + " L725 " + M, "points", 765, M + TC_LABEL_DY);
    V.tc.TS = tcPath(gT, "TS", "M820 " + M + " H992", "block section", 905, M + TC_LABEL_DY);
    [170, 330, 420, 605, 820].forEach(function (x) { joint(gT, x, M); });
    gT.append(svg("line", { "class": "sim-joint", x1: 421, y1: M - 84, x2: 435, y2: M - 92 }));
    gT.append(svg("line", { "class": "sim-joint", x1: 685, y1: M - 92, x2: 699, y2: M - 84 }));
    gT.append(svg("path", { "class": "sim-tc", d: "M984 " + (M - 6) + " L992 " + M + " L984 " + (M + 6) }));
    V.bladeP1 = svg("line", { "class": "sim-blade", "data-points": "P1" });
    V.bladeP2 = svg("line", { "class": "sim-blade", "data-points": "P2" });
    gT.append(V.bladeP1, V.bladeP2);

    V.sig.D = drawSignal(gS, "D", "distant", 170, M, { label: "Distant", marker: "P" });
    V.sig.H = drawSignal(gS, "H", "four", 330, M, { label: "Home", post: 50, nameY: 104 });
    V.sig.SM = drawSignal(gS, "SM", "three", 605, M, { label: "Main Starter" });
    V.sig.SL = drawSignal(gS, "SL", "three", 645, Lp, { label: "Loop Starter" });
    V.sig.AS = drawSignal(gS, "AS", "three", 820, M, { label: "Adv. Starter" });

    // Calling-on: a miniature lamp below the Home head, with its "C" plate (C3-72, C3-95).
    var H = V.sig.H;
    var coY = H.bottom + 13;
    H.head.append(svg("circle", { "class": "sim-plate", cx: 346, cy: coY, r: MARK_R - 1, "data-marker": "C" }));
    H.head.append(svg("text", { "class": "sim-plate-t", x: 346, y: coY + 4, "text-anchor": "middle", text: "C" }));
    V.co = svg("circle", { "class": "sim-lamp", cx: 330, cy: coY, r: 4.5, "data-colour": "y", "data-lit": "0", "data-role": "calling-on" });
    H.head.append(V.co);
    // Route indicator: five lamps rising to the left from above the head (C3-106; the shape is unconfirmed).
    // The black plate behind them is what makes lit white lamps readable on a white panel.
    V.ri = svg("g", { "data-role": "route-indicator", "data-lit": "0" });
    var riD = "M326 " + (H.top - 10) + " L298 " + (H.top - 38);
    V.ri.append(svg("path", { d: riD, stroke: "var(--line)", "stroke-width": 15, "stroke-linecap": "round" }));
    V.ri.append(svg("path", { d: riD, stroke: "var(--sim-head)", "stroke-width": 11, "stroke-linecap": "round" }));
    V.riLamps = [];
    for (var i = 0; i < 5; i++) {
      var l = svg("circle", { "class": "sim-lamp", cx: 326 - i * 7, cy: H.top - 10 - i * 7, r: 3.6, "data-colour": "w", "data-lit": "0" });
      V.ri.append(l);
      V.riLamps.push(l);
    }
    H.head.append(V.ri);

    V.root = root;
    V.gTrains = gR;
    return V;
  }

  function trainGlyph(t) {
    var g = svg("g", { "class": "sim-train", "data-train": t.id, "aria-hidden": "true" });
    g.append(svg("rect", { x: -17, y: -9, width: 34, height: 18, rx: 3 }));
    g.append(svg("text", NARROW ? { x: 0, y: 0, "text-anchor": "middle", "dominant-baseline": "central", transform: "rotate(-90 0 0)", text: t.id }
                                : { x: 0, y: 4.5, "text-anchor": "middle", text: t.id }));
    return g;
  }

  /* ---- phone layout --------------------------------------------------------
     Under NARROW_SIM_PX the drawing turns a quarter turn, so the track runs down
     the page as the reference strips do, and nothing scrolls sideways (rules/ui.md).
     The geometry, the model and every data attribute stay as they are: only a
     transform is added. Heads stand upright again on their post tops; labels
     stand upright beside the rail they belong to, left if they sat below it and
     right if above; plate letters stay centred in their discs. The frame is then
     cut to what was drawn. */
  var NARROW_SIM_PX = 680;     // the wide drawing's old minimum width
  var NARROW = false;
  function turnUpright(root, rails) {
    var g = svg("g", {});
    while (root.firstChild) g.append(root.firstChild);
    root.append(g);
    var nearest = function (y) { return rails.reduce(function (a, r) { return Math.abs(y - r) < Math.abs(y - a) ? r : a; }); };
    g.querySelectorAll(".sim-headg").forEach(function (h) { h.setAttribute("transform", "rotate(-90 " + h.getAttribute("data-pivot") + ")"); });
    g.querySelectorAll("text").forEach(function (tx) {
      if (tx.closest(".sim-headg") || tx.closest(".sim-train")) return;
      var x = Number(tx.getAttribute("x")), y = Number(tx.getAttribute("y"));
      if (tx.classList.contains("sim-plate-t")) {
        y -= 4;
        tx.setAttribute("y", y);
        tx.setAttribute("dominant-baseline", "central");
      } else {
        var side = tx.getAttribute("data-side") || (y > nearest(y) ? "end" : "start");
        tx.setAttribute("text-anchor", side);
      }
      tx.setAttribute("transform", "rotate(-90 " + x + " " + y + ")");
    });
    var bb = g.getBBox();
    var T = bb.y + bb.height;
    g.setAttribute("transform", "translate(" + T + " 0) rotate(90)");
    var nb = root.getBBox();
    root.setAttribute("viewBox", [Math.floor(nb.x) - 8, Math.floor(nb.y) - 8, Math.ceil(nb.width) + 16, Math.ceil(nb.height) + 16].join(" "));
    // At 1.25 px a unit, a narrow line of signals stays a column a phone can read,
    // not one stretched to the screen's width and thousands of pixels tall.
    root.style.width = Math.round((nb.width + 16) * 1.25) + "px";
    root.style.maxWidth = "100%";
  }

  /* ======================================================================
     MOUNT
     ====================================================================== */
  Rails.module("simulator", function (mount) {
    mount.textContent = "";
    mount.classList.add("sim");
    if (!document.getElementById("sim-style")) {
      var st = el("style", { id: "sim-style" });
      st.textContent = STYLE;
      document.head.append(st);
    }

    var models = { auto: newModel(AUTO, { aspects: 4 }), station: newModel(STATION) };
    var cur = "auto";
    var V = null;
    var timer = null;

    // ---- controls ------------------------------------------------------
    function btn(text, attrs) {
      var b = el("button", Object.assign({ type: "button", "class": "btn small", text: text }, attrs || {}));
      return b;
    }
    function group(label, kids, attrs) {
      return el("div", Object.assign({ "class": "sim-group", role: "group", "aria-label": label }, attrs || {}), [el("span", { text: label })].concat(kids));
    }

    var layoutBtns = { auto: btn("Automatic section", { "data-layout": "auto" }), station: btn("Station", { "data-layout": "station" }) };
    var aspBtns = { 4: btn("4-aspect", { "data-aspects": "4" }), 3: btn("3-aspect", { "data-aspects": "3" }) };
    var routeBtns = { none: btn("None", { "data-route": "none" }), main: btn("Main", { "data-route": "main" }), loop: btn("Loop", { "data-route": "loop" }) };
    var depBtns = { none: btn("None", { "data-dep": "none" }), main: btn("Main", { "data-dep": "main" }), loop: btn("Loop", { "data-dep": "loop" }) };
    var act = {
      step: btn("Step", { "data-act": "step" }),
      run: btn("Run", { "data-act": "run", "aria-pressed": "false" }),
      add: btn("Add a train", { "data-act": "add" }),
      pass: btn("Pass signal at red (A marker)", { "data-act": "pass" }),
      callon: btn("Calling-on", { "data-act": "callon" }),
      reset: btn("Reset", { "data-act": "reset" })
    };
    var steps = el("span", { "class": "sim-steps", "data-role": "steps", "aria-live": "off" });

    var gAsp = group("Aspects", [aspBtns[4], aspBtns[3]]);
    var gRoute = group("Reception route", [routeBtns.none, routeBtns.main, routeBtns.loop]);
    var gDep = group("Departure", [depBtns.none, depBtns.main, depBtns.loop]);

    mount.append(
      el("p", { text: "Two layouts. Trains run left to right; every aspect is worked out from which track circuits are occupied, after each step. Step through, or Run. The rules the simulator applies, and the ones the ledger cannot back, are in the table below the diagram." }),
      el("div", { "class": "sim-bar" }, [group("Layout", [layoutBtns.auto, layoutBtns.station]), gAsp, gRoute, gDep]),
      el("div", { "class": "sim-bar" }, [act.step, act.run, act.add, act.pass, act.callon, act.reset, steps])
    );
    var msg = el("div", { "class": "sim-msg", "data-role": "sim-msg", role: "status", "aria-live": "polite" });
    mount.append(msg);

    var scroll = el("div", { "class": "sim-scroll" });
    var cap = el("figcaption", { "class": "sim-cap" });
    var fig = el("figure", { "class": "sim-fig" }, [scroll, cap]);
    mount.append(fig);
    // Draw again when the figure crosses NARROW_SIM_PX; the model keeps its state.
    if ("ResizeObserver" in window) new ResizeObserver(function () {
      var n = fig.clientWidth > 0 && fig.clientWidth < NARROW_SIM_PX;
      if (V && n !== NARROW) build();
    }).observe(fig);

    var roster = el("ul", { "class": "sim-list", "data-role": "roster" });
    var inds = el("ul", { "class": "sim-list", "data-role": "indications" });
    var logList = el("ul", { "class": "sim-log", "data-role": "log" });
    mount.append(el("div", { "class": "sim-grid" }, [
      el("div", {}, [el("h3", { text: "Trains" }), roster, el("h3", { text: "Log", style: "margin-top:16px" }), logList]),
      el("div", {}, [el("h3", { text: "What each signal says now" }), inds])
    ]));

    var rulesHead = el("h3");
    var rulesBody = el("tbody");
    mount.append(rulesHead, el("div", { "class": "sim-rules-wrap" }, [
      el("table", { "class": "sim-rules", "data-role": "rules" }, [
        el("thead", {}, [el("tr", {}, [el("th", { scope: "col", text: "Rule the simulator applies" }), el("th", { scope: "col", text: "research.md" }), el("th", { scope: "col", text: "Confidence" })])]),
        rulesBody
      ])
    ]));

    // ---- drawing and sync ----------------------------------------------
    function build() {
      var m = models[cur];
      NARROW = fig.clientWidth > 0 && fig.clientWidth < NARROW_SIM_PX;
      fig.setAttribute("data-narrow", String(NARROW));
      V = cur === "auto" ? drawAuto(m) : drawStation();
      scroll.textContent = "";
      scroll.append(V.root);
      if (NARROW) turnUpright(V.root, cur === "auto" ? [AUTO_Y] : [MAIN_Y, LOOP_Y]);
      cap.textContent = cur === "auto"
        ? "Schematic, not to scale. Signals are numbered 1 to 5 as in the GR 9.16 diagrams, which are “not drawn to scale” and show no overlap, so they fix the order of aspects and nothing about distance or timing. Each signal’s overlap is drawn as one cell (at least 120 m on double line, C9-04). The line goes on past signal 5: the model tracks three more signals, not drawn, so signal 5 can run its whole sequence."
        : "Schematic, not to scale: a class B double-line station with multiple-aspect signals, which has at least a Distant, Home and Starter each way (C3-119). On SR the Distant stands 2000 m in rear of the Home (C3-36); here it is three cells. One running line of a double line, with a loop on the left. Aspects follow GR 3.07–3.10 and Southern Railway’s Subsidiary Rules, the only zone in the ledger; other zones write their own (G-12).";

      rulesBody.textContent = "";
      var shown = RULES.filter(function (r) { return r.layout === cur || r.layout === "both"; });
      var unc = shown.filter(function (r) { return r.conf === "unconfirmed"; }).length;
      rulesHead.textContent = "Rules in this layout: " + shown.length + ", of which " + unc + " unconfirmed";
      shown.forEach(function (r) {
        rulesBody.append(el("tr", { "data-conf": r.conf, "data-src": r.src }, [
          el("td", { text: r.text }),
          el("td", { text: r.src }),
          el("td", {}, [el("span", { "class": "tag" + (r.conf === "unconfirmed" ? " gold" : ""), text: r.conf })])
        ]));
      });
      sync();
    }

    function sync() {
      var m = models[cur];
      var L = m.L;

      layoutBtns.auto.setAttribute("aria-pressed", String(cur === "auto"));
      layoutBtns.station.setAttribute("aria-pressed", String(cur === "station"));
      gAsp.hidden = cur !== "auto";
      act.pass.hidden = cur !== "auto";
      gRoute.hidden = gDep.hidden = act.callon.hidden = cur !== "station";
      if (cur === "auto") {
        aspBtns[4].setAttribute("aria-pressed", String(m.aspects === 4));
        aspBtns[3].setAttribute("aria-pressed", String(m.aspects === 3));
      } else {
        Object.keys(routeBtns).forEach(function (k) { routeBtns[k].setAttribute("aria-pressed", String(m.route === k)); });
        Object.keys(depBtns).forEach(function (k) { depBtns[k].setAttribute("aria-pressed", String(m.dep === k)); });
      }
      act.run.setAttribute("aria-pressed", String(!!timer));
      act.run.textContent = timer ? "Pause" : "Run";
      steps.textContent = "Step " + m.stepNo;
      var standing = cur === "auto" ? standingAtRed(m)[0] : null;
      act.pass.textContent = standing ? standing.id + ": pass signal " + L.cells[standing.cell].sig + " at red (A marker)" : "Pass signal at red (A marker)";

      // Signals
      L.signals.forEach(function (s) {
        var a = m.asp[s], v = V.sig[s];
        var lit = HEADS[v.kind].lit[a.a] || [];
        v.lamps.forEach(function (lamp, i) { lamp.setAttribute("data-lit", lit.indexOf(i) >= 0 ? "1" : "0"); });
        v.g.setAttribute("data-aspect", a.a);
        v.g.setAttribute("aria-label", L.sigName(s) + ": " + WORD[a.a]);
        v.aspText.textContent = a.a;
      });
      if (cur === "station") {
        V.ri.setAttribute("data-lit", m.asp.RI ? "1" : "0");
        V.riLamps.forEach(function (l) { l.setAttribute("data-lit", m.asp.RI ? "1" : "0"); });
        V.co.setAttribute("data-lit", m.asp.CO ? "1" : "0");
        V.sig.H.g.setAttribute("aria-label", "Home: " + WORD[m.asp.H.a] + (m.asp.RI ? ", route indicator lit for the loop" : "") + (m.asp.CO ? ", calling-on off" : ""));
        var p1 = m.route === "loop" ? [395, MAIN_Y, 405, MAIN_Y - 27] : [395, MAIN_Y, 413, MAIN_Y];
        var p2 = m.dep === "loop" ? [725, MAIN_Y, 715, MAIN_Y - 27] : [725, MAIN_Y, 707, MAIN_Y];
        [[V.bladeP1, p1, m.route], [V.bladeP2, p2, m.dep]].forEach(function (b) {
          b[0].setAttribute("x1", b[1][0]); b[0].setAttribute("y1", b[1][1]);
          b[0].setAttribute("x2", b[1][2]); b[0].setAttribute("y2", b[1][3]);
          b[0].setAttribute("data-set", b[2] === "loop" ? "loop" : "main");
        });
      }

      // Track circuits
      var occ = occupancy(m);
      Object.keys(V.tc).forEach(function (tc) { V.tc[tc].classList.toggle("occ", !!occ[tc]); });

      // Trains
      var seen = {};
      var onward = [];
      m.trains.forEach(function (t) {
        seen[t.id] = true;
        var c = L.cells[t.cell];
        var g = V.trains[t.id];
        if (!g) {
          g = V.trains[t.id] = trainGlyph(t);
          g.style.transform = "translate(" + c.x + "px," + c.y + "px)";
          V.gTrains.append(g);
        }
        g.style.transform = "translate(" + c.x + "px," + c.y + "px)";
        g.setAttribute("data-tc", c.tc);
        g.setAttribute("data-caution", t.caution ? "1" : "0");
        g.setAttribute("data-held", t.held ? "1" : "0");
        g.style.visibility = c.drawn ? "visible" : "hidden";
        if (!c.drawn) onward.push(t.id + " " + L.where(m, t).replace(" (off the drawing)", ""));
      });
      Object.keys(V.trains).forEach(function (id) {
        if (!seen[id]) { V.trains[id].remove(); delete V.trains[id]; }
      });
      if (V.onward) V.onward.textContent = onward.length ? "onward: " + onward.join(", ") : "onward";

      // Roster
      roster.textContent = "";
      if (!m.trains.length) roster.append(el("li", { text: "No trains on the drawing. Add one." }));
      m.trains.forEach(function (t) {
        var s = status(m, t);
        var hold = btn(t.held ? "Release" : "Hold", { "data-act": "hold", "data-train": t.id });
        roster.append(el("li", {
          "data-train": t.id, "data-tc": L.cells[t.cell].tc, "data-cell": t.cell, "data-status": s.k, "data-at": s.at || "",
          "data-ahead": L.cells[t.cell].sig || "", "data-caution": t.caution ? "1" : "0"
        }, [
          el("strong", { text: t.id }), document.createTextNode(" — " + L.where(m, t) + ", " + s.text + "."), hold
        ]));
      });

      // Indications
      inds.textContent = "";
      L.signals.forEach(function (s) {
        var a = m.asp[s];
        var extra = "";
        if (s === "H" && m.asp.RI) extra = " Route indicator lit: the loop.";
        if (s === "H" && m.asp.CO) extra = " Calling-on off: draw ahead with caution, ready to stop short of any obstruction.";
        var meaning = MEANING[a.a];
        if (cur === "station" && (s === "D" || s === "H") && a.a !== "R") meaning = a.why.charAt(0).toUpperCase() + a.why.slice(1) + ".";
        var li = el("li", { "data-sig": s, "data-aspect": a.a }, [
          el("span", { "class": "sim-chip", text: a.a }),
          el("strong", { text: L.sigName(s) }),
          document.createTextNode(" " + WORD[a.a] + ". " + meaning + extra + " "),
          el("span", { "class": "tag", text: a.src })
        ]);
        if (a.unconfirmed) li.append(el("span", { "class": "tag gold", text: "unconfirmed" }));
        if (a.a === "R" || (cur === "auto")) li.append(el("span", { "class": "sim-why", text: "Why: " + a.why + "." }));
        inds.append(li);
      });

      // Log
      logList.textContent = "";
      m.log.forEach(function (e) {
        var li = el("li", {}, [el("strong", { text: "Step " + e.step + ": " }), document.createTextNode(e.text + " ")]);
        if (e.src) li.append(el("span", { "class": "tag", text: e.src }));
        logList.append(li);
      });
    }

    function say(text) {
      msg.textContent = "";
      if (!text) return;
      var n = el("div", { "class": "notice warn" }, [el("p", { text: text })]);
      msg.append(n);
    }

    function stopRun() {
      if (timer) { clearInterval(timer); timer = null; }
    }

    // ---- events --------------------------------------------------------
    Object.keys(layoutBtns).forEach(function (k) {
      layoutBtns[k].addEventListener("click", function () {
        if (k === cur) return;
        stopRun(); say(null); cur = k; build();
      });
    });
    Object.keys(aspBtns).forEach(function (k) {
      aspBtns[k].addEventListener("click", function () {
        var m = models.auto;
        if (m.aspects === Number(k)) return;
        m.aspects = Number(k);
        recompute(m);
        log(m, "Switched to " + k + "-aspect signalling.", Number(k) === 4 ? "C9-39" : "C9-37");
        say(null); build();
      });
    });
    Object.keys(routeBtns).forEach(function (k) {
      routeBtns[k].addEventListener("click", function () { say(setRoute(models.station, k)); sync(); });
    });
    Object.keys(depBtns).forEach(function (k) {
      depBtns[k].addEventListener("click", function () { say(setDeparture(models.station, k)); sync(); });
    });
    act.step.addEventListener("click", function () { stopRun(); say(null); step(models[cur]); sync(); });
    act.run.addEventListener("click", function () {
      say(null);
      if (timer) { stopRun(); sync(); return; }
      timer = setInterval(function () { step(models[cur]); sync(); }, RUN_MS);
      sync();
    });
    act.add.addEventListener("click", function () { say(addTrain(models[cur])); sync(); });
    act.pass.addEventListener("click", function () { say(passAtRed(models.auto)); sync(); });
    act.callon.addEventListener("click", function () { say(callingOn(models.station)); sync(); });
    act.reset.addEventListener("click", function () {
      stopRun(); say(null);
      models[cur] = cur === "auto" ? newModel(AUTO, { aspects: models.auto.aspects }) : newModel(STATION);
      build();
    });
    roster.addEventListener("click", function (e) {
      var b = e.target.closest("[data-act=hold]");
      if (!b) return;
      var m = models[cur];
      var t = m.trains.filter(function (x) { return x.id === b.getAttribute("data-train"); })[0];
      if (!t) return;
      t.held = !t.held;
      log(m, t.id + (t.held ? " held where it stands." : " released."), null);
      say(null); sync();
    });

    build();
  });
})();
