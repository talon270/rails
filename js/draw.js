/* ============================================================================
   RAILS · DRAW
   ----------------------------------------------------------------------------
   The parameterised SVG renderers behind the signs catalogue (PLAN-rails.md,
   A3). A catalogue entry stores parameters, never SVG, so one fix to a renderer
   corrects every entry that uses it.

     · HEAD        colour-light signal head: any lamp column, any lit set
     · SEMAPHORE   arm on a post: stop, fish-tailed, calling-on; any position
     · MARKER      round marker plate: A, P, IB, C, R, G and the G+A pair
     · BOARD       lineside board: rectangle, diamond, disc, triangle or knife
                   edge, with lettering, a cross or OHE power bars
     · HAND        hand-signal figure with flag or lamp
     · INDICATOR   route indicator: directional row, stencil, multi-lamp
     · SUBSIDIARY  disc and position-light Shunt signals, banner repeater
     · TRACK       what lies on the track: a detonator on the rail, detonator
                   spacings, a fouling mark between converging lines
     · PANEL       a relay-interlocking panel mimic in the colours SEM Part II
                   21.3 gives; drawn from any <figure data-draw> on the page

   Aspect colours live in ASPECT below and nowhere else. Signal red, yellow,
   green and lunar white are reserved for aspects, so a colour elsewhere on the
   page never sends a false signal; the page's own CSS never names them.
   Everything that is not an aspect uses the page's theme tokens, so a drawing
   follows light and dark without a second set of parameters.

   Public namespace: window.Rails.draw
   ========================================================================== */
(function () {
  "use strict";

  var Rails = window.Rails = window.Rails || {};

  var NS = "http://www.w3.org/2000/svg";

  // Lamp colours as they appear in G&SR 3.05-3.08 drawings. A lamp that is not
  // lit is drawn dark with a faint rim, never in its own colour: an unlit
  // yellow lamp painted yellow would read as a lit one.
  var ASPECT = {
    R: { lit: "#e8281e", glow: "#ff7a6e", name: "red" },
    Y: { lit: "#ffc400", glow: "#fff08a", name: "yellow" },
    G: { lit: "#17b556", glow: "#8cf0b2", name: "green" },
    W: { lit: "#f4f7ff", glow: "#ffffff", name: "white" }
  };
  var LAMP_OFF = "#2b2e34";
  var LAMP_RIM = "#555a63";
  var HOUSING = "#121316";   // signal heads are black in both themes; --line outlines them

  // Physical sign colours that are not aspects. Kept here, not in rails.css, so
  // the "no signal colour outside the renderers" check has one place to look.
  var SIGN = {
    yellow: "#f2b705",       // whistle, stop and speed boards
    white: "#f7f4ea",
    black: "#141414",
    red: "#d3281e"           // stop arm, LV disc, banner flag: the colour of its "on" light
  };

  var LAMP_R = 11;
  var LAMP_PITCH = 30;

  /* ======================================================================
     0. HELPERS
     ====================================================================== */
  function s(tag, attrs, kids) {
    var n = document.createElementNS(NS, tag);
    if (attrs) for (var k in attrs) {
      if (attrs[k] == null) continue;
      if (k === "style") n.setAttribute("style", attrs[k]);
      else n.setAttribute(k, attrs[k]);
    }
    if (kids) kids.forEach(function (c) { if (c) n.appendChild(c); });
    return n;
  }

  // Theme colours go through style="" because var() is not reliable in
  // presentation attributes.
  function ink(extra) { return "fill:var(--ink,#141414);" + (extra || ""); }
  function panel(extra) { return "fill:var(--panel,#fff);" + (extra || ""); }
  function stroke(w, extra) { return "stroke:var(--line,#141414);stroke-width:" + w + ";" + (extra || ""); }

  function root(w, h, label, opts) {
    opts = opts || {};
    var svg = s("svg", {
      xmlns: NS,
      viewBox: "0 0 " + w + " " + h,
      width: opts.width || w,
      height: opts.height || h,
      role: "img",
      "aria-label": label,
      "class": "draw"
    });
    svg.appendChild(s("title", null)).textContent = label;
    return svg;
  }

  function text(str, x, y, size, attrs) {
    var t = s("text", Object.assign({
      x: x, y: y, "font-size": size, "text-anchor": "middle",
      "font-family": "system-ui,Segoe UI,Arial,sans-serif", "font-weight": 800
    }, attrs || {}));
    t.textContent = str;
    return t;
  }

  /* ======================================================================
     1. HEAD
     params: { lamps: ["Y","G","Y","R"], lit: [3], marker, hood, label }
     `lamps` run top to bottom. `lit` holds indices into it. The G&SR
     drawings fix the order for the four-aspect head (C3-47) and the stand-
     alone Distant (C3-32); nothing here assumes one, so a rule-table entry
     can carry any column.
     ====================================================================== */
  // `plate` puts the lamp on its own black backplate, for lamps drawn off a
  // signal head (semaphore night light, board lamp): a lit white lamp on a white
  // card would otherwise read as an empty ring.
  function lampNode(cx, cy, code, on, plate) {
    var a = ASPECT[code] || ASPECT.W;
    var g = s("g", null);
    if (plate) g.appendChild(s("circle", { cx: cx, cy: cy, r: LAMP_R + 8, fill: HOUSING, style: stroke(2.5) }));
    g.appendChild(s("circle", { cx: cx, cy: cy, r: LAMP_R + 2, fill: HOUSING, stroke: LAMP_RIM, "stroke-width": 1 }));
    if (!on) {
      g.appendChild(s("circle", { cx: cx, cy: cy, r: LAMP_R, fill: LAMP_OFF }));
      return g;
    }
    g.appendChild(s("circle", { cx: cx, cy: cy, r: LAMP_R + 7, fill: a.lit, opacity: 0.28 }));
    g.appendChild(s("circle", { cx: cx, cy: cy, r: LAMP_R, fill: a.lit }));
    g.appendChild(s("circle", { cx: cx - 3, cy: cy - 3.5, r: 3.2, fill: a.glow, opacity: 0.85 }));
    return g;
  }

  function describeLamps(lamps, lit) {
    var on = lit.map(function (i) { return lamps[i] && ASPECT[lamps[i]] ? ASPECT[lamps[i]].name : null; }).filter(Boolean);
    return on.length ? on.join(" and ") + " lit" : "all lamps dark";
  }

  // `stack` puts two or more heads on one post, top first, each { lamps, lit }:
  // the colour-light Warner below a Stop signal (C3-242) and the Warner's fixed
  // green above its own head (C3-241). `bands` paints the post below the lowest
  // head in alternate yellow and black, as CR marks a Double Distant's post (C3-258).
  var STACK_GAP = 20;
  function head(p) {
    p = p || {};
    var heads = p.stack || [{ lamps: p.lamps || ["Y", "G", "Y", "R"], lit: p.lit || [] }];
    var bodies = heads.map(function (h) { return (h.lamps || []).length * LAMP_PITCH + 14; });
    var bodyH = bodies.reduce(function (a, b) { return a + b; }, 0) + STACK_GAP * (heads.length - 1);
    var postH = p.bands ? 64 : 0;
    var W = 90, H = bodyH + postH + (p.marker ? 52 : 12) + 8;
    var label = p.label || heads.map(function (h, k) {
      return (heads.length > 1 ? (k === 0 ? "Upper head, " : "lower head, ") : "Signal head, ") + h.lamps.length + " lamps, " + describeLamps(h.lamps, h.lit || []);
    }).join("; ");
    var svg = root(W, H, label, p);

    var cx = W / 2, top = 4;
    if (heads.length > 1 || postH) {
      svg.appendChild(s("rect", { x: cx - 4, y: 10, width: 8, height: bodyH + postH - 6, style: panel(stroke(2.5)) }));
    }
    heads.forEach(function (h, k) {
      var lamps = h.lamps, lit = h.lit || [];
      // Hood visors after the lamps, so they sit over them.
      svg.appendChild(s("rect", { x: cx - 25, y: top, width: 50, height: bodies[k], rx: 14, fill: HOUSING, style: stroke(3) }));
      lamps.forEach(function (code, i) {
        var cy = top + 7 + LAMP_PITCH / 2 + i * LAMP_PITCH;
        svg.appendChild(lampNode(cx, cy, code, lit.indexOf(i) >= 0));
        if (p.hood !== false) {
          svg.appendChild(s("path", {
            d: "M" + (cx - LAMP_R - 3) + " " + (cy - 7) + " Q" + cx + " " + (cy - LAMP_R - 9) + " " + (cx + LAMP_R + 3) + " " + (cy - 7),
            fill: "none", stroke: LAMP_RIM, "stroke-width": 2, "stroke-linecap": "round"
          }));
        }
      });
      top += bodies[k] + STACK_GAP;
    });
    if (postH) {
      var y0 = bodyH + 4;
      for (var b = 0; b < 4; b++) {
        svg.appendChild(s("rect", { x: cx - 4, y: y0 + b * postH / 4, width: 8, height: postH / 4,
          fill: b % 2 ? SIGN.black : SIGN.yellow, style: stroke(1.5) }));
      }
    }
    if (p.marker) {
      var m = marker(Object.assign({ embed: true }, typeof p.marker === "string" ? { text: p.marker } : p.marker));
      var mg = s("g", { transform: "translate(" + (cx - 20) + "," + (bodyH + postH + 8) + ")" }, [m]);
      svg.appendChild(mg);
    }
    return svg;
  }

  /* ======================================================================
     2. SEMAPHORE
     params: { arm: "stop" | "fish" | "calling-on",
               pos: "on" | "off" | degrees (+ below horizontal, - above),
               quadrant: "lower" | "upper"  (what "off" means when pos is "off"),
               colour: "R" | "Y" | "W"   arm paint, default by arm,
               light: "R"|"Y"|"G"|"W"|null  night lamp, default derived,
               sign: "ring" | "D"   arm sign at the outer end (C3-99, C3-100),
               cross: true          the two out-of-use bars (C3-102),
               marker, label }
     Arm paint is the colour of its "on" light with a white bar toward the
     train, a black bar on a yellow arm, and a red bar on the white calling-on
     arm (C3-08..10). Stop arms are square-ended, Warner and Distant arms
     fish-tailed (C3-15, C3-24, C3-43). The paint of a Warner arm is NOT
     sourced (research.md has no colour for it): it defaults to yellow like the
     Distant and a catalogue entry can override it with `colour`.
     ====================================================================== */
  function armAngle(p) {
    if (typeof p.pos === "number") return p.pos;
    if (p.pos === "off") return p.quadrant === "upper" ? -45 : 45;
    return 0;                                         // "on": horizontal
  }

  // Night light by arm and position. Lower quadrant is two-aspect, so "off" is
  // proceed; upper quadrant is three-aspect, 45 degrees caution and 90 proceed
  // (C3-13, C3-45). A calling-on shows nothing when "on" (C3-75).
  function nightLight(kind, ang, colour) {
    if (kind === "calling-on") return ang === 0 ? null : "W";
    if (ang === 0) return colour === "Y" ? "Y" : "R";
    if (ang < 0) return Math.abs(ang) >= 75 ? "G" : "Y";
    return "G";
  }

  function armShape(kind, len, h) {
    // Pivot at x=0. Square-ended, or fish-tailed with a V notch cut into the end.
    if (kind === "fish") {
      var notch = h * 0.9;
      return "M0 " + (-h / 2) + " L" + len + " " + (-h / 2) + " L" + (len - notch) + " 0 L" + len + " " + (h / 2) + " L0 " + (h / 2) + " Z";
    }
    return "M0 " + (-h / 2) + " L" + len + " " + (-h / 2) + " L" + len + " " + (h / 2) + " L0 " + (h / 2) + " Z";
  }

  function semaphore(p) {
    p = p || {};
    var kind = p.arm || "stop";
    var ang = armAngle(p);
    var calling = kind === "calling-on";
    var colour = p.colour || (calling ? "W" : (kind === "fish" ? "Y" : "R"));
    var W = 170, H = 210;
    var where = ang === 0 ? "horizontal" : Math.abs(ang) + " degrees " + (ang > 0 ? "below" : "above") + " horizontal";
    var svg = root(W, H, p.label || ("Semaphore " + kind + " arm, " + where), p);

    var postX = 46, pivotY = 100;
    var len = calling ? 38 : 76, h = calling ? 14 : 22;
    var paint = colour === "W" ? SIGN.white : (colour === "Y" ? SIGN.yellow : SIGN.red);
    var bar = colour === "Y" ? SIGN.black : (colour === "W" ? SIGN.red : SIGN.white);

    svg.appendChild(s("rect", { x: postX - 5, y: 14, width: 10, height: H - 26, style: panel(stroke(3)) }));
    svg.appendChild(s("line", { x1: 8, y1: H - 12, x2: W - 8, y2: H - 12, style: stroke(3, "stroke-linecap:round") }));
    svg.appendChild(s("rect", { x: postX - 8, y: 8, width: 16, height: 8, style: ink() }));

    var arm = s("g", { transform: "translate(" + postX + "," + pivotY + ") rotate(" + ang + ")" });
    arm.appendChild(s("path", { d: armShape(kind, len, h), fill: paint, style: stroke(2.5, "stroke-linejoin:round") }));
    var bx = kind === "fish" ? len - h * 1.35 : len - 14;
    arm.appendChild(s("rect", { x: bx, y: -h / 2 + 3, width: 6, height: h - 6, fill: bar }));
    // GR 3.17(2)'s drawing puts both arm signs at the outer end, over the band.
    if (p.sign === "ring") {
      arm.appendChild(s("circle", { cx: bx + 3, cy: 0, r: h / 2 + 1, fill: "none", stroke: SIGN.black, "stroke-width": 3.5 }));
    } else if (p.sign === "D") {
      arm.appendChild(s("rect", { x: bx - 9, y: -h / 2 + 2, width: 24, height: h - 4, fill: SIGN.white }));
      arm.appendChild(text("D", bx + 3, 6.5, 18, { fill: SIGN.black }));
    } else if (p.sign) {
      throw new Error("Rails.draw.semaphore: unknown arm sign '" + p.sign + "'");
    }
    svg.appendChild(arm);
    svg.appendChild(s("circle", { cx: postX, cy: pivotY, r: 5, style: ink() }));

    // The night light is drawn to the right of the arm, as the G&SR figures do
    // (C3-14), clear of the arm's end so the bar stays visible.
    var lamp = p.light !== undefined ? p.light : nightLight(kind, ang, colour);
    if (lamp) svg.appendChild(lampNode(W - 24, pivotY, lamp, true, true));

    if (p.marker) {
      var m = marker(Object.assign({ embed: true }, typeof p.marker === "string" ? { text: p.marker } : p.marker));
      svg.appendChild(s("g", { transform: "translate(" + (postX + 12) + "," + (pivotY + 46) + ") scale(0.8)" }, [m]));
    }
    if (p.cross) svg.appendChild(crossedBars(postX + len / 2, pivotY, 62));
    return svg;
  }

  // Two crossed bars at least 1 m by 10 cm (C3-102). The rule's drawing shows
  // them in outline only, so they take the panel colour, not a sourced paint.
  function crossedBars(cx, cy, half) {
    var g = s("g", null);
    [45, -45].forEach(function (a) {
      g.appendChild(s("rect", { x: cx - half, y: cy - 6, width: half * 2, height: 12,
        transform: "rotate(" + a + " " + cx + " " + cy + ")", style: panel(stroke(2.5)) }));
    });
    return g;
  }

  /* ======================================================================
     3. MARKER
     params: { text: "A" | "P" | "IB" | "C" | "R" | "G", disc: "white"|"yellow"
               |"black", lit: bool (white-on-black illuminated form), also }
     C3-90..98: black letter on a white disc; "G" on yellow; "A" lit as white
     on black. `also` stacks a second marker below (gate signal in automatic
     territory, C3-98).
     ====================================================================== */
  function marker(p) {
    p = p || {};
    var t = String(p.text == null ? "A" : p.text);
    var illum = !!p.lit;
    var disc = illum ? "black" : (p.disc || (t === "G" ? "yellow" : "white"));
    var fill = disc === "yellow" ? SIGN.yellow : (disc === "black" ? SIGN.black : SIGN.white);
    var fg = disc === "black" ? "#f4f7ff" : SIGN.black;
    // A single letter at 25 keeps its text box inside the 36-unit disc, so the
    // overlap check reads it as drawn in its disc, which it is.
    var size = t.length > 1 ? 21 : 25;
    var g = s("g", null);
    g.appendChild(s("circle", { cx: 20, cy: 20, r: 18, fill: fill, style: stroke(3) }));
    g.appendChild(text(t, 20, 20 + size * 0.36, size, { fill: fg }));
    if (p.embed) return g;

    var label = p.label || ("Marker plate " + t + (illum ? ", illuminated" : "") + " on a " + disc + " disc");
    var svg;
    if (p.also) {
      svg = root(40, 84, label, p);
      svg.appendChild(g);
      var g2 = marker(Object.assign({ embed: true }, p.also));
      svg.appendChild(s("g", { transform: "translate(0,42)" }, [g2]));
    } else {
      svg = root(40, 40, label, p);
      svg.appendChild(g);
    }
    return svg;
  }

  /* ======================================================================
     4. BOARD
     params: { shape: "rect" | "diamond" | "disc" | "banded" | "triangle" | "edge",
               w, h      board size in cm, drawn to scale (default 90 x 60);
                         a triangle is equilateral on side w, apex up (C15-14),
                         an edge is a disc seen side-on, its knife edge (C3-157)
               fill: "yellow" | "white" | "red" | "black",
               lines: ["CAUTION", "UNWIRED", "TURNOUTS"],  lettering, top down
               box: "500M"        a boxed legend at the centre (C17-21),
               cross: true | "yellow"   a cross, red by default (EMU turnover
                                  board, C4-10), yellow on the Shunting
                                  Permitted Indicator (C3-159),
               bars: "off" | "on" the power-off and power-on bars of SR figs 6
                                  and 7 (C17-23),
               lamp: "W"          lamp over the board, lit at night (C3-125),
               post: true, label,
               ring: true         a yellow ring between two yellow bands across a
                                  black board, the Signal Warning Board (C3-253),
               diag: true         black diagonal bands on a yellow disc, CR's
                                  high-speed approach warning board (C3-255),
               postBands: ["yellow", "black"]   the post painted in alternate
                                  bands, from the board down (C3-253, C3-257) }
     Lettering colour is chosen for contrast with the fill, never passed in.
     Where the ledger gives a board's colour (research.md: whistle and stop
     boards yellow, LV disc red, visibility post banded) the entry says so; where
     it does not (OHE boards, G-01) the entry leaves `fill` at its default, white,
     and carries the gold tag, so no colour is implied that nobody sourced.
     ====================================================================== */
  var CLIP_N = 0;          // ids for clip paths, unique on the page
  function boardFill(name) {
    return name === "yellow" ? SIGN.yellow : name === "red" ? SIGN.red : name === "black" ? SIGN.black : SIGN.white;
  }
  function boardInk(name) { return name === "red" || name === "black" ? SIGN.white : SIGN.black; }

  function board(p) {
    p = p || {};
    var shape = p.shape || "rect";
    var fillName = p.fill || "white";
    var fill = boardFill(fillName), fg = boardInk(fillName);
    var lines = p.lines || [];
    var scale = 1.5;                                  // px per cm, so 90 x 60 cm is 135 x 90
    var bw = shape === "disc" ? 64 : shape === "edge" ? 10 : Math.round((p.w || 90) * scale);
    var bh = shape === "disc" || shape === "edge" ? 64 : shape === "triangle" ? Math.round(bw * Math.sqrt(3) / 2) : Math.round((p.h || 60) * scale);
    var lampH = p.lamp ? 36 : 0, postH = p.post || p.lamp ? 40 : 0;
    var pad = 8;
    var W = Math.max(bw, shape === "edge" ? 64 : 0) + pad * 2;
    var H = lampH + bh + postH + pad * 2;
    var label = p.label || ("Board: " + (lines.concat(p.box ? [p.box] : []).join(" ") || shape));
    var svg = root(W, H, label, p);
    var cx = W / 2, top = pad + lampH, cy = top + bh / 2;

    if (postH && p.postBands) {
      var pb = 4;
      for (var q = 0; q < pb; q++) {
        svg.appendChild(s("rect", { x: cx - 4, y: top + bh - 2 + q * (postH + 2) / pb, width: 8, height: (postH + 2) / pb,
          fill: boardFill(p.postBands[q % 2]), style: stroke(1.5) }));
      }
    } else if (postH) svg.appendChild(s("rect", { x: cx - 4, y: top + bh - 2, width: 8, height: postH + 2, style: panel(stroke(3)) }));

    if (p.lamp) {
      svg.appendChild(s("rect", { x: cx - 4, y: pad + 26, width: 8, height: 12, style: panel(stroke(2)) }));
      svg.appendChild(lampNode(cx, pad + 14, p.lamp, true, true));
    }

    if (shape === "banded") {
      // Visibility test post: black-and-white bands (C3-184).
      var n = 6, bandH = bh / n;
      svg.appendChild(s("rect", { x: cx - 14, y: top, width: 28, height: bh, fill: SIGN.white }));
      for (var i = 0; i < n; i += 2) svg.appendChild(s("rect", { x: cx - 14, y: top + i * bandH, width: 28, height: bandH, fill: SIGN.black }));
      svg.appendChild(s("rect", { x: cx - 14, y: top, width: 28, height: bh, fill: "none", style: stroke(3) }));
      return svg;
    }

    if (shape === "disc") {
      svg.appendChild(s("circle", { cx: cx, cy: cy, r: bw / 2, fill: fill, style: stroke(3) }));
    } else if (shape === "edge") {
      svg.appendChild(s("rect", { x: cx - bw / 2, y: top, width: bw, height: bh, rx: 3, fill: fill, style: stroke(3) }));
    } else if (shape === "triangle") {
      svg.appendChild(s("path", { d: "M" + cx + " " + top + " L" + (cx + bw / 2) + " " + (top + bh) + " L" + (cx - bw / 2) + " " + (top + bh) + " Z", fill: fill, style: stroke(3, "stroke-linejoin:round") }));
      // Letter the lower half, where the triangle is wide enough to hold the figures.
      cy = top + bh * 0.62;
    } else if (shape === "diamond") {
      var hw = bw / 2, hh = bh / 2;
      svg.appendChild(s("path", { d: "M" + cx + " " + (cy - hh) + " L" + (cx + hw) + " " + cy + " L" + cx + " " + (cy + hh) + " L" + (cx - hw) + " " + cy + " Z", fill: fill, style: stroke(3, "stroke-linejoin:round") }));
    } else {
      svg.appendChild(s("rect", { x: cx - bw / 2, y: top, width: bw, height: bh, fill: fill, style: stroke(3) }));
      svg.appendChild(s("rect", { x: cx - bw / 2 + 5, y: top + 5, width: bw - 10, height: bh - 10, fill: "none", stroke: fg, "stroke-width": 1.5, opacity: 0.55 }));
    }

    if (p.ring) {
      svg.appendChild(s("rect", { x: cx - bw / 2 + 4, y: top + 6, width: bw - 8, height: bh * 0.12, fill: SIGN.yellow }));
      svg.appendChild(s("rect", { x: cx - bw / 2 + 4, y: top + bh - 6 - bh * 0.12, width: bw - 8, height: bh * 0.12, fill: SIGN.yellow }));
      svg.appendChild(s("circle", { cx: cx, cy: cy, r: bh * 0.22, fill: "none", stroke: SIGN.yellow, "stroke-width": bh * 0.09 }));
    }
    if (p.diag && shape === "disc") {
      var clip = "dg" + (++CLIP_N);
      svg.appendChild(s("clipPath", { id: clip }, [s("circle", { cx: cx, cy: cy, r: bw / 2 - 1.5 })]));
      var bands = s("g", { "clip-path": "url(#" + clip + ")" });
      for (var d = -3; d <= 3; d++) {
        bands.appendChild(s("rect", { x: cx - 6 + d * 18, y: cy - bw, width: 9, height: bw * 2, fill: SIGN.black,
          transform: "rotate(45 " + cx + " " + cy + ")" }));
      }
      svg.appendChild(bands);
      svg.appendChild(s("circle", { cx: cx, cy: cy, r: bw / 2, fill: "none", style: stroke(3) }));
    }

    if (p.cross) {
      svg.appendChild(s("path", { d: "M" + (cx - 20) + " " + (cy - 20) + " L" + (cx + 20) + " " + (cy + 20) + " M" + (cx + 20) + " " + (cy - 20) + " L" + (cx - 20) + " " + (cy + 20), stroke: p.cross === "yellow" ? SIGN.yellow : SIGN.red, "stroke-width": 9, "stroke-linecap": "butt" }));
    }

    // SR fig 6 (off): two vertical bars with a horizontal bar in the gap between
    // them; fig 7 (on): three vertical bars in an unbroken line (C17-23).
    if (p.bars) {
      var barW = bw * 0.14, barH = bh * 0.62, gapX = bw * 0.24;
      var offX = gapX * 1.35;
      var xs = p.bars === "on" ? [cx - gapX, cx, cx + gapX] : [cx - offX, cx + offX];
      xs.forEach(function (x) { svg.appendChild(s("rect", { x: x - barW / 2, y: cy - barH / 2, width: barW, height: barH, fill: fg })); });
      if (p.bars === "off") svg.appendChild(s("rect", { x: cx - offX + barW / 2 + 3, y: cy - barW * 0.4, width: offX * 2 - barW - 6, height: barW * 0.8, fill: fg }));
      else if (p.bars !== "on") throw new Error("Rails.draw.board: unknown bars '" + p.bars + "'");
    }

    // Lettering: fit the longest line to the usable width, then centre the block.
    var usable = (shape === "diamond" ? bw * 0.78 : shape === "triangle" ? bw * 0.42 : bw - 22);
    var count = lines.length + (p.box ? 1 : 0);
    if (count) {
      var longest = lines.reduce(function (m, l) { return Math.max(m, l.length); }, p.box ? p.box.length + 2 : 1);
      var size = Math.min(26, usable / (longest * 0.62), (bh - 18) / (count * 1.25));
      var gap = size * 1.25;
      var y0 = cy - ((count - 1) * gap) / 2 + size * 0.35;
      lines.forEach(function (l, i) { svg.appendChild(text(l, cx, y0 + i * gap, size, { fill: fg })); });
      if (p.box) {
        var by = y0 + lines.length * gap;
        var bwid = Math.max(36, p.box.length * size * 0.66 + 10);
        svg.appendChild(s("rect", { x: cx - bwid / 2, y: by - size * 1.0, width: bwid, height: size * 1.4, fill: "none", stroke: fg, "stroke-width": 2 }));
        svg.appendChild(text(p.box, cx, by, size, { fill: fg }));
      }
    }
    return svg;
  }

  /* ======================================================================
     5. HAND
     params: { pose: "stop" | "stop-arms" | "proceed" | "caution" | "shunt-away"
                     | "shunt-toward" | "shunt-coupling" | "all-ready" | "all-right"
                     | "circle",
               time: "day" | "night", label }
     Poses follow G&SR 3.53-3.56 (C3-169..176). Day uses flags, night a hand
     lamp; "stop-arms" is the flagless day stop, both arms raised. A drawing
     shows a held position, so a wave is drawn as arrows around the flag, and
     "caution" and "shunt-away" are the same movement at different speeds
     (C3-172, C3-173): the drawing cannot show speed, so the entry's text must.
     Each arm is [side, angle, item, motion]; angle is in SVG degrees from
     pointing right, clockwise, so -90 is straight up, 90 straight down and
     110 down and to the left.
     ====================================================================== */
  var ARM_LEN = 44;
  var POSES = {
    "stop": {
      name: "Stop", arms: [["R", -62, "R"], ["L", 110]]
    },
    // Day only: C3-169 gives arms raised as a day signal, and a white lamp waved
    // across the body as the night one. `day: false` / `night: false` make the
    // renderer refuse the other time instead of inventing a form for it.
    "stop-arms": {
      name: "Stop, both arms raised", arms: [["R", -62], ["L", -118]], night: false
    },
    "stop-white": {
      name: "Stop, white lamp waved across the body", day: false,
      arms: [["R", 10, "W", "horizontal"], ["L", 110]]
    },
    "proceed": {
      name: "Proceed", arms: [["R", -20, "G"], ["L", 110]]
    },
    "caution": {
      name: "Proceed with caution", arms: [["R", -20, "G", "vertical"], ["L", 110]]
    },
    "shunt-away": {
      name: "Shunt, move away from the signaller", arms: [["R", -20, "G", "vertical"], ["L", 110]]
    },
    "shunt-toward": {
      name: "Shunt, move towards the signaller", arms: [["R", 10, "G", "horizontal"], ["L", 110]]
    },
    "shunt-coupling": {
      name: "Shunt, move slowly for coupling",
      arms: [["R", -62, "G", "toward"], ["L", -118, "R", "toward"]],
      night: { arms: [["R", -48, "G", "twist"], ["L", 110]] }
    },
    "all-ready": {
      name: "All ready", arms: [["R", -64, "G", "horizontal+vertical"], ["L", 110]]
    },
    // SR 4.42(i), C4-16: a green flag held out horizontally by day, a green light
    // waved horizontally by night.
    "all-right": {
      name: "All right", arms: [["R", 0, "G"], ["L", 110]],
      night: { arms: [["R", 10, "G", "horizontal"], ["L", 110]] }
    },
    // WR SR 8.02(1), C8-11: a green flag or light moved in a circle three times.
    "circle": {
      name: "Complete arrival, green moved in a circle three times", arms: [["R", -40, "G", "circle"], ["L", 110]]
    }
  };

  var FIG_CX = 90, SHOULDER_Y = 66;

  function figureStyle(night) {
    return night ? "stroke:#d6d9e2;fill:none;stroke-width:7;stroke-linecap:round;stroke-linejoin:round"
                 : "stroke:var(--ink,#141414);fill:none;stroke-width:7;stroke-linecap:round;stroke-linejoin:round";
  }

  function polar(x, y, deg, r) {
    var a = deg * Math.PI / 180;
    return [x + r * Math.cos(a), y + r * Math.sin(a)];
  }

  function arrowHead(x, y, deg, color) {
    // Head pointing along `deg`, drawn as a filled triangle.
    var a = polar(x, y, deg, 0), b = polar(x, y, deg + 150, 8), c = polar(x, y, deg - 150, 8);
    return s("path", { d: "M" + a[0] + " " + a[1] + " L" + b[0] + " " + b[1] + " L" + c[0] + " " + c[1] + " Z", fill: color });
  }

  function motionMarks(hx, hy, kind, color) {
    var g = s("g", { stroke: color, "stroke-width": 3, "stroke-linecap": "round", fill: "none" });
    function line(x1, y1, x2, y2, d1, d2) {
      g.appendChild(s("line", { x1: x1, y1: y1, x2: x2, y2: y2 }));
      if (d1 != null) g.appendChild(arrowHead(x1, y1, d1, color));
      if (d2 != null) g.appendChild(arrowHead(x2, y2, d2, color));
    }
    if (kind === "vertical" || kind === "horizontal+vertical") line(hx + 34, hy - 22, hx + 34, hy + 22, -90, 90);
    if (kind === "horizontal" || kind === "horizontal+vertical") {
      var y = kind === "horizontal" ? hy + 34 : hy - 46;
      line(hx - 26, y, hx + 26, y, 180, 0);
    }
    if (kind === "toward") line(hx - 14, hy - 46, hx + 14, hy - 46, 0, 180);
    if (kind === "twist") {
      g.appendChild(s("path", { d: "M" + (hx + 4) + " " + (hy - 30) + " A16 16 0 1 1 " + (hx + 30) + " " + (hy - 8) }));
      g.appendChild(arrowHead(hx + 30, hy - 8, 100, color));
    }
    if (kind === "circle") {
      // Nearly a full turn around the flag, with the count beside it.
      var ccx = hx + 12, ccy = hy - 26, a0 = polar(ccx, ccy, 120, 30), a1 = polar(ccx, ccy, 60, 30);
      g.appendChild(s("path", { d: "M" + a0[0] + " " + a0[1] + " A30 30 0 1 1 " + a1[0] + " " + a1[1] }));
      g.appendChild(arrowHead(a1[0], a1[1], 150, color));
      g.appendChild(text("×3", ccx - 44, ccy - 22, 15, { style: "fill:" + color + ";stroke:none" }));
    }
    return g;
  }

  function flagNode(x, y, code, dir) {
    // Staff held upright from the hand, cloth flying outward (dir = 1 right, -1 left).
    var g = s("g", null);
    g.appendChild(s("line", { x1: x, y1: y + 6, x2: x, y2: y - 34, stroke: "#7a5a2b", "stroke-width": 3, "stroke-linecap": "round" }));
    g.appendChild(s("rect", { x: dir < 0 ? x - 24 : x, y: y - 34, width: 24, height: 17, fill: ASPECT[code].lit, style: stroke(2) }));
    return g;
  }

  function lampBox(x, y, code) {
    var g = s("g", null);
    g.appendChild(s("rect", { x: x - 8, y: y - 14, width: 16, height: 22, rx: 3, fill: HOUSING, stroke: "#d6d9e2", "stroke-width": 2 }));
    g.appendChild(s("circle", { cx: x, cy: y - 3, r: 11, fill: ASPECT[code].lit, opacity: 0.3 }));
    g.appendChild(s("circle", { cx: x, cy: y - 3, r: 5.5, fill: ASPECT[code].lit }));
    return g;
  }

  function hand(p) {
    p = p || {};
    var pose = POSES[p.pose || "stop"];
    if (!pose) throw new Error("Rails.draw.hand: unknown pose '" + p.pose + "'");
    var night = p.time === "night";
    if ((night && pose.night === false) || (!night && pose.day === false)) {
      throw new Error("Rails.draw.hand: pose '" + p.pose + "' has no " + (night ? "night" : "day") + " form in the rule");
    }
    var spec = night && pose.night ? pose.night : pose;
    var W = 180, H = 240, LIFT = 40;            // LIFT leaves headroom for raised flags
    var label = p.label || (pose.name + ", by " + (night ? "night" : "day"));
    var svg = root(W, H, label, p);

    if (night) {
      svg.appendChild(s("rect", { x: 1.5, y: 1.5, width: W - 3, height: H - 3, rx: 4, fill: "#10131c", style: stroke(3) }));
    }
    var all = s("g", { transform: "translate(0," + LIFT + ")" });
    var fig = s("g", { style: figureStyle(night) });
    fig.appendChild(s("circle", { cx: FIG_CX, cy: 34, r: 13, style: night ? "fill:#10131c" : "fill:var(--panel,#fff)" }));
    fig.appendChild(s("path", { d: "M" + FIG_CX + " 47 L" + FIG_CX + " 116 M" + FIG_CX + " 116 L" + (FIG_CX - 18) + " 180 M" + FIG_CX + " 116 L" + (FIG_CX + 18) + " 180" }));
    all.appendChild(fig);
    if (!night) svg.appendChild(s("line", { x1: 14, y1: H - 12, x2: W - 14, y2: H - 12, style: stroke(3, "stroke-linecap:round") }));

    var arrowColor = night ? "#d6d9e2" : "var(--ink,#141414)";
    var arms = s("g", { style: figureStyle(night) });
    var overlay = s("g", null);
    spec.arms.forEach(function (a) {
      var side = a[0], ang = a[1], item = a[2], motion = a[3];
      var sx = FIG_CX + (side === "R" ? 3 : -3), sy = SHOULDER_Y;
      var end = polar(sx, sy, ang, ARM_LEN);
      arms.appendChild(s("line", { x1: sx, y1: sy, x2: end[0], y2: end[1] }));
      if (item) overlay.appendChild(night ? lampBox(end[0], end[1] - 2, item) : flagNode(end[0], end[1], item, side === "L" ? -1 : 1));
      if (motion) overlay.appendChild(motionMarks(end[0], end[1], motion, arrowColor));
    });
    all.appendChild(arms);
    all.appendChild(overlay);
    svg.appendChild(all);
    return svg;
  }

  /* ======================================================================
     6. INDICATOR
     params: { type: "directional" | "stencil" | "multi-lamp" | "matrix",
               dir: "left" | "right"   (directional, matrix),
               text: "2" | "A" | "12"  (stencil, multi-lamp, matrix),
               lit: true, label }
     C3-105..108: a directional indicator is a row of white lights to the left
     or right and shows nothing for the straight route; a stencil is a lit
     letter or number; a multi-lamp is miniature lamps forming one; the matrix
     type shows the road number plus the directional row for a turnout.
     An indicator shows a route only when its signal is "off" (C3-105), so the
     simulator draws `lit: false`, a dark plate, otherwise.
     The ledger does not give the row's angle; it is drawn inclined at 45
     degrees, the common IR form. That angle is unconfirmed.
     ====================================================================== */
  var DOT_FONT = {
    "0": "01110 10001 10011 10101 11001 10001 01110", "1": "00100 01100 00100 00100 00100 00100 01110",
    "2": "01110 10001 00001 00010 00100 01000 11111", "3": "11110 00001 00001 01110 00001 00001 11110",
    "4": "00010 00110 01010 10010 11111 00010 00010", "5": "11111 10000 11110 00001 00001 10001 01110",
    "6": "00110 01000 10000 11110 10001 10001 01110", "7": "11111 00001 00010 00100 01000 01000 01000",
    "8": "01110 10001 10001 01110 10001 10001 01110", "9": "01110 10001 10001 01111 00001 00010 01100",
    "A": "01110 10001 10001 11111 10001 10001 10001", "B": "11110 10001 10001 11110 10001 10001 11110",
    "C": "01110 10001 10000 10000 10000 10001 01110", "D": "11110 10001 10001 10001 10001 10001 11110",
    "E": "11111 10000 10000 11110 10000 10000 11111", "F": "11111 10000 10000 11110 10000 10000 10000",
    "G": "01110 10001 10000 10111 10001 10001 01111", "H": "10001 10001 10001 11111 10001 10001 10001",
    "L": "10000 10000 10000 10000 10000 10000 11111", "M": "10001 11011 10101 10101 10001 10001 10001",
    "N": "10001 11001 10101 10011 10001 10001 10001", "P": "11110 10001 10001 11110 10000 10000 10000",
    "R": "11110 10001 10001 11110 10100 10010 10001", "S": "01111 10000 10000 01110 00001 00001 11110",
    "T": "11111 00100 00100 00100 00100 00100 00100", "U": "10001 10001 10001 10001 10001 10001 01110"
  };
  var PLATE_H = 84;

  function dotGlyphs(str, x0, y0, pitch, lit) {
    var g = s("g", null), r = pitch * 0.36;
    String(str).split("").forEach(function (ch, ci) {
      var rows = DOT_FONT[ch.toUpperCase()];
      if (!rows) throw new Error("Rails.draw.indicator: no dot-matrix glyph for '" + ch + "'");
      rows.split(" ").forEach(function (row, ri) {
        row.split("").forEach(function (bit, k) {
          var cx = x0 + (ci * 6 + k) * pitch, cy = y0 + ri * pitch;
          if (bit === "1" && lit) {
            g.appendChild(s("circle", { cx: cx, cy: cy, r: r * 1.45, fill: ASPECT.W.lit, opacity: 0.18 }));
            g.appendChild(s("circle", { cx: cx, cy: cy, r: r, fill: ASPECT.W.lit }));
          } else {
            g.appendChild(s("circle", { cx: cx, cy: cy, r: r, fill: bit === "1" ? LAMP_OFF : "#1b1d22" }));
          }
        });
      });
    });
    return g;
  }

  function dirRow(cx, cy, dir, lit) {
    var g = s("g", null), sgn = dir === "left" ? -1 : 1;
    for (var i = 0; i < 5; i++) {
      var f = i - 2;                                  // -2 .. 2 along the row
      var x = cx + f * 12 * sgn, y = cy - f * 12;
      if (lit) {
        g.appendChild(s("circle", { cx: x, cy: y, r: 11, fill: ASPECT.W.lit, opacity: 0.22 }));
        g.appendChild(s("circle", { cx: x, cy: y, r: 5.5, fill: ASPECT.W.lit }));
      } else {
        g.appendChild(s("circle", { cx: x, cy: y, r: 5.5, fill: LAMP_OFF }));
      }
    }
    return g;
  }

  function indicator(p) {
    p = p || {};
    var type = p.type || "directional";
    var lit = p.lit !== false;
    var text_ = p.text == null ? "" : String(p.text);
    var dir = p.dir === "left" ? "left" : "right";
    var pitch = 8, glyphW = text_.length * 6 * pitch;
    var W, svg, label;

    if (type === "directional") W = 108;
    else if (type === "matrix") W = glyphW + 108 + 14;
    else W = Math.max(92, glyphW + 40);
    label = p.label || ("Route indicator, " + type + (text_ ? " " + text_ : "") + (type === "directional" || type === "matrix" ? ", " + dir : "") + (lit ? ", lit" : ", dark"));
    svg = root(W, PLATE_H, label, p);
    svg.appendChild(s("rect", { x: 3, y: 3, width: W - 6, height: PLATE_H - 6, rx: 8, fill: HOUSING, style: stroke(3) }));

    if (type === "directional") {
      svg.appendChild(dirRow(W / 2, PLATE_H / 2, dir, lit));
    } else if (type === "stencil") {
      var size = Math.min(56, (W - 24) / (Math.max(1, text_.length) * 0.7));
      var t = text(text_, W / 2, PLATE_H / 2 + size * 0.36, size, { fill: lit ? ASPECT.W.lit : LAMP_OFF });
      svg.appendChild(t);
    } else if (type === "multi-lamp") {
      svg.appendChild(dotGlyphs(text_, W / 2 - (glyphW - pitch) / 2 + pitch * 0.5, 14, pitch, lit));
    } else if (type === "matrix") {
      svg.appendChild(dotGlyphs(text_, 20, 14, pitch, lit));
      svg.appendChild(dirRow(W - 54, PLATE_H / 2, dir, lit));
    } else {
      throw new Error("Rails.draw.indicator: unknown type '" + type + "'");
    }
    return svg;
  }

  /* ======================================================================
     7. SUBSIDIARY
     params: { type: "disc" | "poslight" | "banner", pos: "on" | "off",
               territory: "two" | "multi"   (disc only), label }
     Drawn from the GR figures in GSR-WR (C3-231..233):
       · disc      a white disc left of the post, a red bar across it pivoted
                   by the post. "On": bar horizontal, red light. "Off": the
                   bar's free end drops in two-aspect territory (green light)
                   and rises in multiple-aspect territory (yellow light)
       · poslight  two white lights, side by side at "on", upper left and
                   lower right at "off" (C3-84)
       · banner    a black-edged yellow band on a white disc, horizontal at
                   "on", top left to bottom right at "off", R marker below
     The figures give no angles. The disc bar is drawn at the slope the
     figures show; the banner at 45°, the low end of SR's 45°–60° (C3-89).
     ====================================================================== */
  // SVG degrees about the pivot by the post: positive raises the bar's free end.
  var DISC_BAR_OFF = { two: -35, multi: 30 };
  var DISC_LIGHT_OFF = { two: "G", multi: "Y" };

  function subsidiary(p) {
    p = p || {};
    var type = p.type || "disc", on = p.pos !== "off";
    if (p.pos && p.pos !== "on" && p.pos !== "off") throw new Error("Rails.draw.subsidiary: pos must be 'on' or 'off'");
    var label, svg;

    if (type === "disc") {
      var terr = p.territory === "multi" ? "multi" : "two";
      label = p.label || ("Disc Shunt signal, " + (on ? "on" : "off") + ", " + (terr === "multi" ? "multiple" : "two") + "-aspect territory");
      svg = root(150, 170, label, p);
      svg.appendChild(s("line", { x1: 8, y1: 158, x2: 142, y2: 158, style: stroke(3, "stroke-linecap:round") }));
      svg.appendChild(s("rect", { x: 84, y: 10, width: 8, height: 148, style: panel(stroke(3)) }));
      svg.appendChild(s("circle", { cx: 56, cy: 66, r: 32, fill: SIGN.white, style: stroke(3) }));
      var px = 74, py = 66;
      svg.appendChild(s("rect", { x: px - 44, y: py - 6, width: 48, height: 12, fill: SIGN.red,
        transform: "rotate(" + (on ? 0 : DISC_BAR_OFF[terr]) + " " + px + " " + py + ")", style: stroke(1.5) }));
      svg.appendChild(s("circle", { cx: px, cy: py, r: 3.5, style: ink() }));
      svg.appendChild(lampNode(122, 66, on ? "R" : DISC_LIGHT_OFF[terr], true, true));
      return svg;
    }

    if (type === "poslight") {
      label = p.label || ("Position-light Shunt signal, " + (on ? "on: two white lights side by side" : "off: two white lights inclined"));
      svg = root(120, 160, label, p);
      svg.appendChild(s("line", { x1: 8, y1: 148, x2: 112, y2: 148, style: stroke(3, "stroke-linecap:round") }));
      svg.appendChild(s("rect", { x: 56, y: 80, width: 8, height: 68, style: panel(stroke(3)) }));
      svg.appendChild(s("rect", { x: 18, y: 12, width: 84, height: 70, rx: 6, fill: HOUSING, style: stroke(3) }));
      (on ? [[40, 58], [80, 58]] : [[40, 34], [80, 58]]).forEach(function (c) {
        svg.appendChild(lampNode(c[0], c[1], "W", true));
      });
      return svg;
    }

    if (type === "banner") {
      label = p.label || ("Banner repeating signal, " + (on ? "band horizontal: signal ahead on" : "band inclined: signal ahead off"));
      svg = root(110, 200, label, p);
      svg.appendChild(s("line", { x1: 8, y1: 190, x2: 102, y2: 190, style: stroke(3, "stroke-linecap:round") }));
      svg.appendChild(s("rect", { x: 51, y: 92, width: 8, height: 98, style: panel(stroke(3)) }));
      svg.appendChild(s("circle", { cx: 55, cy: 52, r: 42, fill: SIGN.white, style: stroke(3) }));
      var band = s("g", { transform: "rotate(" + (on ? 0 : 45) + " 55 52)" });
      band.appendChild(s("rect", { x: 14, y: 42, width: 82, height: 20, fill: SIGN.black }));
      band.appendChild(s("rect", { x: 14, y: 47, width: 82, height: 10, fill: SIGN.yellow }));
      svg.appendChild(band);
      svg.appendChild(s("circle", { cx: 55, cy: 52, r: 42, fill: "none", style: stroke(3) }));
      // The R plate hangs beside the post, as the semaphore's marker does, so its
      // letter never sits across the post's outline.
      svg.appendChild(s("g", { transform: "translate(63,128)" }, [marker({ embed: true, text: "R" })]));
      return svg;
    }
    throw new Error("Rails.draw.subsidiary: unknown type '" + type + "'");
  }

  /* ======================================================================
     8. TRACK
     params: { mode: "clip" | "layout" | "fouling", label, ... }
       · clip     a detonator on the railhead, label up, clasps bent round the
                  head (C3-181), in cross-section. The ledger gives no size or
                  colour, so it takes the page's ink
       · layout   { marks: [{ at: 600, n: 1, text }], end: "signal" |
                  "obstruction" }: detonators along one line, distances to
                  scale, the ~10 m spacing inside a group widened so it shows
       · fouling  two lines joining, and the whitewashed block (T-41) where
                  their centres close to 4.265 m or 4.725 m (T-40)
     Nothing here is an aspect, so no aspect colour is used.
     ====================================================================== */
  function track(p) {
    p = p || {};
    var mode = p.mode || "clip", svg;
    var small = { "font-weight": 600, style: "fill:var(--ink,#141414)" };

    if (mode === "clip") {
      svg = root(160, 140, p.label || "Detonator clipped label up on the railhead, cross-section", p);
      svg.appendChild(s("path", { d: "M58 44 h44 v20 h-14 v42 h30 v14 h-76 v-14 h30 v-42 h-14 Z", style: panel(stroke(3, "stroke-linejoin:round")) }));
      svg.appendChild(s("rect", { x: 52, y: 28, width: 56, height: 16, rx: 3, style: ink() }));
      svg.appendChild(s("path", { d: "M54 36 h-6 v34 h14 M106 36 h6 v34 h-14", fill: "none", style: stroke(4, "stroke:var(--ink,#141414);stroke-linecap:round;stroke-linejoin:round") }));
      return svg;
    }

    if (mode === "layout") {
      var marks = p.marks || [];
      if (!marks.length) throw new Error("Rails.draw.track: layout needs marks");
      var W = 520, y = 62, x0 = 60, x1 = 470;
      var far = Math.max.apply(null, marks.map(function (m) { return m.at; }));
      svg = root(W, 124, p.label || ("Detonators at " + marks.map(function (m) { return m.n + " at " + m.at + " m"; }).join(", ") + " from the " + (p.end || "signal")), p);
      svg.appendChild(s("line", { x1: 14, y1: y, x2: x1 + 16, y2: y, style: stroke(4, "stroke-linecap:round") }));
      svg.appendChild(text("train", 32, y - 32, 13, small));
      svg.appendChild(s("path", { d: "M16 " + (y - 22) + " h30", style: stroke(2.5) }));
      svg.appendChild(arrowHead(48, y - 22, 0, "var(--ink,#141414)"));
      if (p.end === "obstruction") {
        svg.appendChild(s("path", { d: "M" + (x1 - 9) + " " + (y - 9) + " l18 18 M" + (x1 + 9) + " " + (y - 9) + " l-18 18", style: stroke(4) }));
        svg.appendChild(text("obstruction", x1, y - 18, 13, small));
      } else {
        svg.appendChild(s("path", { d: "M" + x1 + " " + y + " v-34 h12", fill: "none", style: stroke(3) }));
        svg.appendChild(s("circle", { cx: x1 + 14, cy: y - 34, r: 7, style: panel(stroke(3)) }));
        svg.appendChild(text("signal", x1, y + 26, 13, small));
      }
      marks.forEach(function (m) {
        var cx = x1 - (m.at / far) * (x1 - x0);
        for (var i = 0; i < m.n; i++) {
          svg.appendChild(s("rect", { x: cx + (i - (m.n - 1) / 2) * 12 - 4, y: y - 9, width: 8, height: 8, style: ink() }));
        }
        svg.appendChild(s("line", { x1: cx, y1: y + 8, x2: cx, y2: y + 16, style: stroke(1.5) }));
        svg.appendChild(text(m.text || (m.at + " m"), cx, y + 32, 13, small));
      });
      return svg;
    }

    if (mode === "fouling") {
      svg = root(420, 170, p.label || "Fouling mark: a whitewashed block between two joining lines, where their centres close to 4.265 m or 4.725 m", p);
      svg.appendChild(s("line", { x1: 12, y1: 130, x2: 408, y2: 130, style: stroke(5, "stroke-linecap:round") }));
      svg.appendChild(s("line", { x1: 120, y1: 130, x2: 408, y2: 34, style: stroke(5, "stroke-linecap:round") }));
      // At x = 300 the lines are 60 units apart: the block sits between them,
      // the dimension line just beyond it.
      svg.appendChild(s("rect", { x: 262, y: 96, width: 44, height: 10, rx: 4, fill: SIGN.white, style: stroke(2.5) }));
      svg.appendChild(s("line", { x1: 330, y1: 64, x2: 330, y2: 126, style: stroke(1.5) }));
      svg.appendChild(arrowHead(330, 64, -90, "var(--ink,#141414)"));
      svg.appendChild(arrowHead(330, 126, 90, "var(--ink,#141414)"));
      svg.appendChild(text("4.265 or", 340, 96, 13, Object.assign({}, small, { "text-anchor": "start" })));
      svg.appendChild(text("4.725 m", 340, 112, 13, Object.assign({}, small, { "text-anchor": "start" })));
      svg.appendChild(s("line", { x1: 284, y1: 108, x2: 284, y2: 140, style: stroke(1.5, "stroke-dasharray:3 3") }));
      svg.appendChild(text("fouling mark", 284, 156, 13, small));
      return svg;
    }
    throw new Error("Rails.draw.track: unknown mode '" + mode + "'");
  }

  /* ======================================================================
     9. PANEL
     params: { label }
     A relay-interlocking panel mimic: a main line with one loop. Every colour
     here is one SEM Part II 21.3 gives (research.md ST-201): a set and locked
     route lit white, an occupied track lit red, a stop signal at "on" shown by a
     red light. Clear track with no route is unlit, as SEM Part I 7.172.2 has it
     for a CTC panel (ST-189). Occupied red is the aspect red, because it means
     the same thing: do not enter. The route white is plain white, not lunar
     white, which on this page means calling-on. No rule read gives a colour
     for the lie of a point, so points are not coloured.
     ====================================================================== */
  var PANEL = {
    face: HOUSING,
    unlit: "#3b4049",        // "not lit": drawn dim so the layout still reads
    route: "#ffffff",
    post: "#8a9099",
    label: "#c9ccd2"
  };

  function panelTrack(points, colour) {
    return s("polyline", {
      points: points.map(function (p) { return p.join(","); }).join(" "),
      fill: "none", stroke: colour, "stroke-width": 7, "stroke-linecap": "butt", "stroke-linejoin": "round"
    });
  }

  // A stop signal at "on": a stem from the track and one lamp lit red.
  function panelSignal(x, y, up) {
    var dy = up ? -1 : 1;
    return s("g", null, [
      s("line", { x1: x, y1: y + 10 * dy, x2: x, y2: y + 24 * dy, stroke: PANEL.post, "stroke-width": 2 }),
      s("line", { x1: x, y1: y + 24 * dy, x2: x + 10, y2: y + 24 * dy, stroke: PANEL.post, "stroke-width": 2 }),
      s("circle", { cx: x + 16, cy: y + 24 * dy, r: 6, fill: ASPECT.R.lit })
    ]);
  }

  function stationPanel(p) {
    // Narrow: the legend's type grows so it still reads at 11 px on a 360 px phone.
    var fs = p.narrow ? 22 : 13, pitch = p.narrow ? 34 : 26;
    var H = 178 + 3 * pitch + 30;
    var svg = root(560, H, p.label || "Station panel mimic: clear track unlit, a set and locked route into the loop in white, an occupied section of the main line in red, three stop signals at on shown as red lamps", p);
    svg.appendChild(s("rect", { x: 2, y: 2, width: 556, height: H - 4, fill: PANEL.face, style: stroke(3) }));
    // Gaps of 6 units between sections stand for the joints that bound each track section.
    svg.appendChild(panelTrack([[20, 110], [134, 110]], PANEL.route));                       // approach, route set
    svg.appendChild(panelTrack([[140, 110], [180, 62], [334, 62]], PANEL.route));            // into the loop
    svg.appendChild(panelTrack([[340, 62], [380, 110]], PANEL.unlit));                       // loop exit
    svg.appendChild(panelTrack([[146, 110], [374, 110]], PANEL.unlit));                      // main line, clear
    svg.appendChild(panelTrack([[386, 110], [540, 110]], ASPECT.R.lit));                     // occupied
    svg.appendChild(panelSignal(110, 110, false));
    svg.appendChild(panelSignal(300, 62, true));
    svg.appendChild(panelSignal(330, 110, false));
    var lab = { fill: PANEL.label, "font-weight": 600, "text-anchor": "start" };
    [
      [PANEL.unlit, "line", "unlit: clear track, no route set"],
      [PANEL.route, "line", "white: route set and locked"],
      [ASPECT.R.lit, "line", "red: occupied track, route set or not"],
      [ASPECT.R.lit, "lamp", "red lamp: a stop signal at on"]
    ].forEach(function (r, i) {
      var y = 178 + i * pitch;
      svg.appendChild(r[1] === "line"
        ? s("line", { x1: 20, y1: y - 5, x2: 54, y2: y - 5, stroke: r[0], "stroke-width": 7 })
        : s("circle", { cx: 37, cy: y - 5, r: 6, fill: r[0] }));
      svg.appendChild(text(r[2], 66, y, fs, lab));
    });
    return svg;
  }

  /* ======================================================================
     10. STRIP
     A straight-line schematic for the reference sections (PLAN-visual.md):
     one or more tracks, the things that stand along them, and the ranges
     between. Positions run 0 to 100 along the track and say only what comes
     before what. No strip is drawn to scale, and every caption says so.

     params: { label, rows: [{ title, items: [...] }] }
     items:  { t: "signal", at, text, lit: ["Y", "Y"] }  lit lamps only; none = an unlit head
             { t: "board", at, text }                     a board; its face is not drawn
             { t: "points", at, text }                    a line leaving this one
             { t: "mark", at, text }                      a dashed line across the track
             { t: "train", from, to, text }               a train or vehicle on the track
             { t: "span", from, to, text, short, open, lane }
                                                          a bracket; open: "start" or "end"; spans
                                                          that do not overlap may share a lane
             { t: "station", from, to, text }             a station's extent
             { t: "arrow", from, to, text }               a message passed from one place to another
             { t: "link", at, n, href, text }             a numbered callout to a section
     Any `text` may hold "\n" for a second line; on anything but a span,
     `lane: 1` drops a wide-layout label one line pair lower, so two close labels
     do not touch. `short` is the text a span or arrow carries when narrow, where
     its label runs up the side of the range and has only the range's length.

     Wide, the track runs left to right, things stand above it and their labels
     sit below. Narrow (p.narrow, under STRIP_MIN_WIDE px), the track runs top to
     bottom, labels sit to its right and ranges to its left, so no label lands
     under 11 px on a phone.
     ====================================================================== */
  var STRIP = {
    W: 900, X0: 40, L: 820,       // wide: drawing width, track start and length
    NL: 720, NL_MIN: 300,         // narrow: longest and shortest track; narrowLength() picks between
    FS: 15, LINE: 18,             // label size and line pitch, in drawing units
    LANE: 34,                     // pitch of the narrow layout's range lanes
    TRAIN: "fill:var(--link,#0a4ea3);"   // trains in the blue the simulator uses
  };

  function label(str, x, y, o) {
    o = o || {};
    var t = s("text", {
      x: x, y: y, "font-size": o.size || STRIP.FS, "text-anchor": o.anchor || "middle",
      "font-weight": o.weight || 600,
      transform: o.rot ? "rotate(-90 " + x + " " + y + ")" : null,
      style: "font-family:" + (o.font || "var(--f-body,system-ui,sans-serif)") + ";fill:" + (o.fill || "var(--ink,#141414)") +
             (o.link ? ";text-decoration:underline" : "")
    });
    String(str || "").split("\n").forEach(function (line, i) {
      var sp = s("tspan", { x: x, dy: i === 0 ? 0 : STRIP.LINE });
      sp.textContent = line;
      t.appendChild(sp);
    });
    return t;
  }
  function nLines(str) { return String(str || "").split("\n").length; }

  function line(x1, y1, x2, y2, w, extra) {
    return s("line", { x1: x1, y1: y1, x2: x2, y2: y2, style: stroke(w, extra) });
  }

  // A head: lit lamps stacked in a black housing, or an empty housing for a
  // signal whose aspect the drawing does not mean to show.
  // `ri` adds a lit route indicator above the head: three white lights in a
  // row slanting up to the left, the way the turnout leaves the main line.
  // `focus` sets the head on a nameboard-yellow plate, so a placement strip
  // can single out one signal among several (PLAN-signals.md B3).
  function stripHead(cx, bottom, lit, ri, focus) {
    var kids = [];
    var h = lit && lit.length ? lit.length * 16 + 8 : 28;
    if (focus) kids.push(s("rect", { x: cx - 19, y: bottom - h - (ri ? 30 : 8), width: 38, height: h + (ri ? 38 : 16), rx: 8,
                                     style: "fill:var(--board,#f2b705);" + stroke(2.5) }));
    if (lit && lit.length) {
      kids.push(s("rect", { x: cx - 11, y: bottom - h, width: 22, height: h, rx: 4, fill: HOUSING, style: stroke(2) }));
      lit.forEach(function (c, i) {
        kids.push(s("circle", { cx: cx, cy: bottom - 12 - i * 16, r: 6, fill: ASPECT[c].lit }));
      });
    } else {
      kids.push(s("rect", { x: cx - 9, y: bottom - 28, width: 18, height: 28, rx: 4, fill: HOUSING, style: stroke(2) }));
    }
    if (ri) {
      kids.push(s("rect", { x: cx - 15, y: bottom - h - 24, width: 30, height: 20, rx: 4, fill: HOUSING, style: stroke(2) }));
      [0, 1, 2].forEach(function (k) {
        kids.push(s("circle", { cx: cx + 8 - k * 8, cy: bottom - h - 9 - k * 4, r: 3.2, fill: ASPECT.W.lit }));
      });
    }
    return s("g", null, kids);
  }

  // How far a strip signal's head, with its route indicator and focus plate,
  // reaches above its post; 0 for anything that is not a signal.
  function headExtent(it) {
    if (it.t !== "signal") return 0;
    return (it.lit && it.lit.length ? it.lit.length * 16 + 8 : 28) + (it.ri ? 24 : 0) + (it.focus ? 8 : 0);
  }

  function arrowTip(x, y, dir, vertical) {
    var pts = vertical
      ? [[x, y], [x - 6, y - 11 * dir], [x + 6, y - 11 * dir]]
      : [[x, y], [x - 11 * dir, y - 6], [x - 11 * dir, y + 6]];
    return s("polygon", { points: pts.map(function (q) { return q.join(","); }).join(" "), style: ink() });
  }

  // A thing with an `href` is a link to a section: its label turns link blue and
  // underlined, and the label (with the shape, for a station) sits inside an <a>.
  function linked(it, node) {
    return it.href ? s("a", { href: it.href }, [node]) : node;
  }
  function itemLabel(it, x, y, o) {
    o = o || {};
    if (it.href) { o.fill = "var(--link,#0a4ea3)"; o.link = true; }
    return linked(it, label(it.text, x, y, o));
  }

  function stripWide(p) {
    var X = function (u) { return STRIP.X0 + u * STRIP.L / 100; };
    var out = [], y = 8;
    p.rows.forEach(function (row) {
      var items = row.items;
      var has = function (t) { return items.some(function (it) { return it.t === t; }); };
      if (row.title) { out.push(label(row.title, 8, y + 16, { anchor: "start", weight: 800, size: 16 })); y += 30; }
      if (has("arrow")) {
        items.filter(function (it) { return it.t === "arrow"; }).forEach(function (it) {
          var dir = it.to > it.from ? 1 : -1;
          out.push(label(it.text, (X(it.from) + X(it.to)) / 2, y + 16));
          out.push(line(X(it.from), y + 28, X(it.to) - 10 * dir, y + 28, 3));
          out.push(arrowTip(X(it.to), y + 28, dir));
        });
        y += 44;
      }
      if (has("station")) {
        var st = items.filter(function (it) { return it.t === "station"; });
        st.forEach(function (it) {
          var sy = y + (it.lane || 0) * 40;
          out.push(linked(it, s("rect", { x: X(it.from), y: sy, width: X(it.to) - X(it.from), height: 30, style: "fill:var(--paper,#f3ecd6);" + stroke(2) })));
          out.push(itemLabel(it, (X(it.from) + X(it.to)) / 2, sy + 20));
        });
        y += 2 + 40 * (1 + Math.max.apply(null, st.map(function (it) { return it.lane || 0; })));
      }
      if (has("link")) {
        items.filter(function (it) { return it.t === "link"; }).forEach(function (it) {
          out.push(linked(it, s("g", null, [
            s("circle", { cx: X(it.at), cy: y + 15, r: 14, style: "fill:var(--board,#f2b705);" + stroke(2.5) }),
            label(String(it.n), X(it.at), y + 20, { weight: 800, fill: "#141414" })
          ])));
        });
        y += 36;
      }
      // A tall head (several lit lamps, a route indicator, a focus plate) needs
      // more room above the track than the 62 units a plain one gets.
      var trackY = y + Math.max(62, 34 + Math.max.apply(null, items.map(headExtent)));
      out.push(line(STRIP.X0 - 16, trackY, STRIP.X0 + STRIP.L + 16, trackY, 4));
      var lanePitch = 2 * STRIP.LINE + 8;
      var lanes = items.some(function (it) { return it.lane === 1; }) ? 2 : 1;
      var lab = function (it, x) {
        if (it.text) out.push(itemLabel(it, x, trackY + 32 + (it.lane === 1 ? lanePitch : 0)));
      };
      items.forEach(function (it) {
        var x = X(it.at);
        if (it.t === "signal") {
          out.push(line(x, trackY, x, trackY - 30, 3));
          out.push(stripHead(x, trackY - 30, it.lit, it.ri, it.focus));
          lab(it, x);
        } else if (it.t === "board") {
          out.push(line(x, trackY, x, trackY - 30, 3));
          out.push(s("rect", { x: x - 13, y: trackY - 50, width: 26, height: 20, style: panel() + stroke(2.5) }));
          lab(it, x);
        } else if (it.t === "points") {
          out.push(line(x, trackY, x + 46, trackY - 28, 4));
          lab(it, x + 10);
        } else if (it.t === "mark") {
          out.push(line(x, trackY - 26, x, trackY + 16, 2.5, "stroke-dasharray:5 4"));
          lab(it, x);
        } else if (it.t === "train") {
          var x1 = X(it.from), x2 = X(it.to);
          out.push(s("polygon", { points: [[x1, trackY - 10], [x2 - 12, trackY - 10], [x2, trackY], [x2 - 12, trackY + 10], [x1, trackY + 10]].map(function (q) { return q.join(","); }).join(" "),
                                  style: STRIP.TRAIN + stroke(2.5) }));
          lab(it, (x1 + x2) / 2);
        } else if (it.t === "link") {
          out.push(line(x, trackY - 28, x, trackY - 4, 2, "stroke-dasharray:3 3"));
        }
      });
      y = trackY + 32 + (lanes - 1) * lanePitch + (Math.max.apply(null, items.map(function (it) { return it.t !== "span" && it.text ? nLines(it.text) : 1; })) - 1) * STRIP.LINE + 8;
      var spans = items.filter(function (it) { return it.t === "span"; });
      var spanLanes = spans.length ? 1 + Math.max.apply(null, spans.map(function (it) { return it.lane || 0; })) : 0;
      spans.forEach(function (it) {
        var by = y + 14 + (it.lane || 0) * 48, a = X(it.from), b = X(it.to);
        out.push(line(a, by, b, by, 2.5));     // an open end has no tick: the range runs on past the drawing
        if (it.open !== "start") out.push(line(a, by, a, by - 10, 2.5));
        if (it.open !== "end") out.push(line(b, by, b, by - 10, 2.5));
        out.push(label(it.text, (a + b) / 2, by + 20));
      });
      if (spans.length) y += 14 + spanLanes * 48 - 6 + (Math.max.apply(null, spans.map(function (it) { return nLines(it.text); })) - 1) * STRIP.LINE;
      y += 18;
    });
    var svg = root(STRIP.W, y, p.label || "Strip diagram", p);
    out.forEach(function (n) { svg.appendChild(n); });
    return svg;
  }

  function stripNarrow(p) {
    var out = [], y = 8, width = 0;
    p.rows.forEach(function (row) {
      var items = row.items;
      var kinds = function (t) { return items.filter(function (it) { return it.t === t; }); };
      var spans = kinds("span"), arrows = kinds("arrow"), stations = kinds("station");
      var spanLanes = spans.length ? 1 + Math.max.apply(null, spans.map(function (it) { return it.lane || 0; })) : 0;
      var stLanes = stations.length ? 1 + Math.max.apply(null, stations.map(function (it) { return it.lane || 0; })) : 0;
      var leftLanes = spanLanes + (arrows.length ? 1 : 0) + stLanes;
      var pts = kinds("points").length ? 22 : 0;
      var Xt = 22 + leftLanes * STRIP.LANE + pts;
      var laneX = function (i) { return Xt - 22 - pts - i * STRIP.LANE; };
      if (row.title) { out.push(label(row.title, 8, y + 16, { anchor: "start", weight: 800, size: 16 })); y += 34; }
      var y0 = y + 16, NL = narrowLength(items);
      var Y = function (u) { return y0 + u * NL / 100; };
      out.push(line(Xt, y0 - 12, Xt, Y(100) + 12, 4));
      var tx = Xt + 54 + (items.some(function (it) { return it.focus || it.ri; }) ? 8 : 0), lastBottom = Y(100) + 12;
      var lab = function (it, yy) {
        if (!it.text) return;
        out.push(itemLabel(it, tx, yy + 5, { anchor: "start" }));
        lastBottom = Math.max(lastBottom, yy + 5 + (nLines(it.text) - 1) * STRIP.LINE + 6);
        width = Math.max(width, tx + 8 + Math.max.apply(null, it.text.split("\n").map(function (l) { return l.length; })) * 8.4);
      };
      items.forEach(function (it) {
        var yy = Y(it.at);
        if (it.t === "signal") {
          out.push(line(Xt, yy, Xt + 24, yy, 3));
          var n = it.lit && it.lit.length ? it.lit.length * 16 + 8 : 28;
          out.push(stripHead(Xt + 35, yy + n / 2, it.lit, it.ri, it.focus));
          lab(it, yy);
        } else if (it.t === "board") {
          out.push(line(Xt, yy, Xt + 22, yy, 3));
          out.push(s("rect", { x: Xt + 22, y: yy - 10, width: 24, height: 20, style: panel() + stroke(2.5) }));
          lab(it, yy);
        } else if (it.t === "points") {
          out.push(line(Xt, yy, Xt - 20, yy + 40, 4));
          lab(it, yy + 10);
        } else if (it.t === "mark") {
          out.push(line(Xt - 16, yy, Xt + 26, yy, 2.5, "stroke-dasharray:5 4"));
          lab(it, yy);
        } else if (it.t === "train") {
          var y1 = Y(it.from), y2 = Y(it.to);
          out.push(s("polygon", { points: [[Xt - 10, y1], [Xt + 10, y1], [Xt + 10, y2 - 12], [Xt, y2], [Xt - 10, y2 - 12]].map(function (q) { return q.join(","); }).join(" "),
                                  style: STRIP.TRAIN + stroke(2.5) }));
          lab(it, (y1 + y2) / 2);
        } else if (it.t === "link") {
          out.push(linked(it, s("g", null, [
            s("circle", { cx: Xt + 36, cy: yy, r: 14, style: "fill:var(--board,#f2b705);" + stroke(2.5) }),
            label(String(it.n), Xt + 36, yy + 5, { weight: 800, fill: "#141414" })
          ])));
          lab(it, yy);
        }
      });
      spans.forEach(function (it) {
        var lx = laneX(it.lane || 0), a = Y(it.from), b = Y(it.to);
        out.push(line(lx, a, lx, b, 2.5));
        if (it.open !== "start") out.push(line(lx, a, lx + 10, a, 2.5));
        if (it.open !== "end") out.push(line(lx, b, lx + 10, b, 2.5));
        out.push(label(it.short || it.text, lx - 8, (a + b) / 2, { rot: true }));
      });
      arrows.forEach(function (it) {
        var lx = laneX(spanLanes), dir = it.to > it.from ? 1 : -1;
        out.push(line(lx, Y(it.from), lx, Y(it.to) - 10 * dir, 3));
        out.push(arrowTip(lx, Y(it.to), dir, true));
        out.push(label(it.short || it.text, lx - 8, (Y(it.from) + Y(it.to)) / 2, { rot: true }));
      });
      stations.forEach(function (it) {
        var lx = laneX(spanLanes + (arrows.length ? 1 : 0) + (stLanes - 1 - (it.lane || 0)));
        out.push(linked(it, s("rect", { x: lx - 14, y: Y(it.from), width: 28, height: Y(it.to) - Y(it.from), style: "fill:var(--paper,#f3ecd6);" + stroke(2) })));
        out.push(itemLabel(Object.assign({}, it, { text: it.short || it.text }), lx + 5, (Y(it.from) + Y(it.to)) / 2, { rot: true }));
      });
      y = lastBottom + 24;
    });
    var svg = root(Math.ceil(Math.max(width, 300)), y, p.label || "Strip diagram", p);
    out.forEach(function (n) { svg.appendChild(n); });
    return svg;
  }

  // How long a narrow track must be: long enough that each label clears the next
  // one down, and that each range is longer than the label running up its side,
  // and no longer, so a phone does not scroll past empty track.
  function narrowLength(items) {
    var at = function (it) { return it.at !== undefined ? it.at : (it.from + it.to) / 2; };
    var named = items.filter(function (it) { return it.text && ["span", "arrow", "station"].indexOf(it.t) < 0; })
                     .sort(function (a, b) { return at(a) - at(b); });
    var need = STRIP.NL_MIN;
    for (var i = 1; i < named.length; i++) {
      var gap = (at(named[i]) - at(named[i - 1])) / 100;
      // Two heads one after the other must not touch either: half of each, plus a gap.
      var heads = named[i].t === "signal" && named[i - 1].t === "signal" ? (headExtent(named[i]) + headExtent(named[i - 1])) / 2 + 12 : 0;
      if (gap > 0) need = Math.max(need, (nLines(named[i - 1].text) * STRIP.LINE + 16) / gap, heads / gap);
    }
    items.forEach(function (it) {
      if (["span", "arrow", "station"].indexOf(it.t) < 0) return;
      var txt = it.short || it.text || "";
      need = Math.max(need, (txt.length * 8 + 24) / (Math.abs(it.to - it.from) / 100));
    });
    return Math.min(Math.ceil(need), STRIP.NL);
  }

  // For the quiz (PLAN-round2.md B5): `letters` swaps each labelled thing's name for
  // a letter, A first along the track, and blanks the ranges, whose names would
  // give the answer away; `unlit` puts every lamp out. Links are dropped.
  var RANGES = ["span", "arrow", "station"];
  // `skip` lists kinds that get no letter, as a train in a question about signals.
  function letterMap(row, skip) {
    var at = function (it) { return it.at !== undefined ? it.at : (it.from + it.to) / 2; };
    var named = row.items.filter(function (it) { return it.text && RANGES.indexOf(it.t) < 0 && (skip || []).indexOf(it.t) < 0; })
                         .sort(function (a, b) { return at(a) - at(b); });
    var m = {};
    named.forEach(function (it, i) { m[it.text] = String.fromCharCode(65 + i); });
    return m;
  }

  function strip(p) {
    if (!p.rows || !p.rows.length) throw new Error("strip: no rows");
    if (p.letters || p.unlit) {
      p = Object.assign({}, p, { rows: p.rows.map(function (row) {
        var m = p.letters ? letterMap(row, p.letterSkip) : null;
        return Object.assign({}, row, { items: row.items.map(function (it) {
          var c = Object.assign({}, it);
          if (p.unlit) delete c.lit;
          if (m) {
            delete c.href;
            if (RANGES.indexOf(c.t) >= 0) { c.text = ""; c.short = ""; }
            else if (c.text) c.text = m[c.text] || "";
          }
          return c;
        }) });
      }) });
    }
    return p.narrow ? stripNarrow(p) : stripWide(p);
  }

  /* ======================================================================
     11. XSEC
     A broad-gauge track cross-section (PLAN-visual.md F1): formation,
     ballast, sleeper, two rails and their clips, with dimension lines. Not
     to scale. Every label comes from params, so the drawing says nothing its
     caption does not cite; a label left out of params is not drawn. One
     layout for both widths: a wide plate shows it at 1.3 times its units.
     With `cant` (PLAN-round2.md B4) the sleeper and rails turn about the
     inner rail's head, which stays at the reference level, and a dimension
     marks how far the outer rail stands above it.
     params: { label, rail, clip, sleeper, ballast, cushion, gauge, formation }
             or { label, cant: true, inner, outer, cantText }
     ====================================================================== */
  var FIG_FS = 17;              // label size for the fixed-layout figures; 11.9 px on a 390 px phone
  // Drawn steep enough to read at a glance. 10 degrees on a 1750 mm rail-centre base
  // would be about 300 mm, past any cap T-20 gives, so the caption says "not to scale".
  var CANT_TILT = 10;
  function plate(W, H, p) {
    return root(W, H, p.label, { width: p.narrow ? W : Math.round(W * 1.3), height: p.narrow ? H : Math.round(H * 1.3) });
  }
  function xsec(p) {
    var W = 460, H = p.formation ? 300 : 262, svg = plate(W, H, p);
    var o = { size: FIG_FS }, L = { anchor: "start", size: FIG_FS }, R = { anchor: "end", size: FIG_FS };
    var add = function (n) { svg.appendChild(n); };
    var PX = 185, PY = 112, tilt = p.cant ? CANT_TILT : 0;       // pivot: the inner rail's head
    var rot = function (x, y) {
      var a = -tilt * Math.PI / 180, dx = x - PX, dy = y - PY;
      return [PX + dx * Math.cos(a) - dy * Math.sin(a), PY + dx * Math.sin(a) + dy * Math.cos(a)];
    };
    add(s("rect", { x: 40, y: 226, width: 380, height: 24, style: "fill:var(--paper,#f3ecd6);" + stroke(2) }));
    // The ballast's top follows the sleeper's top face, so under cant it rises to the outer side.
    var tl = rot(112, 150), tr = rot(348, 150);
    add(s("polygon", { points: tl.join(",") + " " + tr.join(",") + " 390,226 70,226", style: "fill:var(--paper,#f3ecd6);" + stroke(2) }));
    var g = s("g", { transform: tilt ? "rotate(" + (-tilt) + " " + PX + " " + PY + ")" : null });
    g.appendChild(s("rect", { x: 130, y: 150, width: 200, height: 20, style: panel() + stroke(2.5) }));
    [185, 275].forEach(function (cx) {
      g.appendChild(s("rect", { x: cx - 9, y: 112, width: 18, height: 10, style: ink() }));
      g.appendChild(s("rect", { x: cx - 3, y: 122, width: 6, height: 20, style: ink() }));
      g.appendChild(s("rect", { x: cx - 15, y: 142, width: 30, height: 8, style: ink() }));
      [-19, 19].forEach(function (dx) { g.appendChild(s("circle", { cx: cx + dx, cy: 146, r: 4, style: panel() + stroke(2) })); });
    });
    add(g);
    if (p.cant) {
      // the inner rail's head level, carried across to the outer rail, and the rise above it
      var top = rot(284, 112);
      add(line(150, PY, 318, PY, 1.5, "stroke-dasharray:6 5"));
      add(line(top[0] + 4, top[1], 318, top[1], 1.5));
      add(line(310, PY, 310, top[1], 1.5));
      add(label(p.inner, 4, 34, L));             add(line(70, 60, 178, 108, 1.5));
      add(label(p.outer, 456, 26, R));           add(line(390, 48, 282, 92, 1.5));
      add(label(p.cantText, 456, 82, R));        add(line(336, 92, 314, 102, 1.5));
      return svg;
    }
    // gauge, between the running faces of the two heads
    add(line(194, 96, 266, 96, 1.5)); add(line(194, 90, 194, 104, 1.5)); add(line(266, 90, 266, 104, 1.5));
    add(label(p.gauge, 230, 86, o));
    // ballast cushion under the sleeper
    add(line(230, 172, 230, 224, 1.5)); add(line(224, 172, 236, 172, 1.5)); add(line(224, 224, 236, 224, 1.5));
    add(label(p.cushion, 222, 204, R));
    add(label(p.rail, 4, 100, L));               add(line(100, 112, 174, 116, 1.5));
    add(label(p.clip, 456, 62, R));              add(line(372, 82, 297, 144, 1.5));
    add(label(p.sleeper, 4, 162, L));            add(line(74, 170, 128, 162, 1.5));
    add(label(p.ballast, 456, 122, R));          add(line(400, 148, 364, 176, 1.5));
    add(label(p.formation, 230, 274, o));
    return svg;
  }

  /* ======================================================================
     11b. TURNOUT
     A turnout in plan (PLAN-round2.md B4), laid out as the figure in para 426
     of the Permanent Way Manual draws one: switch, lead and crossing
     assemblies in that order along the track (T-43), the crossing's nose and
     wing rails, and a check rail inside each outer rail opposite the crossing
     (T-46). Not to scale: the angle is opened up so each part can be seen.
     The train runs left to right and diverges to the right, downwards here.
     params: { label, assemblies: [switch, lead, crossing], stock, tongue,
               check, wing, nose }
     ====================================================================== */
  var TURNOUT = {
    W: 480, U: 150, G: 56,        // drawing width; the straight track's upper rail and its gauge
    TOE: 60, HEEL: 135,           // toe and heel of the switch
    NOSE: 280,                    // the nose of crossing, where the curved rail meets the straight one
    FW: 7,                        // flangeway: how far a wing or check rail stands off its running rail
    TAIL: 52                      // how far past the nose the wing and check rails run
  };
  function turnout(p) {
    var T = TURNOUT, U = T.U, G = T.G, Lr = U + G, W = T.W;
    // The lead is a parabola from the toe that meets the straight track's lower rail at the
    // nose; past the nose the diverging track runs straight at the angle it arrived at.
    var R = Math.pow(T.NOSE - T.TOE, 2) / (2 * G), SN = (T.NOSE - T.TOE) / R;
    var d = function (x) { return x <= T.TOE ? 0 : x <= T.NOSE ? Math.pow(x - T.TOE, 2) / (2 * R) : G + SN * (x - T.NOSE); };
    var THROAT = T.TOE + Math.sqrt(2 * R * (G - T.FW)), END = T.NOSE + T.TAIL, X1 = W - 8;
    var H = Math.ceil(Lr + d(X1) + 14), svg = plate(W, H, p);
    var add = function (n) { svg.appendChild(n); };
    var o = { size: FIG_FS }, R0 = { anchor: "end", size: FIG_FS }, L0 = { anchor: "start", size: FIG_FS };
    var along = function (x0, x1, f) {
      var pts = [], n = 30;
      for (var i = 0; i <= n; i++) { var x = x0 + (x1 - x0) * i / n; pts.push([x, f(x)]); }
      return pts;
    };
    var rail = function (pts, w) {
      add(s("path", { d: "M" + pts.map(function (q) { return q[0].toFixed(1) + "," + q[1].toFixed(1); }).join(" L"),
                      style: "fill:none;stroke-linejoin:round;" + stroke(w || 3) }));
    };
    var curved = function (x) { return U + d(x); }, outer = function (x) { return Lr + d(x); };
    rail([[8, U], [X1, U]]);                                                   // straight outer rail
    rail(along(8, X1, outer));                                                 // diverging outer rail
    // the curved tongue and lead rail, which turns at the throat to become a wing rail
    rail(along(T.TOE, THROAT, curved).concat([[END, Lr - T.FW], [END + 8, Lr - T.FW - 7]]));
    // the straight tongue and lead rail, which turns at the throat to become the other wing rail
    rail([[T.TOE, Lr]].concat(along(THROAT, END, function (x) { return curved(x) + T.FW; }),
                             [[END + 8, curved(END) + T.FW + 7]]));
    rail([[T.NOSE, Lr], [X1, Lr]]);                                            // the nose: its straight leg
    rail(along(T.NOSE, X1, curved));                                           // and its diverging leg
    // check rails, inside each outer rail, opposite the crossing, ends flared into the track
    var C0 = THROAT - 30, C1 = END - 6;
    rail([[C0 - 8, U + T.FW + 7], [C0, U + T.FW], [C1, U + T.FW], [C1 + 8, U + T.FW + 7]], 2.5);
    rail([[C0 - 8, outer(C0 - 8) - T.FW - 7]].concat(along(C0, C1, function (x) { return outer(x) - T.FW; }),
                                                     [[C1 + 8, outer(C1 + 8) - T.FW - 7]]), 2.5);
    // the three assemblies, bracketed above the track
    var spans = [[T.TOE, T.HEEL], [T.HEEL, THROAT - 16], [THROAT - 16, END + 8]], BY = 66;
    (p.assemblies || []).forEach(function (txt, i) {
      var a = spans[i][0] + 3, b = spans[i][1] - 3;
      add(line(a, BY, b, BY, 2)); add(line(a, BY, a, BY + 9, 2)); add(line(b, BY, b, BY + 9, 2));
      add(label(txt, (a + b) / 2, BY - 28, o));
    });
    if (p.stock) { add(label(p.stock, 8, 118, L0)); add(line(40, 124, 52, U - 3, 1.5)); }
    if (p.tongue) { add(label(p.tongue, 70, Lr - 12, L0)); add(line(118, Lr - 28, 126, curved(126) + 4, 1.5)); }
    if (p.check) { add(label(p.check, 472, 118, R0)); add(line(380, 122, C1 - 10, U + T.FW + 1, 1.5)); }
    if (p.wing) { add(label(p.wing, 472, Lr - 22, R0)); add(line(384, Lr - 28, END + 10, Lr - T.FW - 8, 1.5)); }
    if (p.nose) { add(label(p.nose, 472, Lr + 26, R0)); add(line(368, Lr + 20, T.NOSE + 3, Lr + 1.5, 1.5)); }
    return svg;
  }

  /* ======================================================================
     12. CODE
     A class code set large in mono, with a bracket under each part and its
     meaning on a leader below (PLAN-visual.md F6). The labels step down from
     right to left, so no leader crosses another part's label.
     params: { label, parts: [{ s: "W", text: "gauge:\nbroad" }, { s: "-" }, ...] }
     ====================================================================== */
  function codeAnatomy(p) {
    var FS = 64, ADV = FS * 0.6, X0 = 18, BASE = 132, PITCH = 46;   // JetBrains Mono advances 0.6 em
    var parts = p.parts, named = parts.filter(function (q) { return q.text; });
    var W = 380, H = BASE + named.length * PITCH + 12, svg = plate(W, H, p);
    var x = X0, k = 0;
    parts.forEach(function (q) {
      var w = q.s.length * ADV, cx = x + w / 2;
      svg.appendChild(label(q.s, x, 70, { anchor: "start", size: FS, weight: 700, font: "var(--f-mono,ui-monospace,monospace)" }));
      if (q.text) {
        svg.appendChild(line(x + 4, 88, x + w - 4, 88, 2.5));
        svg.appendChild(line(x + 4, 80, x + 4, 88, 2.5));
        svg.appendChild(line(x + w - 4, 80, x + w - 4, 88, 2.5));
        var ly = BASE + (named.length - 1 - k) * PITCH;
        svg.appendChild(line(cx, 90, cx, ly - 16, 1.5));
        svg.appendChild(label(q.text, cx - 4, ly, { anchor: "start", size: FIG_FS }));
        k++;
      }
      x += w;
    });
    return svg;
  }

  /* ======================================================================
     13. LENGTHS
     Bars drawn to scale within each group, never across groups (PLAN-visual.md
     F7). A group is either `bars` (one bar per value) or `stack` (parts laid
     end to end, with an optional limit line).
     params: { label, groups: [{ title, unit, bars: [{ text, value }] } |
                               { title, unit, stack: [{ text, value }], total, limit }] }
     ====================================================================== */
  function lengths(p) {
    var W = 400, X0 = 12, MAXW = 300, out = [], y = 8;
    p.groups.forEach(function (g) {
      out.push(label(g.title, X0, y + 18, { anchor: "start", size: FIG_FS, weight: 800 }));
      y += 32;
      if (g.bars) {
        var max = Math.max.apply(null, g.bars.map(function (b) { return b.value; }));
        g.bars.forEach(function (b) {
          var w = b.value / max * MAXW;
          out.push(label(b.text, X0, y + 16, { anchor: "start", size: FIG_FS }));
          out.push(s("rect", { x: X0, y: y + 24, width: w, height: 16, style: ink() }));
          out.push(label(b.value.toLocaleString("en-IN") + " " + g.unit, X0 + w + 8, y + 38, { anchor: "start", size: FIG_FS }));
          y += 50;
        });
      } else {
        var total = g.stack.reduce(function (a, b) { return a + b.value; }, 0), sc = 360 / Math.max(total, g.limit ? g.limit.value : 0), x = X0;
        g.stack.forEach(function (b, i) {
          var w = b.value * sc;
          out.push(s("rect", { x: x, y: y + 4, width: Math.max(w, 3), height: 22, style: (i === 0 || i === g.stack.length - 1 ? ink() : panel()) + stroke(2) }));
          x += w;
        });
        out.push(label(g.body, X0, y + 50, { anchor: "start", size: FIG_FS }));
        if (g.limit) {
          var lx = X0 + g.limit.value * sc;
          out.push(line(lx, y - 6, lx, y + 32, 2, "stroke-dasharray:5 4"));
          out.push(label(g.limit.text, lx, y + 50, { anchor: "end", size: FIG_FS }));   // level with the body label, under its own line
        }
        y += 50 + Math.max(nLines(g.body), g.limit ? nLines(g.limit.text) : 1) * STRIP.LINE;
      }
      y += 12;
    });
    var svg = plate(W, y, p);
    out.forEach(function (n) { svg.appendChild(n); });
    return svg;
  }

  /* ======================================================================
     14. TREE
     Boxes in rows, with a line from each box to the box it answers to
     (PLAN-visual.md F8, F9). A row too wide for the drawing breaks into
     several, so a narrow tree stays readable; list a row's boxes that carry no
     lines first, and the boxes the row below points at land on its last line.
     Box widths are estimated from character counts, generously.
     params: { label, rows: [[{ id, text }]], narrowRows, edges: [{ from, to, text, short, dashed }] }
     A box's first line is its name, set bold. `narrowRows` re-orders the boxes
     for a phone, and an edge's `short` replaces its text there.
     ====================================================================== */
  function tree(p) {
    var W = p.narrow ? 380 : 900, PAD = 10, GAP = 18, CHAR = 8.4, ROWGAP = p.narrow ? 58 : 66;
    var box = {}, out = [], y = 8;
    var size = function (n) {
      var ls = String(n.text).split("\n");
      return { w: Math.min(W - 16, Math.max.apply(null, ls.map(function (l) { return l.length; })) * CHAR + 2 * PAD), h: ls.length * STRIP.LINE + 2 * PAD - 2 };
    };
    (p.narrow && p.narrowRows ? p.narrowRows : p.rows).forEach(function (row) {
      var lines = [[]], used = 0;
      row.forEach(function (n) {
        var z = size(n);
        if (lines[lines.length - 1].length && used + GAP + z.w > W - 16) { lines.push([]); used = 0; }
        lines[lines.length - 1].push({ n: n, z: z });
        used += (used ? GAP : 0) + z.w;
      });
      lines.forEach(function (ln, li) {
        var tw = ln.reduce(function (a, q) { return a + q.z.w; }, 0) + GAP * (ln.length - 1), x = (W - tw) / 2;
        var h = Math.max.apply(null, ln.map(function (q) { return q.z.h; }));
        ln.forEach(function (q) {
          box[q.n.id] = { x: x, y: y, w: q.z.w, h: q.z.h };
          out.push(s("rect", { x: x, y: y, width: q.z.w, height: q.z.h, style: panel() + stroke(2.5) }));
          var t = label(q.n.text, x + PAD, y + PAD + 13, { anchor: "start", weight: 500 });
          t.firstChild.setAttribute("font-weight", 800);
          out.push(t);
          x += q.z.w + GAP;
        });
        y += h + (li < lines.length - 1 ? 14 : ROWGAP);
      });
    });
    (p.edges || []).forEach(function (e) {
      var a = box[e.from], b = box[e.to];
      if (!a || !b) throw new Error("tree: edge " + e.from + " to " + e.to + " names a missing box");
      var x1 = a.x + a.w / 2, y1 = a.y, x2 = b.x + b.w / 2 + (e.dx || 0), y2 = b.y + b.h;
      out.unshift(line(x1, y1, x2, y2, 2.5, e.dashed ? "stroke-dasharray:7 5" : ""));
      var txt = p.narrow && e.short !== undefined ? e.short : e.text;
      if (txt) {
        var el = label(txt, (x1 + x2) / 2 + (e.lx || 8), (y1 + y2) / 2 + 5 - (nLines(txt) - 1) * STRIP.LINE / 2, { anchor: e.anchor || "start", size: 14, fill: "var(--ink-soft,#4a4638)" });
        // A halo in the page colour, painted under the letters, so a line passing behind never strikes through them.
        el.setAttribute("style", el.getAttribute("style") + ";stroke:var(--panel,#fff);stroke-width:6px;stroke-linejoin:round;paint-order:stroke");
        out.push(el);
      }
    });
    var svg = root(W, y - ROWGAP + 12, p.label, p);
    out.forEach(function (n) { svg.appendChild(n); });
    return svg;
  }

  // A reference section can ask for a drawing in plain HTML:
  // <figure class="fig" data-draw='{"kind":"panel"}'>, whose fallback text says
  // it needs JavaScript; `"fig":"id"` pulls its parameters from data/figures.js.
  // {"sign":"<id>"}: the drawings of one catalogue entry, side by side, each
  // with its short caption from the entry. The figure's own <figcaption> carries
  // the citations, so a sub-drawing's caption is a <span>, not a second
  // figcaption. Section 3 and the catalogue then draw one head from one spec.
  // A strip sits in a block's narrow column, so it always takes the narrow
  // layout. `ids` may be one id or a list, for a block that explains two entries.
  function signDrawings(ids) {
    var draws = [].concat(ids).reduce(function (all, id) {
      var e = (Rails.data.signs || []).filter(function (x) { return x.id === id; })[0];
      if (!e) throw new Error("no sign '" + id + "' in data/signs.js");
      if (!e.draw.length) throw new Error("sign '" + id + "' has no drawing");
      return all.concat(e.draw);
    }, []);
    var wrap = document.createElement("div");
    wrap.className = "figs";
    draws.forEach(function (d) {
      var sub = document.createElement("div");
      sub.className = "sub" + (d.kind === "strip" ? " sub-strip" : "");
      sub.append(render(d.kind === "strip" ? Object.assign({}, d, { narrow: true }) : d));
      if (d.cap) {
        var c = document.createElement("span");
        c.className = "sub-cap";
        c.textContent = d.cap;
        sub.append(c);
      }
      wrap.append(sub);
    });
    return wrap;
  }

  // Rendering failures stay on the figure, as in the catalogue. A figure narrower
  // than STRIP_MIN_WIDE px gets `narrow: true` and lays out for a phone, and it
  // draws again whenever its width crosses that line.
  var STRIP_MIN_WIDE = 840;    // the wide strip is 900 units; below this it would set labels under 14 px
  function drawOne(fig) {
    var narrow = fig.clientWidth - 32 < STRIP_MIN_WIDE;
    fig.setAttribute("data-narrow", String(narrow));
    var old = fig.querySelector(":scope > svg, :scope > .fig-error, :scope > .figs");
    if (old) old.remove();
    try {
      var spec = JSON.parse(fig.getAttribute("data-draw"));
      if (spec.sign) {
        fig.insertBefore(signDrawings(spec.sign), fig.firstChild);
        var todo = fig.querySelector(".todo");
        if (todo) todo.remove();
        return;
      }
      spec.narrow = narrow;
      var svg = render(spec);
      var fallback = fig.querySelector(".todo");
      if (fallback) fallback.remove();
      fig.insertBefore(svg, fig.firstChild);
    } catch (e) {
      var err = document.createElement("p");
      err.className = "fig-error";
      err.textContent = "This drawing failed: " + e.message;
      fig.insertBefore(err, fig.firstChild);
    }
  }
  document.addEventListener("DOMContentLoaded", function () {
    var figs = document.querySelectorAll("[data-draw]");
    figs.forEach(drawOne);
    if (!("ResizeObserver" in window)) return;
    var ro = new ResizeObserver(function (entries) {
      entries.forEach(function (e) {
        var narrow = e.target.clientWidth - 32 < STRIP_MIN_WIDE;
        if (String(narrow) !== e.target.getAttribute("data-narrow")) drawOne(e.target);
      });
    });
    figs.forEach(function (f) { ro.observe(f); });
  });

  /* ======================================================================
     ENGINE
     params: { headlight: true, markers: "W" | "R", label }
     An engine seen from the front, for its lights only: the electric headlight
     and two marker lights (C4-01), or two red marker lights when shunting
     (C4-02). No row places the lights on the front, so the headlight is drawn
     high in the middle and the markers low at the corners, and every entry that
     uses this drawing says so.
     ====================================================================== */
  function engine(p) {
    var W = 170, H = 150, svg = root(W, H, p.label || "Engine front with its lights", p);
    svg.appendChild(s("rect", { x: 20, y: 10, width: 130, height: 120, rx: 18, style: panel(stroke(3)) }));
    svg.appendChild(s("rect", { x: 36, y: 26, width: 98, height: 34, rx: 6, style: "fill:var(--paper,#f3ecd6);" + stroke(2.5) }));
    svg.appendChild(line(10, H - 8, W - 10, H - 8, 3, "stroke-linecap:round"));
    if (p.headlight) svg.appendChild(lampNode(85, 76, "W", true, true));
    [44, 126].forEach(function (x) { svg.appendChild(lampNode(x, 108, p.markers || "W", true, true)); });
    return svg;
  }

  /* ======================================================================
     BRACKET
     params: { heads: [{ lamps, lit, main: true }, …], label }
     Signals for diverging lines on a bracket post, left to right as the lines
     run, each on a doll over its line, the main-line doll highest (GR 3.21,
     C3-110). Doll heights carry no measure: the rule gives only "highest".
     ====================================================================== */
  function bracket(p) {
    var heads = p.heads || [];
    var pitch = 70, W = pitch * heads.length + 20, top = 10;
    var bodyMax = Math.max.apply(null, heads.map(function (h) { return h.lamps.length * LAMP_PITCH + 14; }));
    var lift = 36, armY = top + bodyMax + lift + 30, H = armY + 90;
    var svg = root(W, H, p.label || ("Bracket post with " + heads.length + " signals, the main-line signal highest"), p);
    var cx0 = 10 + pitch / 2;
    svg.appendChild(s("rect", { x: W / 2 - 5, y: armY, width: 10, height: H - armY - 8, style: panel(stroke(3)) }));
    svg.appendChild(s("rect", { x: cx0 - 6, y: armY - 6, width: (heads.length - 1) * pitch + 12, height: 10, style: panel(stroke(3)) }));
    svg.appendChild(line(6, H - 8, W - 6, H - 8, 3, "stroke-linecap:round"));
    heads.forEach(function (h, i) {
      var cx = cx0 + i * pitch, bh = h.lamps.length * LAMP_PITCH + 14;
      var y = h.main ? top : top + lift;
      svg.appendChild(s("rect", { x: cx - 4, y: y + bh - 4, width: 8, height: armY - y - bh + 4, style: panel(stroke(2.5)) }));
      svg.appendChild(s("rect", { x: cx - 25, y: y, width: 50, height: bh, rx: 14, fill: HOUSING, style: stroke(3) }));
      h.lamps.forEach(function (code, k) {
        svg.appendChild(lampNode(cx, y + 7 + LAMP_PITCH / 2 + k * LAMP_PITCH, code, (h.lit || []).indexOf(k) >= 0));
      });
    });
    return svg;
  }

  /* ======================================================================
     TIMING
     params: { pattern: "— o", label }
     A whistle or bell code as the catalogue types it: "o" a short blast, "—" a
     long one, "O" one ring of the bell, one space between sounds, two spaces a
     pause, "…" the code repeats, "(continuous)" a blast held on. No row gives a
     blast's length in seconds (research.md IV-C reads the codes from a drawing
     that shows only long against short), so a long bar is three short ones by
     convention, and every caption says the bars show order, not time.
     ====================================================================== */
  var TICK = { SHORT: 18, LONG: 54, GAP: 12, PAUSE: 34, RING: 9, H: 18 };
  function timing(p) {
    var pat = String(p.pattern || "");
    var held = /\(continuous\)/.test(pat);
    pat = pat.replace(/\(continuous\)/, "").trim();
    var marks = [], x = 10, i = 0;
    while (i < pat.length) {
      var c = pat[i];
      if (c === " ") {
        var two = pat[i + 1] === " ";
        x += two ? TICK.PAUSE - TICK.GAP : 0;
        i += two ? 2 : 1;
        continue;
      }
      if (c === "o") { marks.push({ k: "bar", x: x, w: TICK.SHORT }); x += TICK.SHORT + TICK.GAP; }
      else if (c === "—") {
        var run = 0;
        while (pat[i + run] === "—") run++;
        var w = held ? TICK.LONG * 2.5 : TICK.LONG;
        marks.push({ k: "bar", x: x, w: w, open: held }); x += w + TICK.GAP; i += run; continue;
      }
      else if (c === "O") { marks.push({ k: "ring", x: x + TICK.RING }); x += TICK.RING * 2 + 6; }
      else if (c === "…") { marks.push({ k: "more", x: x }); x += 30 + TICK.GAP; }
      else throw new Error("Rails.draw.timing: unknown mark '" + c + "' in '" + p.pattern + "'");
      i++;
    }
    var W = Math.max(x + 6, 80), H = 44, cy = 22;
    var svg = root(W, H, p.label || ("Sound code " + p.pattern), p);
    svg.appendChild(line(4, cy, W - 4, cy, 1.5, "stroke-dasharray:2 5;opacity:.5"));
    marks.forEach(function (m) {
      if (m.k === "bar") {
        svg.appendChild(s("rect", { x: m.x, y: cy - TICK.H / 2, width: m.w, height: TICK.H, rx: m.open ? 0 : TICK.H / 2, style: ink(stroke(2)) }));
        if (m.open) svg.appendChild(arrowTip(m.x + m.w + 10, cy, 1));
      } else if (m.k === "ring") {
        svg.appendChild(s("circle", { cx: m.x, cy: cy, r: TICK.RING, style: ink(stroke(2)) }));
      } else {
        [0, 1, 2].forEach(function (d) { svg.appendChild(s("circle", { cx: m.x + 5 + d * 10, cy: cy, r: 3, style: ink() })); });
      }
    });
    return svg;
  }

  /* ======================================================================
     DISPATCH
     ====================================================================== */
  var RENDERERS = { head: head, semaphore: semaphore, marker: marker, board: board, hand: hand, indicator: indicator,
                    subsidiary: subsidiary, track: track, panel: stationPanel, strip: strip, timing: timing, bracket: bracket, engine: engine,
                    xsec: xsec, turnout: turnout, code: codeAnatomy, lengths: lengths, tree: tree };

  // render({ kind: "head", ...params }) -> <svg>. `fig: "id"` pulls the
  // parameters from data/figures.js; the spec's own keys win.
  function render(spec) {
    if (spec && spec.fig) {
      var f = Rails.data.figures && Rails.data.figures[spec.fig];
      if (!f) throw new Error("no figure '" + spec.fig + "' in data/figures.js");
      spec = Object.assign({}, f.params, spec);
    }
    var fn = spec && RENDERERS[spec.kind];
    if (!fn) throw new Error("Rails.draw: unknown drawing kind '" + (spec && spec.kind) + "'");
    return fn(spec);
  }

  Rails.draw = {
    ASPECT_NAMES: Object.keys(ASPECT),
    head: head, semaphore: semaphore, marker: marker, board: board, hand: hand, indicator: indicator,
    subsidiary: subsidiary, track: track,
    render: render,
    // The letter a strip row gives the thing labelled `text`, in letters mode.
    letterOf: function (row, text, skip) { return letterMap(row, skip)[text]; }
  };
})();
