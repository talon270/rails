/* ============================================================================
   RAILS · DATA · SIGNS
   ----------------------------------------------------------------------------
   The signs-and-lights catalogue. Every line comes from research.md and from
   nothing else; `ledger` names the rows an entry rests on, so a reader can
   check any claim against its source.

     · FIXED    semaphore and colour-light signals, subsidiary signals, indicators
     · MARKERS  the plates fixed to signals: A, P, IB, C, R, G
     · BOARDS   lineside boards, engineering indicators, train-end lights
     · OHE      boards on electrified sections
     · ENGINEERING  rules about marks on the ground that no source draws
     · HAND     hand signals, detonators, whistle and bell codes

   Fields: id, name, category, scope (GR = every zone; SR, WR, SCR, CR = that
   zone's Subsidiary Rule; DFC = the freight-corridor rulebook), meaning,
   action, where, rule, ledger (row ids), src, conf, draw (parameters for the
   renderers in js/draw.js, never SVG), and optionally:

     nodraw        why there is no drawing; every entry has one or the other
     unconfirmed   a detail of the drawing or the claim that no ledger row states
     note          a caveat that is not a doubt: a date, a variant, a scope
     pattern       a whistle or bell code, shown as typed

   Lamp codes in `draw` are R, Y, G, W; the colours themselves live in
   js/draw.js and nowhere else. Hindi legends are left out: the ledger does not
   transcribe them.

   Public namespace: window.Rails.data.signs
   ========================================================================== */
(function () {
  "use strict";

  var SR = "GSR-SR", WR = "GSR-WR", SCR = "GSR-SCR", CR = "GSR-CR", DFC = "GR-DFC";

  function mk(category) {
    return function (o) {
      o.category = category;
      o.draw = o.draw || [];
      return o;
    };
  }

  // Shared wording, so the same doubt reads the same on every card it applies to.
  var NIGHT_COLOURS = "The night colours (red on, green off) are worked out from C3-08, C3-46 and C3-48; no row states them for this signal directly.";
  var DISTANT_CAUTION_LAMP = "Which yellow lamp shows single-yellow Caution on the three-lamp Distant head is not stated (C3-32 gives only the order). Drawn as the lower one, as in the four-aspect head (C3-47).";

  /* ======================================================================
     1. FIXED SIGNALS
     ====================================================================== */
  var f = mk("Fixed signals");
  var FIXED = [
    f({
      id: "fs-stop-sem-lq", name: "Semaphore Stop signal, lower quadrant", scope: "GR",
      meaning: "A square-ended arm. Horizontal (on) is Stop; 45° to 60° below horizontal (off) is Proceed. Lower quadrant is two-aspect working.",
      action: "On: stop dead. Off: proceed.",
      where: "Immediately left of, or above, the line it governs; the arm sits on the left of the post as the approaching Loco Pilot sees it.",
      rule: "GR 3.05(4)(5), 3.08(1)(2), 3.04(2)(3)",
      ledger: ["C3-06", "C3-07", "C3-08", "C3-12", "C3-13", "C3-43", "C3-44", "C3-46", "C3-48"], src: SR, conf: "primary",
      unconfirmed: NIGHT_COLOURS,
      draw: [
        { kind: "semaphore", arm: "stop", pos: "on", cap: "On: Stop" },
        { kind: "semaphore", arm: "stop", pos: "off", cap: "Off: Proceed" }
      ]
    }),
    f({
      id: "fs-stop-sem-uq", name: "Semaphore Stop signal, upper quadrant", scope: "GR",
      meaning: "A square-ended arm working above horizontal at 45° or 90°, giving three aspects: Stop, Caution, Proceed. Used in manually operated multiple-aspect signalling.",
      action: "Stop: stop dead. Caution: proceed, be prepared to stop at the next Stop signal. Proceed: proceed.",
      where: "Left of the post as the approaching Loco Pilot sees it, immediately left of or above its line.",
      rule: "GR 3.05(4)(5), 3.08(1)(3)",
      ledger: ["C3-07", "C3-08", "C3-12", "C3-13", "C3-43", "C3-45", "C3-46", "C3-48"], src: SR, conf: "primary",
      unconfirmed: "C3-13 gives the two angles and C3-45 the three indications, but no row says which angle is Caution and which is Proceed. Drawn 45° Caution, 90° Proceed. " + NIGHT_COLOURS,
      draw: [
        { kind: "semaphore", arm: "stop", pos: "on", cap: "On: Stop" },
        { kind: "semaphore", arm: "stop", pos: -45, cap: "45° above: Caution" },
        { kind: "semaphore", arm: "stop", pos: -90, cap: "90° above: Proceed" }
      ]
    }),
    f({
      id: "fs-warner-sem", name: "Semaphore Warner", scope: "GR",
      meaning: "A fish-tailed arm that warns the Loco Pilot of the condition of the block section ahead, or that a Stop signal is approaching. Its Proceed means the block section ahead is clear when it works with the First Stop signal.",
      action: "On: proceed with caution, be prepared to stop at the next Stop signal. Off: proceed. Never taken off for a train booked to stop.",
      where: "On its own post (a fixed green light 1.5 to 2 m above it at night), or below the First or Last Stop signal on the same post, where it cannot go off while the Stop signal above is on. A standalone Warner sits an adequate distance in rear of the Stop signal it pre-warns.",
      rule: "GR 3.06, 3.43",
      ledger: ["C3-15", "C3-16", "C3-17", "C3-18", "C3-19", "C3-21", "C3-22", "C3-23", "C3-150", "C3-09"], src: SR, conf: "primary",
      unconfirmed: "The ledger gives no paint colour for a Warner arm; drawn yellow like the Distant (C3-09). Night lights are not drawn: C3-17 gives only the fixed green light above a Warner on its own post.",
      draw: [
        { kind: "semaphore", arm: "fish", pos: "on", light: null, cap: "On: Proceed with caution" },
        { kind: "semaphore", arm: "fish", pos: "off", light: null, cap: "Off: Proceed" }
      ]
    }),
    f({
      id: "fs-warner-cl", name: "Colour-light Warner", scope: "GR",
      meaning: "A colour-light Warner warns of the condition of the block section ahead, or that a Stop signal is approaching. On its own post it shows a fixed green light above a head of green over red; below a Stop signal it is the lower of two heads, each green over red.",
      action: "Own post: green over red, proceed with caution and be prepared to stop at the next Stop signal; green over green, proceed. Below a Stop signal: red over red, stop dead; green over red, proceed with caution; green over green, proceed.",
      where: "On its own post with a P marker, an adequate distance in rear of the Stop signal it pre-warns, or below the First or Last Stop signal on the same post. Never taken off for a train booked to stop.",
      rule: "GR 3.06(3)-(6), 3.17(1), 3.43",
      ledger: ["C3-16", "C3-17", "C3-18", "C3-19", "C3-20", "C3-22", "C3-92", "C3-150", "C3-241", "C3-242"], src: CR, conf: "primary",
      note: "Drawn from the Central Railway copy's figures (C3-241, C3-242); the Western Railway copy draws the same. The General Rule's text is the same in every zone.",
      draw: [
        { kind: "head", stack: [{ lamps: ["G"], lit: [0] }, { lamps: ["G", "R"], lit: [1] }], marker: "P", cap: "Own post, on: Proceed with caution" },
        { kind: "head", stack: [{ lamps: ["G"], lit: [0] }, { lamps: ["G", "R"], lit: [0] }], marker: "P", cap: "Own post, off: Proceed" },
        { kind: "head", stack: [{ lamps: ["G", "R"], lit: [1] }, { lamps: ["G", "R"], lit: [1] }], cap: "Below a Stop signal: Stop" },
        { kind: "head", stack: [{ lamps: ["G", "R"], lit: [0] }, { lamps: ["G", "R"], lit: [1] }], cap: "Below: Proceed with caution" },
        { kind: "head", stack: [{ lamps: ["G", "R"], lit: [0] }, { lamps: ["G", "R"], lit: [0] }], cap: "Below: Proceed" }
      ]
    }),
    f({
      id: "fs-distant-sem-lq", name: "Semaphore Distant, modified lower quadrant", scope: "GR",
      meaning: "A fish-tailed arm with two aspects, Caution (on) and Proceed (off). It exists only in Modified Lower Quadrant signalling, which needs a special order of the Railway Board; on Southern Railway that system is not in force.",
      action: "On: proceed, be prepared to stop at the next Stop signal. Off: proceed.",
      where: "In rear of the First Stop signal, in Modified Lower Quadrant territory only.",
      rule: "GR 3.07(1)(2) and Note, 3.28",
      ledger: ["C3-08", "C3-09", "C3-24", "C3-25", "C3-26", "C3-27", "C3-120"], src: SR, conf: "primary",
      unconfirmed: "Arm paint follows C3-08 (the colour of its on light, yellow for Caution). Night lights are not drawn: no row gives them for this arm.",
      draw: [
        { kind: "semaphore", arm: "fish", pos: "on", colour: "Y", light: null, cap: "On: Caution" },
        { kind: "semaphore", arm: "fish", pos: "off", colour: "Y", light: null, cap: "Off: Proceed" }
      ]
    }),
    f({
      id: "fs-distant-sem-uq", name: "Semaphore Distant, upper quadrant", scope: "GR",
      meaning: "A fish-tailed arm with the same three aspects as the colour-light Distant: Caution, Attention, Proceed. At night Attention shows two yellow lights 1.5 m apart.",
      action: "Caution: proceed, be prepared to stop at the next Stop signal. Attention: proceed prepared to pass the next signal at the speed set by special instructions. Proceed: the block section ahead is clear and the train runs through on the main line.",
      where: "In rear of the First Stop signal. The Caution, Attention and Proceed wording dates from Correction Memo No. 1/2015.",
      rule: "GR 3.07(1)(3)(4) and Note",
      ledger: ["C3-09", "C3-24", "C3-27", "C3-28", "C3-29", "C3-30", "C3-31"], src: SR, conf: "primary",
      unconfirmed: "Only the on arm is drawn: no row says which arm angle is Attention and which is Proceed.",
      draw: [{ kind: "semaphore", arm: "fish", pos: "on", colour: "Y", light: null, cap: "On: Caution" }]
    }),
    f({
      id: "fs-distant-cl-caution", name: "Colour-light Distant, single yellow (Caution)", scope: "GR",
      meaning: "Caution, the Distant's on aspect. The standalone Distant head has three lamps, yellow, green, yellow from the top, and no red lamp.",
      action: "Proceed and be prepared to stop at the next Stop signal.",
      where: "Alone on a post with a P marker below it. On Southern Railway it is fixed 2000 m in rear of the First Stop or Gate Stop signal.",
      rule: "GR 3.07(4), 3.17(1)",
      ledger: ["C3-27", "C3-32", "C3-36", "C3-47", "C3-92"], src: SR, conf: "primary",
      unconfirmed: DISTANT_CAUTION_LAMP,
      draw: [{ kind: "head", lamps: ["Y", "G", "Y"], lit: [2], marker: "P", cap: "Single yellow" }]
    }),
    f({
      id: "fs-distant-cl-attention", name: "Colour-light Distant, double yellow (Attention)", scope: "GR",
      meaning: "Attention, a Distant off aspect. The train is being received on the main line to stop at the Starter, or on a loop line to stop at the Starter or run through the loop.",
      action: "Proceed, prepared to pass the next signal at the speed set by special instructions.",
      where: "Alone on a post with a P marker. The 2015 aspects apply on Southern Railway only to single-Distant territory under Absolute Block; double-Distant territory and Distants before Gate Stop and IB signals are unchanged.",
      rule: "GR 3.07(4)",
      ledger: ["C3-28", "C3-30", "C3-32", "C3-37"], src: SR, conf: "primary",
      draw: [{ kind: "head", lamps: ["Y", "G", "Y"], lit: [0, 2], marker: "P", cap: "Double yellow" }]
    }),
    f({
      id: "fs-distant-cl-proceed", name: "Colour-light Distant, green (Proceed)", scope: "GR",
      meaning: "Proceed, a Distant off aspect. The block section ahead is clear and the train is to run through the station on the main line.",
      action: "Proceed.",
      where: "Alone on a post with a P marker below it.",
      rule: "GR 3.07(4)",
      ledger: ["C3-29", "C3-32", "C3-92"], src: SR, conf: "primary",
      draw: [{ kind: "head", lamps: ["Y", "G", "Y"], lit: [1], marker: "P", cap: "Green" }]
    }),
    f({
      id: "fs-distant-double", name: "Distant and Inner Distant", scope: "GR",
      meaning: "Where two Distants are provided, the outer one is the Distant and the inner one the Inner Distant. The outer Distant may then show only Attention or Proceed.",
      action: "Read each by its own aspect, as for a single Distant.",
      where: "In double-Distant territory. On Southern Railway the signal numbers carry the prefix D or ID.",
      rule: "GR 3.07(6), SR 3.07 footer note",
      ledger: ["C3-33", "C3-37", "C3-38", "C3-258", "C3-251", "C3-252", "C3-32", "C3-92"], src: SR, conf: "primary",
      note: "On Central Railway the Distant of a pair stands on a post painted in alternate luminous yellow and black bands (C3-258). Central and South Central Railway print the same sequence of aspects for each route (C3-251, C3-252).",
      unconfirmed: "The Inner Distant is drawn as the standalone Distant's head (C3-32); no row draws it apart from the Distant. Its P marker follows C3-92, which gives the P to a colour-light Distant on its own post.",
      draw: [
        { kind: "head", lamps: ["Y", "G", "Y"], lit: [0, 2], marker: "P", bands: true, cap: "Distant, on: Attention, on its banded post" },
        { kind: "head", lamps: ["Y", "G", "Y"], lit: [1], marker: "P", bands: true, cap: "Distant, off: Proceed" },
        { kind: "head", lamps: ["Y", "G", "Y"], lit: [2], marker: "P", cap: "Inner Distant: Caution" }
      ]
    }),
    f({
      id: "fs-distant-combined", name: "Combined Distant (with a Last Stop, IB or LC Stop signal)", scope: "GR",
      meaning: "Under special instructions a colour-light Distant may be combined with the rear station's Last Stop signal, an IB signal or an LC Stop signal. A combined Distant does show a red lamp, and it carries no P marker when combined with a Last Stop signal.",
      action: "Obey it as a Stop signal: it stays at Stop until Line Clear is obtained (Last Stop and IB cases) or the gates are closed and locked (LC case).",
      where: "At the rear station's Last Stop signal, at an IB signal, or at an LC gate. The rule was amended by C.Memo 02/2021 of 10.04.2021.",
      rule: "GR 3.07(7), 3.17 Note",
      ledger: ["C3-32", "C3-34", "C3-35", "C3-93", "C3-249", "C3-47"], src: SR, conf: "primary",
      unconfirmed: "Lamp layout inferred from its aspects: no rulebook copy read draws this head (C3-249). Drawn with the lamp order of the four-aspect head (C3-47).",
      draw: [
        { kind: "head", lamps: ["Y", "G", "Y", "R"], lit: [3], cap: "Red: no Line Clear, or gates not closed and locked" },
        { kind: "head", lamps: ["Y", "G", "Y", "R"], lit: [2], cap: "Caution" },
        { kind: "head", lamps: ["Y", "G", "Y", "R"], lit: [0, 2], cap: "Attention" },
        { kind: "head", lamps: ["Y", "G", "Y", "R"], lit: [1], cap: "Proceed" }
      ]
    }),
    f({
      id: "fs-gate-cum-distant", name: "Gate-cum-Distant", scope: "SR",
      meaning: "On Southern Railway: red means the gate is open to road traffic; yellow means gate closed, stop at the Home; double yellow means gate closed, stop at the main or loop Starter or run through the loop; green means gate closed, run through on the main line.",
      action: "Obey the aspect as read.",
      where: "A Distant combined with an LC gate signal, on Southern Railway.",
      rule: "SR 3.07(iii)(1)",
      ledger: ["C3-39", "C3-249", "C3-47"], src: SR, conf: "primary",
      unconfirmed: "Lamp layout inferred from its aspects: no rulebook copy read draws this head (C3-249). Drawn with the lamp order of the four-aspect head (C3-47).",
      draw: [
        { kind: "head", lamps: ["Y", "G", "Y", "R"], lit: [3], cap: "Red: gate open to road traffic" },
        { kind: "head", lamps: ["Y", "G", "Y", "R"], lit: [2], cap: "Yellow: gate closed, stop at the Home" },
        { kind: "head", lamps: ["Y", "G", "Y", "R"], lit: [0, 2], cap: "Double yellow: stop at a Starter, or run through the loop" },
        { kind: "head", lamps: ["Y", "G", "Y", "R"], lit: [1], cap: "Green: run through on the main line" }
      ]
    }),
    f({
      id: "fs-ib-cum-distant", name: "IB-cum-Distant", scope: "SR",
      meaning: "On Southern Railway: red means the block section ahead is not clear; yellow means stop at the Home of the station ahead; double yellow means stop at the main or loop Starter or run through the loop; green means the section is clear, run through on the main line.",
      action: "Obey the aspect as read.",
      where: "A Distant combined with an Intermediate Block signal, on Southern Railway.",
      rule: "SR 3.07(iii)(2)",
      ledger: ["C3-40", "C3-249", "C3-47", "C3-94"], src: SR, conf: "primary",
      unconfirmed: "Lamp layout inferred from its aspects: no rulebook copy read draws this head (C3-249). Drawn with the lamp order of the four-aspect head (C3-47). The IB marker is drawn because the signal is an IB signal (C3-94); no row shows it on this head.",
      draw: [
        { kind: "head", lamps: ["Y", "G", "Y", "R"], lit: [3], marker: "IB", cap: "Red: block section ahead not clear" },
        { kind: "head", lamps: ["Y", "G", "Y", "R"], lit: [2], marker: "IB", cap: "Yellow: stop at the Home ahead" },
        { kind: "head", lamps: ["Y", "G", "Y", "R"], lit: [0, 2], marker: "IB", cap: "Double yellow: stop at a Starter, or run through the loop" },
        { kind: "head", lamps: ["Y", "G", "Y", "R"], lit: [1], marker: "IB", cap: "Green: run through on the main line" }
      ]
    }),
    f({
      id: "fs-laststop-cum-distant-lc", name: "Last Stop-cum-Distant of an LC gate", scope: "SR",
      meaning: "On Southern Railway: red means no Line Clear; yellow means Line Clear but the gate is open to the road; green means Line Clear and the gate is closed.",
      action: "Obey the aspect as read.",
      where: "The rear station's Last Stop signal combined with the Distant for an LC gate, on Southern Railway.",
      rule: "SR 3.07(iii)(3)",
      ledger: ["C3-41", "C3-249", "C3-259"], src: SR, conf: "primary",
      unconfirmed: "Lamp layout inferred from its aspects: no rulebook copy read draws this head (C3-249). Drawn with the lamp order of the three-aspect head (C3-259).",
      draw: [
        { kind: "head", lamps: ["G", "Y", "R"], lit: [2], cap: "Red: no Line Clear" },
        { kind: "head", lamps: ["G", "Y", "R"], lit: [1], cap: "Yellow: Line Clear, gate open to road" },
        { kind: "head", lamps: ["G", "Y", "R"], lit: [0], cap: "Green: Line Clear, gate closed" }
      ]
    }),
    f({
      id: "fs-laststop-cum-distant-ib", name: "Last Stop-cum-Distant of an IB signal", scope: "SR",
      meaning: "On Southern Railway: red means the section is not clear for an adequate distance beyond the IB signal; yellow means it is clear that far, stop at the IB; green means run through the IB.",
      action: "Obey the aspect as read.",
      where: "The rear station's Last Stop signal combined with the Distant for an IB signal, on Southern Railway.",
      rule: "SR 3.07(iii)(4)",
      ledger: ["C3-42", "C3-249", "C3-259"], src: SR, conf: "primary",
      unconfirmed: "Lamp layout inferred from its aspects: no rulebook copy read draws this head (C3-249). Drawn with the lamp order of the three-aspect head (C3-259).",
      draw: [
        { kind: "head", lamps: ["G", "Y", "R"], lit: [2], cap: "Red: not clear beyond the IB signal" },
        { kind: "head", lamps: ["G", "Y", "R"], lit: [1], cap: "Yellow: clear that far, stop at the IB" },
        { kind: "head", lamps: ["G", "Y", "R"], lit: [0], cap: "Green: run through the IB" }
      ]
    }),
    f({
      id: "fs-stop-cl4-red", name: "Four-aspect Stop signal, red (Stop)", scope: "GR",
      meaning: "Stop. In the four-aspect head the lamps are, top to bottom, yellow, green, yellow, red; red lights the bottom lamp.",
      action: "Stop dead.",
      where: "Any four-aspect colour-light Stop signal. Colour-light signals in Automatic Block territory are three- or four-aspect.",
      rule: "GR 3.08(4)(c), 3.12(2)",
      ledger: ["C3-46", "C3-47", "C3-71"], src: SR, conf: "primary",
      draw: [{ kind: "head", lamps: ["Y", "G", "Y", "R"], lit: [3], cap: "Red" }]
    }),
    f({
      id: "fs-stop-cl4-caution", name: "Four-aspect Stop signal, single yellow (Caution)", scope: "GR",
      meaning: "Caution: lights the third lamp only. A three-aspect Stop signal shows the same Stop, Caution and Proceed.",
      action: "Proceed, be prepared to stop at the next Stop signal.",
      where: "Any four-aspect colour-light Stop signal.",
      rule: "GR 3.08(4)(c)",
      ledger: ["C3-45", "C3-46", "C3-47"], src: SR, conf: "primary",
      draw: [{ kind: "head", lamps: ["Y", "G", "Y", "R"], lit: [2], cap: "Single yellow" }]
    }),
    f({
      id: "fs-stop-cl4-attention", name: "Four-aspect Stop signal, double yellow (Attention)", scope: "GR",
      meaning: "Attention: lights the top and third lamps. It exists only on the four-aspect head.",
      action: "Proceed, prepared to pass the next signal at the speed set by special instructions.",
      where: "Any four-aspect colour-light Stop signal. On Southern Railway, a Home at double yellow means: for a main-line reception, stop at the main Starter or berthing place, not above 50 km/h over facing points; for a loop, stop at the loop Starter or run through, 15 km/h over facing points or more if special instructions allow.",
      rule: "GR 3.08(4)(c), SR 3.08(i)",
      ledger: ["C3-46", "C3-47", "C3-49", "C3-51", "C3-52"], src: SR, conf: "primary",
      draw: [{ kind: "head", lamps: ["Y", "G", "Y", "R"], lit: [0, 2], cap: "Double yellow" }]
    }),
    f({
      id: "fs-stop-cl4-proceed", name: "Four-aspect Stop signal, green (Proceed)", scope: "GR",
      meaning: "Proceed: lights the second lamp. At a Home on Southern Railway, green means the block section ahead is clear and the train runs through on the main line at the maximum permitted speed, 75 km/h with a point indicator.",
      action: "Proceed. No signal combination permits exceeding the Working Time Table maximum or an engineering restriction.",
      where: "Any four-aspect colour-light Stop signal.",
      rule: "GR 3.08(4)(c), SR 3.08(i)(ii)",
      ledger: ["C3-46", "C3-47", "C3-50", "C3-53", "C3-55"], src: SR, conf: "primary",
      draw: [{ kind: "head", lamps: ["Y", "G", "Y", "R"], lit: [1], cap: "Green" }]
    }),
    f({
      id: "fs-stop-cl3", name: "Three-aspect colour-light Stop signal", scope: "GR",
      meaning: "Three aspects: Stop, Caution (proceed, be prepared to stop at the next Stop signal) and Proceed. It shows the same aspects as the multiple-aspect semaphore's night lights.",
      action: "Red: stop dead. Yellow: proceed prepared to stop at the next Stop signal. Green: proceed.",
      where: "Colour-light Stop signals in three-aspect territory, including Automatic Block sections.",
      rule: "GR 3.08(3)(4)(b) and Note, 3.12(2)",
      ledger: ["C3-45", "C3-46", "C3-48", "C3-71", "C3-259"], src: SR, conf: "primary",
      draw: [
        { kind: "head", lamps: ["G", "Y", "R"], lit: [2], cap: "Red" },
        { kind: "head", lamps: ["G", "Y", "R"], lit: [1], cap: "Yellow" },
        { kind: "head", lamps: ["G", "Y", "R"], lit: [0], cap: "Green" }
      ]
    }),
    f({
      id: "fs-stop-cl2", name: "Two-aspect colour-light Stop signal", scope: "GR",
      meaning: "Two aspects: Stop (stop dead) and Proceed.",
      action: "Stop dead, or proceed.",
      where: "Two-aspect colour-light territory.",
      rule: "GR 3.08(2)(4)(a)",
      ledger: ["C3-44", "C3-48", "C3-259"], src: SR, conf: "primary",
      draw: [
        { kind: "head", lamps: ["G", "R"], lit: [1], cap: "Stop" },
        { kind: "head", lamps: ["G", "R"], lit: [0], cap: "Proceed" }
      ]
    }),
    f({
      id: "fs-outer", name: "Outer signal", scope: "GR",
      meaning: "The station's First Stop signal where one is provided, an adequate distance outside the point up to which the line may be obstructed after Line Clear is given to the station in rear.",
      action: "Obey the aspect shown. It is not taken off until the train has stopped, unless the line is clear up to the Starter (double line) or an adequate distance beyond the first facing points (single line).",
      where: "Outside the Home. It is never taken off for shunting.",
      rule: "GR 3.09(1)(2), 3.41(1), 3.46",
      ledger: ["C3-56", "C3-57", "C3-146", "C3-147", "C3-153", "C3-121", "C3-259"], src: SR, conf: "primary",
      note: "On Southern Railway the Outer goes off only after the Home, and a Loco Pilot who sees it off with the Home on treats both as defective and stops at the Outer.",
      draw: [
        { kind: "head", lamps: ["G", "R"], lit: [1], cap: "At on, two-aspect" },
        { kind: "strip", fig: "place-outer", cap: "Where it stands" }
      ]
    }),
    f({
      id: "fs-home", name: "Home signal", scope: "GR",
      meaning: "The First Stop signal where there is no Outer, and the second where there is one. It stands outside all connections on its line.",
      action: "Obey the aspect shown. A train must first be stopped outside it unless the line is clear for an adequate distance beyond the Starter (double line) or beyond the trailing points or stopping place (single line).",
      where: "Outside all connections on its line. That adequate distance is at least 180 m with two-aspect signals and 120 m with multiple-aspect ones, unless approved special instructions say otherwise.",
      rule: "GR 3.09(3), 3.40",
      ledger: ["C3-58", "C3-142", "C3-143", "C3-144", "C3-199", "C3-225", "C8-36", "C3-47"], src: SR, conf: "primary",
      note: "Passed at on or defective only on one of four authorities, and never above 15 km/h (C3-199, C3-225).",
      draw: [
        { kind: "head", lamps: ["Y", "G", "Y", "R"], lit: [3], cap: "At on" },
        { kind: "strip", fig: "place-home", cap: "Where it stands" }
      ]
    }),
    f({
      id: "fs-routing", name: "Routing signal", scope: "GR",
      meaning: "Shows which of two or more diverging routes is set, where the Home is badly placed to do so.",
      action: "Obey the aspect shown; a Routing signal at on or defective is passed only on the authorities that apply to the Home.",
      where: "Beyond the Home on an approach with diverging routes.",
      rule: "GR 3.09(4), 3.80",
      ledger: ["C3-59", "C3-225", "C3-47"], src: SR, conf: "primary",
      unconfirmed: "Its place between the Home and the diverging points is inferred from its purpose (C3-59); no row gives it.",
      draw: [
        { kind: "head", lamps: ["Y", "G", "Y", "R"], lit: [3], cap: "At on" },
        { kind: "strip", fig: "place-routing", cap: "Where it stands" }
      ]
    }),
    f({
      id: "fs-starter", name: "Starter", scope: "GR",
      meaning: "A departure Stop signal. With one starting signal it is the Last Stop signal; where an Advanced Starter exists, the Starter protects the first facing points or fouling mark of connections to another running line.",
      action: "Do not pass it at on or defective until the train has stopped at that station and been authorised.",
      where: "Beyond the platform. On Southern Railway departure signals go off from the outermost inward.",
      rule: "GR 3.10(1)(2)(5), 3.81(1)",
      ledger: ["C3-60", "C3-61", "C3-63", "C3-64", "C3-227", "C3-47"], src: SR, conf: "primary",
      draw: [
        { kind: "head", lamps: ["Y", "G", "Y", "R"], lit: [3], cap: "At on" },
        { kind: "strip", fig: "place-starter", cap: "Where it stands" }
      ]
    }),
    f({
      id: "fs-intermediate-starter", name: "Intermediate Starter", scope: "CR",
      meaning: "A departure Stop signal that some stations have before the Advanced Starter. The General Rules know only the Starter and the Advanced Starter, and allow more than one starting signal, the outermost being the Advanced Starter; the Intermediate Starter is named only in zonal rules.",
      action: "Treat it as a departure Stop signal. On Central Railway it is grouped with the Starter and Advanced Starter, so one written authority may cover passing all of a defective group; on Western Railway a defective one is passed at on at no more than 15 km/h on that authority.",
      where: "On Central Railway, taken off for a run-through train after the Advanced Starter and before the Home. On Western and South Central Railway in fog, without track circuiting, no train is advanced beyond it up to the Advanced Starter.",
      rule: "GR 3.10(1)(3); CR SR 3.36-4(c), 3.68-3(b); WR SR 3.61(19); SCR SR 3.61.8",
      ledger: ["C3-236", "C3-237", "C3-238", "C3-239", "C3-240", "C3-47"], src: CR, conf: "primary",
      unconfirmed: "No rulebook read defines it or says where it stands (G-26); that it lies between the Starter and the Advanced Starter is read from the zonal rules that name it.",
      draw: [
        { kind: "head", lamps: ["Y", "G", "Y", "R"], lit: [3], cap: "At on" },
        { kind: "strip", fig: "place-intermediate-starter", cap: "Where it stands" }
      ]
    }),
    f({
      id: "fs-advanced-starter", name: "Advanced Starter", scope: "GR",
      meaning: "Where there is more than one starting signal, the outermost is the Advanced Starter, and it is the Last Stop signal.",
      action: "Do not pass it at on or defective until the train has stopped at the station and been authorised; a defective one is passed on a written authority alone, unless it protects points.",
      where: "Outermost of the departure signals. The Last Stop signal is not taken off without Line Clear from the block station in advance.",
      rule: "GR 3.10(2)(3)(4), 3.42, 3.70(2)",
      ledger: ["C3-61", "C3-62", "C3-148", "C3-202", "C8-36", "C3-47"], src: SR, conf: "primary",
      draw: [
        { kind: "head", lamps: ["Y", "G", "Y", "R"], lit: [3], cap: "At on" },
        { kind: "strip", fig: "place-advanced-starter", cap: "Where it stands" }
      ]
    }),
    f({
      id: "fs-last-stop", name: "Last Stop signal", scope: "GR",
      meaning: "The limit no train may pass without the authority to proceed for the system of working: the Starter where there is one starting signal, the Advanced Starter where there are several.",
      action: "Do not pass it without the authority to proceed that the system of working requires.",
      where: "Outside all connections unless special instructions allow otherwise.",
      rule: "GR 3.10(2)(3)(4), 3.42",
      ledger: ["C3-61", "C3-62", "C3-148"], src: SR, conf: "primary",
      draw: [
        { kind: "strip", fig: "place-last-stop", cap: "Which signal it is" }
      ]
    }),
    f({
      id: "fs-ib", name: "Intermediate Block Stop signal", scope: "GR",
      meaning: "The Home signal at an Intermediate Block Post. It carries an IB marker.",
      action: "At on: stop and call the block station in rear on the signal-post telephone. With no working telephone, wait 5 minutes, then pass at on, prepared to stop short of any obstruction, at no more than 15 km/h with a good view ahead and otherwise no more than 8 km/h.",
      where: "At an Intermediate Block Post. On Southern Railway the driver stays cautious up to the next station's First Stop signal even if it shows off.",
      rule: "GR 3.11, 3.17(1), 3.75",
      ledger: ["C3-66", "C3-94", "C3-212", "C3-213", "C3-215", "C3-148", "C3-47"], src: SR, conf: "primary",
      draw: [
        { kind: "head", lamps: ["Y", "G", "Y", "R"], lit: [3], marker: "IB", cap: "At on, with its IB marker" },
        { kind: "strip", fig: "place-ib", cap: "Where it stands" }
      ]
    }),
    f({
      id: "fs-gate-stop", name: "Gate Stop signal", scope: "GR",
      meaning: "Protects a level crossing gate that closes across the line, showing Stop both ways while the gates are open to road traffic. It carries a G marker unless special instructions prohibit it.",
      action: "At on: sound the prescribed whistle and stop in rear. With a G marker, wait 1 minute by day or 2 by night, then draw up cautiously to the crossing and pass on the gateman's hand signal, or stop short and be hand-signalled across. Without a G marker, proceed only under special instructions.",
      where: "At an adequate distance from the crossing. It goes off only with the crossing clear and the gates closed and locked against road traffic. On Southern Railway the whistle is one long continuous blast and the stop is 30 m short of the crossing if no gateman is signalling.",
      rule: "GR 3.34, 3.44, 3.73",
      ledger: ["C3-130", "C3-131", "C3-151", "C3-205", "C3-206", "C3-207", "C3-97", "C3-259"], src: SR, conf: "primary",
      draw: [
        { kind: "head", lamps: ["G", "R"], lit: [1], marker: "G", cap: "At on, with its G marker" },
        { kind: "strip", fig: "place-gate-stop", cap: "Where it stands" }
      ]
    }),
    f({
      id: "fs-automatic", name: "Automatic Stop signal", scope: "GR",
      meaning: "A colour-light Stop signal in Automatic Block territory, controlled by trains passing into, through and out of the section, not by an operator. It normally shows Proceed and goes to on as soon as the train has passed it. It carries an A marker.",
      action: "At on: stop in rear, wait 1 minute by day or 2 by night; if still on, sound the code whistle, exchange signals with the Guard, then proceed with great caution as far as the line is clear towards the next Stop signal. Never above 10 km/h where anything hides the line ahead.",
      where: "Between block stations in an automatic section. On Southern Railway the speed after passing it at on is at most 15 km/h even in good visibility.",
      rule: "GR 3.12(1)(a), 3.37(2), 9.01(1)(c), 9.02",
      ledger: ["C3-68", "C3-90", "C3-138", "C9-03", "C9-09", "C9-11", "C9-13", "C9-02", "C3-47"], src: SR, conf: "primary",
      draw: [
        { kind: "head", lamps: ["Y", "G", "Y", "R"], lit: [1], marker: "A", cap: "Normally at Proceed, with its A marker" },
        { kind: "strip", fig: "place-automatic", cap: "Where it stands" }
      ]
    }),
    f({
      id: "fs-semi-automatic", name: "Semi-Automatic Stop signal", scope: "GR",
      meaning: "Works as an Automatic signal while its A marker is lit. With the A extinguished it is a Manual Stop signal that goes on automatically when the section ahead is occupied and goes off only when operated with the sections ahead clear.",
      action: "Lit A: treat as Automatic and follow GR 9.02 or 9.07 at on. A extinguished and defective: only the rules of Chapter III part H apply.",
      where: "Automatic Block territory. On Southern Railway a king lever or knob switches it: reversed locks the points and runs the signal as automatic with the A lit; normal returns it to manual with the A out.",
      rule: "GR 3.12(1)(b), 9.14",
      ledger: ["C3-69", "C3-91", "C9-31", "C9-32", "C9-07", "C3-47"], src: SR, conf: "primary",
      draw: [
        { kind: "head", lamps: ["Y", "G", "Y", "R"], lit: [3], marker: { text: "A", lit: true }, cap: "A lit: working as automatic" },
        { kind: "strip", fig: "place-semi-automatic", cap: "Where it stands" }
      ]
    }),
    f({
      id: "fs-mod-semi-automatic", name: "Modified Semi-Automatic Stop signal", scope: "GR",
      meaning: "A mid-section Automatic signal converted under special instructions (C.Memo 2/2011), controlled by the Station Master ahead and interlocked with that station's signals. With A extinguished it clears automatically or manually as required.",
      action: "At on with A extinguished: stop and contact the Station Master ahead. If he cannot be reached, wait 5 minutes, then pass at no more than 10 km/h to the next signal, prepared to stop short of any obstruction, and report it.",
      where: "One per direction between two stations. In fog or bad visibility it may be worked with A extinguished, which also extinguishes the A of the rear station's Advanced Starter and the next station's Home.",
      rule: "GR 3.12(1)(b), 9.01(3)(4)",
      ledger: ["C3-70", "C9-06", "C9-07", "C9-08", "C3-47"], src: SR, conf: "primary",
      draw: [
        { kind: "head", lamps: ["Y", "G", "Y", "R"], lit: [3], marker: { text: "A", lit: true }, cap: "A lit: working as automatic" },
        { kind: "strip", fig: "place-mod-semi-automatic", cap: "Where it stands" }
      ]
    }),
    f({
      id: "fs-calling-on", name: "Calling-on signal", scope: "GR",
      meaning: "A subsidiary signal with no independent on aspect: a short square-ended arm, white with a red bar toward trains, or a miniature colour light with a C marker. Taken off, it calls the Loco Pilot to draw ahead with caution after stopping, though the Stop signal above stays on.",
      action: "Stop at the Stop signal above it first. If the Calling-on is off, draw ahead with caution; if it is on, stay at the Stop signal. It shows no light when on.",
      where: "Below a Stop signal governing approach; under special instructions below any other Stop signal except the Last Stop signal. It goes off only after the train has stopped at the Stop signal above.",
      rule: "GR 3.13, 3.45, 3.79",
      ledger: ["C3-10", "C3-72", "C3-73", "C3-74", "C3-75", "C3-76", "C3-77", "C3-95", "C3-152", "C3-223"], src: SR, conf: "primary",
      unconfirmed: "The open-line text does not name the lamp colour and its drawing is pale, so the lamp is drawn white. Only the freight-corridor rulebook says miniature yellow (C3-77, DFC only). The off position of the arm is not drawn: no row gives its angle.",
      draw: [
        { kind: "semaphore", arm: "calling-on", pos: "on", cap: "Arm, on: no light" },
        { kind: "head", lamps: ["W"], lit: [0], marker: "C", label: "Miniature colour light with a C marker", cap: "Miniature light" }
      ]
    }),
    f({
      id: "fs-shunt-disc", name: "Shunt signal", scope: "GR",
      meaning: "A subsidiary signal: a white disc with a red bar, or a position-light signal; under special instructions, a miniature semaphore arm. Every type has two aspects, Stop (stop dead) and Proceed slow (proceed with caution for shunting).",
      action: "Off: draw ahead with caution for shunting, even with the Stop signal above at on. It is not taken off for the Outer, Home or Last Stop signal.",
      where: "On its own post or below any Stop signal except the First Stop signal. Several on one post: the top applies to the extreme left-hand line. Below a Stop signal it shows no light when on.",
      rule: "GR 3.14, 3.46",
      ledger: ["C3-78", "C3-79", "C3-80", "C3-81", "C3-83", "C3-153", "C3-231", "C3-232"], src: SR, conf: "primary",
      draw: [
        { kind: "subsidiary", type: "disc", pos: "on", cap: "On: Stop, red light" },
        { kind: "subsidiary", type: "disc", pos: "off", territory: "two", cap: "Off, two-aspect: green light" },
        { kind: "subsidiary", type: "disc", pos: "off", territory: "multi", cap: "Off, multiple-aspect: yellow light" }
      ]
    }),
    f({
      id: "fs-shunt-poslight", name: "Position-light Shunt signal", scope: "GR",
      meaning: "Two white lights: horizontal for on, inclined for off. In the G&SR drawing the lit pair runs from upper left to lower right.",
      action: "Off (inclined): proceed slow for shunting. On (horizontal): stop dead.",
      where: "On its own post or below a Stop signal, as for any Shunt signal.",
      rule: "GR 3.14(8)(9)(10)",
      ledger: ["C3-83", "C3-84"], src: SR, conf: "primary",
      draw: [
        { kind: "subsidiary", type: "poslight", pos: "on", cap: "On: Stop" },
        { kind: "subsidiary", type: "poslight", pos: "off", cap: "Off: Proceed slow" }
      ]
    }),
    f({
      id: "fs-coacting", name: "Co-acting signal", scope: "GR",
      meaning: "Duplicates a main signal lower on the post, where the post height or an overbridge would hide the main arm or light. One of the two is always visible.",
      action: "Read it as the main signal it duplicates.",
      where: "Lower on the post of the signal it duplicates. A co-acting signal is an exception to the one-signal-per-post rule.",
      rule: "GR 3.15, 3.22",
      ledger: ["C3-85", "C3-111", "C3-47"], src: SR, conf: "primary",
      unconfirmed: "No row draws a co-acting signal. Drawn as two identical colour-light heads on one post, the arrangement C3-85 describes, at on.",
      draw: [
        { kind: "head", stack: [{ lamps: ["Y", "G", "Y", "R"], lit: [3] }, { lamps: ["Y", "G", "Y", "R"], lit: [3] }], cap: "Main signal above, co-acting below, showing the same" }
      ]
    }),
    f({
      id: "fs-repeating", name: "Repeating signal", scope: "GR",
      meaning: "Placed in rear of a fixed signal to repeat its aspect, as a banner, a square-ended arm or a colour light. Its aspects are only signal on and signal off. The R marker is black on white in semaphore territory and a white illuminated R on black in colour-light territory.",
      action: "Read it as the state of the signal ahead; it has no Stop aspect of its own.",
      where: "Far enough back, for an unwarned signal, for the train to stop at the Stop signal.",
      rule: "GR 3.16, 3.17(1)",
      ledger: ["C3-86", "C3-87", "C3-88", "C3-96", "C3-243", "C3-244"], src: SR, conf: "primary",
      draw: [
        { kind: "semaphore", arm: "stop", colour: "Y", pos: "on", marker: "R", cap: "Arm, on: the signal ahead is on" },
        { kind: "semaphore", arm: "stop", colour: "Y", pos: "off", marker: "R", cap: "Arm, off" },
        { kind: "head", lamps: ["G", "Y"], lit: [1], marker: { text: "R", lit: true }, cap: "Colour light, on: yellow" },
        { kind: "head", lamps: ["G", "Y"], lit: [0], marker: { text: "R", lit: true }, cap: "Colour light, off: green" }
      ]
    }),
    f({
      id: "fs-repeating-cr3", name: "Three-aspect colour-light Repeating signal (Central Railway)", scope: "CR",
      meaning: "Central Railway's colour-light Repeating signal with three lamps, yellow, green, yellow, and the lit R marker. One yellow: the signal it repeats is on. Two yellows: that signal shows one yellow, one yellow with a route indicator, or double yellow. Green: it shows green.",
      action: "Read it as the aspect of the signal ahead, as for any Repeating signal; it has no Stop aspect of its own.",
      where: "In rear of the signal it repeats, on Central Railway sections whose aspect circuits have been changed; a caution order announces each section for 30 days.",
      rule: "SR 3.16-1",
      ledger: ["C3-86", "C3-245"], src: CR, conf: "primary",
      draw: [
        { kind: "head", lamps: ["Y", "G", "Y"], lit: [2], marker: { text: "R", lit: true }, cap: "Y: the signal ahead is on" },
        { kind: "head", lamps: ["Y", "G", "Y"], lit: [0, 2], marker: { text: "R", lit: true }, cap: "YY: it shows a yellow or double yellow" },
        { kind: "head", lamps: ["Y", "G", "Y"], lit: [1], marker: { text: "R", lit: true }, cap: "G: it shows green" }
      ]
    }),
    f({
      id: "fs-banner-repeater", name: "Banner repeating signal", scope: "SR",
      meaning: "On Southern Railway: a black-fringed yellow banner on an illuminated background. Horizontal means the signal ahead is on; 45° to 60° means it is off. It has no stop aspect and is numbered as its signal with the suffix R.",
      action: "Read it as the state of the signal ahead.",
      where: "In rear of the signal it repeats, on Southern Railway.",
      rule: "SR 3.16(i)",
      ledger: ["C3-89", "C3-233"], src: SR, conf: "primary",
      draw: [
        { kind: "subsidiary", type: "banner", pos: "on", cap: "Signal ahead on" },
        { kind: "subsidiary", type: "banner", pos: "off", cap: "Signal ahead off, drawn at 45°" }
      ]
    }),
    f({
      id: "fs-route-directional", name: "Directional route indicator", scope: "SR",
      meaning: "A row of white lights to the left or right, showing the diverging route set. It shows nothing for the straight route, and a route shown with the signal not off counts as a failed signal.",
      action: "Read the row's side as the route. Treat a route shown with the signal not off as a failed signal.",
      where: "With a junction signal; it shows a route only while the signal is off.",
      rule: "SR 3.19(i)(ii)",
      ledger: ["C3-105", "C3-106", "C3-247"], src: SR, conf: "primary",
      note: "On Central Railway the junction-type indicator has five white lights in each arm, and a yellow with at least 3 of them lit counts as the signal correctly taken off (C3-247).",
      unconfirmed: "The ledger says a row of white lights, not how many or at what angle. Drawn as five lamps at 45°.",
      draw: [
        { kind: "indicator", type: "directional", dir: "left", cap: "Left" },
        { kind: "indicator", type: "directional", dir: "right", cap: "Right" },
        { kind: "indicator", type: "directional", dir: "right", lit: false, cap: "Straight, or signal not off: nothing shown" }
      ]
    }),
    f({
      id: "fs-route-stencil", name: "Stencil route indicator", scope: "SR",
      meaning: "A non-directional indicator: a lit stencilled letter or number naming the route. No route, or a wrong route, with the signal off counts as a failed signal.",
      action: "Read the character as the route. Treat no route or a wrong route with the signal off as a failed signal.",
      where: "With a junction signal, on Southern Railway; it shows a route only while the signal is off.",
      rule: "SR 3.19(i)(iii)",
      ledger: ["C3-105", "C3-107"], src: SR, conf: "primary",
      unconfirmed: "The figure 2 is an example; no row gives a sample.",
      draw: [{ kind: "indicator", type: "stencil", text: "2", cap: "Example: route 2" }]
    }),
    f({
      id: "fs-route-multilamp", name: "Multi-lamp route indicator", scope: "SR",
      meaning: "A non-directional indicator: miniature lamps forming a letter or number. A projector type exists too. No route, or a wrong route, with the signal off counts as a failed signal.",
      action: "Read the character as the route. Treat no route or a wrong route with the signal off as a failed signal.",
      where: "With a junction signal, on Southern Railway; it shows a route only while the signal is off.",
      rule: "SR 3.19(i)(iii)",
      ledger: ["C3-105", "C3-107"], src: SR, conf: "primary",
      unconfirmed: "The figure 12 is an example; no row gives a sample.",
      draw: [{ kind: "indicator", type: "multi-lamp", text: "12", cap: "Example: route 12" }]
    }),
    f({
      id: "fs-route-matrix", name: "LED-matrix route indicator with directional row", scope: "SR",
      meaning: "Combined LED-matrix and multi-lamp indicators show the road number plus the directional row for a turnout, and nothing for the main line or straight route.",
      action: "Read the number as the road and the row's side as the direction of the turnout.",
      where: "Multiple-aspect colour-light territory with more than 3 lines on one or both sides of the main, on Southern Railway.",
      rule: "SR 3.19(iv)(v)",
      ledger: ["C3-105", "C3-108"], src: SR, conf: "primary",
      unconfirmed: "The number 3 is an example; no row gives a sample. The row's lamp count and angle are as for the directional indicator.",
      draw: [{ kind: "indicator", type: "matrix", text: "3", dir: "right", cap: "Example: road 3, turnout to the right" }]
    }),
    f({
      id: "fs-junction", name: "Junction signals: bracket, gantry or route indicator", scope: "GR",
      meaning: "Where lines diverge, signals stand on a bracket post, or an approved route indicator replaces separate signals. On a bracket, bridge or gantry each signal sits as nearly as possible over its line, the main-line signal highest, with left-to-right order matching the lines. Where lines converge, signals go on separate posts.",
      action: "Read the signal over your line. Two Homes on one post: the top one is the main line; several Shunt signals: the top one is the extreme left line.",
      where: "At junctions. Up to 75 km/h with manually operated multiple-aspect signals, a single-arm Home with point indicators on the facing points may serve.",
      rule: "GR 3.19, 3.20, 3.21, 3.22",
      ledger: ["C3-80", "C3-103", "C3-104", "C3-109", "C3-110", "C3-111", "C3-47"], src: SR, conf: "primary",
      unconfirmed: "Doll heights are drawn to show only which is highest; the rule gives no measure (C3-110). Heads drawn at on as four-aspect heads.",
      draw: [
        { kind: "bracket", heads: [{ lamps: ["Y", "G", "Y", "R"], lit: [3] }, { lamps: ["Y", "G", "Y", "R"], lit: [3], main: true }, { lamps: ["Y", "G", "Y", "R"], lit: [3] }], cap: "Bracket post: main line in the middle, its signal highest" }
      ]
    }),
    f({
      id: "fs-out-of-use", name: "Signal out of use", scope: "GR",
      meaning: "Two crossed bars, each at least 1 m long and 10 cm wide. A semaphore or disc signal out of use is fixed at on, and no out-of-use signal is lit.",
      action: "Disregard it as a signal.",
      where: "On the signal that is out of use.",
      rule: "GR 3.18",
      ledger: ["C3-102", "C3-235"], src: SR, conf: "primary",
      unconfirmed: "The bars' colour is not given: the rule's figure draws them in outline, so they take the page's panel colour.",
      draw: [{ kind: "semaphore", arm: "stop", pos: "on", light: null, cross: true, cap: "A semaphore out of use: fixed at on, unlit" }]
    }),
    f({
      id: "fs-back-light", name: "Back-light", scope: "GR",
      meaning: "A small white light on a semaphore or disc signal whose light cannot be seen from where it is worked: lit when the signal is on, none otherwise.",
      action: "For the signaller: on Southern Railway no Line Clear may be given unless the back-light is clearly visible or defective-signal action has begun.",
      where: "On the back of the signal, facing the place it is worked from.",
      rule: "GR 3.24",
      ledger: ["C3-113", "C3-114", "C3-248"], src: SR, conf: "primary",
      unconfirmed: "No row describes the back-light's housing or where on the signal it sits; drawn as a one-lamp housing.",
      draw: [
        { kind: "head", lamps: ["W"], lit: [0], hood: false, label: "Back-light showing a small white light", cap: "Signal on: a small white light" },
        { kind: "head", lamps: ["W"], lit: [], hood: false, label: "Back-light dark", cap: "Any other position: no light" }
      ]
    }),
    f({
      id: "fs-point-indicator", name: "Point indicator", scope: "SR",
      meaning: "On Southern Railway: a white target by day and white light by night, both ways, for the straight; the disc's knife edge by day and a green light by night for the turnout.",
      action: "Read it as the setting of the points.",
      where: "At the points, on Southern Railway.",
      rule: "SR 3.49(iii)(b)(1)",
      ledger: ["C3-158"], src: SR, conf: "primary",
      draw: [
        { kind: "board", shape: "disc", fill: "white", post: true, cap: "Straight, by day: white target" },
        { kind: "board", shape: "edge", fill: "white", post: true, cap: "Turnout, by day: knife edge" }
      ]
    }),
    f({
      id: "fs-trap-indicator", name: "Trap indicator", scope: "SR",
      meaning: "On Southern Railway: a red target by day and red light by night, both ways, when the trap is set against the line; the disc's knife edge by day and a green light by night when set for the movement.",
      action: "Red: the trap is set against the line. Knife edge or green: set for the movement.",
      where: "At a trap, on Southern Railway.",
      rule: "SR 3.49(iii)(a)",
      ledger: ["C3-157"], src: SR, conf: "primary",
      draw: [
        { kind: "board", shape: "disc", fill: "red", post: true, cap: "Set against the line, by day: red target" },
        { kind: "board", shape: "edge", fill: "red", post: true, cap: "Set for the movement, by day: knife edge" }
      ]
    }),
    f({
      id: "fs-shunt-permitted", name: "Shunting Permitted Indicator", scope: "SR",
      meaning: "Not a Stop signal. The disc type shows a black disc with a yellow cross by day and a yellow cross light at night; the light type shows a yellow cross light day and night. When shunting is not permitted it shows the knife edge or no light.",
      action: "A yellow cross means shunting is permitted. It does not authorise passing a Stop signal.",
      where: "Southern Railway.",
      rule: "SR 3.49(iv)",
      ledger: ["C3-159"], src: SR, conf: "primary",
      unconfirmed: "The ledger says a yellow cross, not which way it stands; drawn as an X.",
      draw: [
        { kind: "board", shape: "disc", fill: "black", cross: "yellow", post: true, cap: "Disc type, by day: shunting permitted" },
        { kind: "board", shape: "edge", fill: "black", post: true, cap: "Not permitted: knife edge" }
      ]
    })
  ];

  /* ======================================================================
     2. MARKERS
     ====================================================================== */
  var m = mk("Markers");
  var MARKERS = [
    m({
      id: "mk-automatic", name: "A marker, black on white (Automatic Stop signal)", scope: "GR",
      meaning: "The letter A in black on a white circular disc marks an Automatic Stop signal.",
      action: "Treat the signal as Automatic: at on, follow the Automatic Block rules (stop, wait 1 minute by day or 2 by night, then proceed with great caution).",
      where: "Fixed to the signal, below its head.",
      rule: "GR 3.17(1), 3.12(1)(a)",
      ledger: ["C3-68", "C3-90", "C9-09"], src: SR, conf: "primary",
      draw: [{ kind: "marker", text: "A", cap: "A" }]
    }),
    m({
      id: "mk-semi-automatic", name: "A marker, white lit on black (Semi-Automatic Stop signal)", scope: "GR",
      meaning: "A white illuminated A on black, lit when the signal works as automatic and extinguished when it works as manual.",
      action: "A lit: follow the Automatic rules at on. A extinguished: it is a Manual Stop signal.",
      where: "Fixed to a Semi-Automatic signal. The same lit A, with the yellow G disc, marks a Gate Stop signal in Automatic territory.",
      rule: "GR 3.17(1), 3.12(1)(b), 9.14",
      ledger: ["C3-69", "C3-91", "C9-31"], src: SR, conf: "primary",
      draw: [{ kind: "marker", text: "A", lit: true, cap: "A, lit" }]
    }),
    m({
      id: "mk-p", name: "P marker (colour-light Distant or Warner on its own post)", scope: "GR",
      meaning: "The letter P in black on a white circular disc marks a colour-light Distant or Warner on a post by itself. It is not used where a colour-light Distant is combined with a Last Stop signal.",
      action: "If the signal is dark or imperfect, stop, confirm the P marker, then proceed prepared to stop at the next Stop signal. The P marker is what makes a dark signal passable without written authority.",
      where: "Fixed below a standalone colour-light Distant or Warner.",
      rule: "GR 3.17(1) and Note, 3.74(2)",
      ledger: ["C3-92", "C3-93", "C3-210"], src: SR, conf: "primary",
      draw: [{ kind: "marker", text: "P", cap: "P" }]
    }),
    m({
      id: "mk-ib", name: "IB marker (Intermediate Block Stop signal)", scope: "GR",
      meaning: "The letters IB in black on a white circular disc mark an Intermediate Block Stop signal.",
      action: "At on: stop and call the block station in rear on the signal-post telephone.",
      where: "Fixed to the IB signal, at an Intermediate Block Post.",
      rule: "GR 3.17(1), 3.75",
      ledger: ["C3-66", "C3-94", "C3-212"], src: SR, conf: "primary",
      draw: [{ kind: "marker", text: "IB", cap: "IB" }]
    }),
    m({
      id: "mk-c", name: "C marker (Calling-on signal)", scope: "GR",
      meaning: "The letter C in black on a white circular disc marks a Calling-on signal.",
      action: "With the Stop signal above at on and the Calling-on off, draw ahead with caution after stopping.",
      where: "Fixed to a miniature colour-light Calling-on signal.",
      rule: "GR 3.17(1), 3.13",
      ledger: ["C3-72", "C3-74", "C3-95"], src: SR, conf: "primary",
      draw: [{ kind: "marker", text: "C", cap: "C" }]
    }),
    m({
      id: "mk-r", name: "R marker (Repeating signal)", scope: "GR",
      meaning: "The letter R marks a Repeating signal: black on white in semaphore territory, a white illuminated R on black in colour-light territory.",
      action: "Read the signal as the repeat of the one ahead: only signal on or signal off.",
      where: "Fixed to the Repeating signal.",
      rule: "GR 3.17(1), 3.16",
      ledger: ["C3-86", "C3-87", "C3-96"], src: SR, conf: "primary",
      draw: [
        { kind: "marker", text: "R", cap: "Semaphore territory" },
        { kind: "marker", text: "R", lit: true, cap: "Colour-light territory" }
      ]
    }),
    m({
      id: "mk-g", name: "G marker (Gate Stop signal)", scope: "GR",
      meaning: "The letter G in black on a yellow circular disc marks a Gate Stop signal, unless special instructions prohibit it. On Southern Railway it is left off Gate Stop signals for rail-cum-road bridges, where a bridge lies between signal and gate, and on Gate Stop signals protecting points.",
      action: "At on with a G marker: wait 1 minute by day or 2 by night, draw up cautiously to the crossing and pass on the gateman's hand signal. Without one, proceed only under special instructions.",
      where: "Fixed to the Gate Stop signal of a level crossing gate.",
      rule: "GR 3.17(1), 3.34(2), 3.73",
      ledger: ["C3-97", "C3-131", "C3-132", "C3-205", "C3-206"], src: SR, conf: "primary",
      draw: [{ kind: "marker", text: "G", cap: "G" }]
    }),
    m({
      id: "mk-g-a", name: "G marker with lit A (Gate Stop signal in Automatic territory)", scope: "GR",
      meaning: "The yellow G disc plus a white illuminated A on black, lit only when the gates are closed and locked against road traffic.",
      action: "At on with the A lit: follow GR 9.02 or 9.07. With the A out: whistle, stop, wait 1 or 2 minutes, draw up to the crossing and cross on the gateman's hand signal.",
      where: "Fixed to a gate-controlled Gate Stop signal in Automatic Block territory.",
      rule: "GR 3.17(1), 9.15",
      ledger: ["C3-98", "C9-33"], src: SR, conf: "primary",
      draw: [{ kind: "marker", text: "G", also: { text: "A", lit: true }, cap: "G over lit A" }]
    }),
    m({
      id: "mk-a-ag", name: "A and AG markers (Semi-Automatic Gate Stop signal)", scope: "CR",
      meaning: "A Gate Stop signal that is also a Semi-Automatic Stop signal and protects points carries a white illuminated A and a white illuminated AG, each on black. A lit: gates closed and locked, points set and locked. AG lit: gates open or failed, points set and locked. Neither lit: points not set and locked.",
      action: "Read the lit marker before passing the signal at on: it tells you whether the gates or the points are what is not secured.",
      where: "On Central Railway (SR 3.17-1) and Western Railway (SR 3.17), on a Semi-Automatic Gate Stop signal that protects points.",
      rule: "SR 3.17-1 (CR), SR 3.17 (WR)",
      ledger: ["C3-246", "C3-91"], src: CR, conf: "primary",
      draw: [
        { kind: "marker", text: "A", lit: true, cap: "A lit: gates and points secured" },
        { kind: "marker", text: "AG", lit: true, cap: "AG lit: points secured, gates not" }
      ]
    }),
    m({
      id: "mk-arm-ring", name: "Black ring on a semaphore arm", scope: "GR",
      meaning: "One black ring on a semaphore arm marks an approach Stop signal for goods running lines only.",
      action: "Read it as the signal for the goods running line.",
      where: "On the semaphore arm itself.",
      rule: "GR 3.17(2)",
      ledger: ["C3-99", "C3-234"], src: SR, conf: "primary",
      draw: [{ kind: "semaphore", arm: "stop", pos: "on", sign: "ring", cap: "Stop arm with the black ring" }]
    }),
    m({
      id: "mk-arm-d", name: "Letter D on a semaphore arm", scope: "GR",
      meaning: "The letter D in black on a semaphore arm marks an approach Stop signal for a dock platform. Other markers or signs need Railway Board approval.",
      action: "Read it as the signal for the dock platform line.",
      where: "On the semaphore arm itself.",
      rule: "GR 3.17(2)(3)",
      ledger: ["C3-100", "C3-101", "C3-234"], src: SR, conf: "primary",
      draw: [{ kind: "semaphore", arm: "stop", pos: "on", sign: "D", cap: "Stop arm with the letter D" }]
    })
  ];

  /* ======================================================================
     3. LINESIDE BOARDS, ENGINEERING INDICATORS, TRAIN-END LIGHTS
     Engineering indicators are drawn from Western Railway's set, named as such:
     GR 15.09(4) leaves their shapes to each zone, so the page does not average
     three zones into one. Train lights are filed here because the plan names the
     train-end lamp under this category; they are on the train, not the lineside.
     ====================================================================== */
  var b = mk("Lineside boards");
  var BOARD_COLOUR = "The ledger gives no colour or size for this board; drawn white at the default size.";
  var IND_SIMPLE = "Drawn as a plain board: the fish-tail, triangles, bands, lights and the diagonal are not drawn.";
  var BOARDS = [
    b({
      id: "lb-shunting-limit", name: "Shunting Limit Board", scope: "GR",
      meaning: "Lettered Shunting Limit on the side facing the station, with a lamp showing white both ways at night. It marks how far shunting may go.",
      action: "Shunting does not pass it. At a class B single-line station, Line Clear needs the line clear up to it (or to the Advanced Starter).",
      where: "At a station. A Shunting Limit Board or Advanced Starter on a single-line class B station is at least 400 m (two-aspect) or 180 m (multiple-aspect or modified lower quadrant) from the opposing First Stop signal.",
      rule: "GR 3.32(1), 8.03(2)",
      ledger: ["C3-125", "C3-126", "C8-07"], src: SR, conf: "primary",
      unconfirmed: BOARD_COLOUR,
      draw: [{ kind: "board", lines: ["SHUNTING", "LIMIT"], lamp: "W", cap: "White lamp both ways at night" }]
    }),
    b({
      id: "lb-block-section-limit", name: "Block Section Limit Board", scope: "GR",
      meaning: "Lettered Block Section Limit on the side facing the station, with a white lamp both ways at night. At a double-line class B station worked on the Absolute Block System with multiple-aspect or modified lower quadrant signalling, where there are no points or the outermost points at the approaching end are trailing, it marks the limit of the block section.",
      action: "On a double-line class B station with multiple-aspect signals, Line Clear needs the line clear up to it.",
      where: "At least 180 m in advance of the Home.",
      rule: "GR 3.32(2), 8.03(1)",
      ledger: ["C3-127", "C8-06", "C8-36"], src: SR, conf: "primary",
      unconfirmed: BOARD_COLOUR,
      draw: [{ kind: "board", lines: ["BLOCK SECTION", "LIMIT"], lamp: "W", cap: "White lamp both ways at night" }]
    }),
    b({
      id: "lb-yard-stop", name: "Terminal-yard Stop Board", scope: "SR",
      meaning: "On Southern Railway: a rectangular board painted yellow with STOP in black, with reflective material for night.",
      action: "Stop at it.",
      where: "In a terminal yard, on Southern Railway. Its lamp is lit sunset to sunrise.",
      rule: "SR 3.38(iii)(c), GR 3.49",
      ledger: ["C3-140", "C3-155"], src: SR, conf: "primary",
      unconfirmed: "Size is not in the ledger; drawn at the default size.",
      draw: [{ kind: "board", fill: "yellow", lines: ["STOP"], cap: "Yellow, black lettering" }]
    }),
    b({
      id: "lb-station-warning", name: "Station Warning Board", scope: "SR",
      meaning: "On Southern Railway: stands 1200 m (BG) or 1000 m (MG) short of flag and halt stations, to warn crews in fog.",
      action: "The row says it warns crews in fog and gives no further action.",
      where: "Short of flag and halt stations, on Southern Railway.",
      rule: "SR 3.31(ii)",
      ledger: ["C3-124"], src: SR, conf: "primary",
      nodraw: "No copy read describes its appearance: the Southern, Western, South Central and Central rulebooks were searched on 2026-12-04."
    }),
    b({
      id: "lb-passenger-warning", name: "Passenger Warning Board", scope: "SR",
      meaning: "On Southern Railway: stands at least 1000 m in rear of the First Stop, IB or outlying Gate Stop signal. It is omitted where a permissive Warner or Distant already stands 1000 m or more out.",
      action: "With no signal indication at the board, control speed as if the Stop signal ahead is on, and speed up only once an indication shows it is off.",
      where: "In rear of the First Stop, IB or outlying Gate Stop signal, on Southern Railway.",
      rule: "SR 3.78(iii)(a)(c)",
      ledger: ["C3-219", "C3-221"], src: SR, conf: "primary",
      nodraw: "No copy read describes its appearance: the Southern, Western, South Central and Central rulebooks were searched on 2026-12-04."
    }),
    b({
      id: "lb-goods-warning", name: "Goods Warning Board", scope: "SR",
      meaning: "On Southern Railway: stands at least 1400 m in rear of the First Stop, IB or outlying Gate Stop signal on all BG sections, with approved reflective sheeting. It is omitted where an Inner Distant exists.",
      action: "With no signal indication at the board, control speed as if the Stop signal ahead is on.",
      where: "In rear of the First Stop, IB or outlying Gate Stop signal, on Southern Railway.",
      rule: "SR 3.78(iii)(b)(c)",
      ledger: ["C3-220", "C3-221", "C3-253", "C3-254"], src: SR, conf: "primary",
      unconfirmed: "Drawn from South Central Railway's Signal Warning Board (C3-253), which stands at the same 1400 m; Central Railway describes its board the same way (C3-254). Southern Railway's copy gives no drawing, so that its board looks the same is inferred. The board's size is not given.",
      draw: [
        { kind: "board", fill: "black", w: 60, h: 90, ring: true, post: true, postBands: ["yellow", "black"], label: "Warning board: a yellow ring between two yellow bands on black, on a yellow and black post", cap: "South Central Railway's drawing" }
      ]
    }),
    b({
      id: "lb-aaws", name: "High-speed approach warning board (Central Railway)", scope: "CR",
      meaning: "On sections where trains run above 120 km/h, outside Automatic territory, a disc 0.6 m across with black diagonal bands on yellow stands 1800 m in rear of the first Stop or gate signal. A track magnet beside it warns the Loco Pilot in the cab; unacknowledged within 5 seconds, the brakes bring the train down to 100 km/h.",
      action: "Acknowledge the cab warning and look out for the signal's aspect.",
      where: "1800 m in rear of the first Stop or gate signal, the disc 2.1 m above rail level, on Central Railway.",
      rule: "SR 3.26-6",
      ledger: ["C3-255"], src: CR, conf: "primary",
      unconfirmed: "The number, width and slope of the bands are not given; drawn as even bands at 45 degrees.",
      draw: [{ kind: "board", shape: "disc", fill: "yellow", diag: true, post: true, label: "Yellow disc with black diagonal bands", cap: "0.6 m disc" }]
    }),
    b({
      id: "lb-engine-stop-halt", name: "ENGINE STOP board at a halt (Central Railway)", scope: "CR",
      meaning: "At class D halts and flag stations, a board 5 ft by 1 ft lettered ENGINE STOP in black on yellow, over a 7 ft pole, shows the Loco Pilot where the engine is to stop.",
      action: "Bring the engine to a stand at the board.",
      where: "15 m from each end of the platform on single line; on double line, 15 m from the end where the engine stops.",
      rule: "SR 3.26-4",
      ledger: ["C3-256"], src: CR, conf: "primary",
      draw: [{ kind: "board", fill: "yellow", w: 152, h: 30, lines: ["ENGINE STOP"], post: true, cap: "5 ft by 1 ft" }]
    }),
    b({
      id: "lb-s-marker", name: "S marker indicator (South Central Railway)", scope: "SCR",
      meaning: "A yellow disc 0.904 m across with a black S 0.304 m high, on a post banded black and white, shows the Loco Pilot the position of the facing points at an outlying siding.",
      action: "Read the position of the facing points at the siding from it before running over them.",
      where: "At outlying sidings, on South Central Railway.",
      rule: "SR 3.35.1(2)",
      ledger: ["C3-257"], src: SCR, conf: "primary",
      draw: [{ kind: "board", shape: "disc", fill: "yellow", lines: ["S"], post: true, postBands: ["black", "white"], label: "Yellow disc with a black S, on a black and white post", cap: "0.904 m disc" }]
    }),
    b({
      id: "lb-pull-up", name: "Pull-up board for a Calling-on signal", scope: "SR",
      meaning: "On Southern Railway, in colour-light territory the board reads: Loco Pilots to pull up to signal number ___ if the same is at ON.",
      action: "Close up to the signal, so that its Calling-on can be used.",
      where: "In rear of a signal with a Calling-on, on Southern Railway.",
      rule: "SR 3.79(i)",
      ledger: ["C3-224"], src: SR, conf: "primary",
      nodraw: "The ledger gives the legend but no colour, size or layout, and no other copy read describes the board."
    }),
    b({
      id: "lb-whistle-sr-wl", name: "W/L whistle board (Southern Railway)", scope: "SR",
      meaning: "A yellow board with black lettering W/L stands on the approach to every unmanned level crossing, and to manned ones without a clear view.",
      action: "Sound intermittent long whistles from the board until past the crossing.",
      where: "On the approach to a level crossing.",
      rule: "SR 4.50(ii)(2)(3)(i)",
      ledger: ["C4-39", "C4-40", "C4-41"], src: SR, conf: "primary",
      unconfirmed: "Size is not in the ledger; drawn at the default size.",
      draw: [{ kind: "board", fill: "yellow", lines: ["W/L"], cap: "Yellow, black lettering" }]
    }),
    b({
      id: "lb-whistle-sr-w", name: "W whistle board (Southern Railway)", scope: "SR",
      meaning: "A yellow board with black lettering W stands in rear of curves, cuttings and tunnels that block the view.",
      action: "Whistle continuously from the board until the track ahead is in view.",
      where: "In rear of a curve, cutting or tunnel that blocks the view.",
      rule: "SR 4.50(ii)(2)(3)(ii)",
      ledger: ["C4-40", "C4-42"], src: SR, conf: "primary",
      unconfirmed: "Size is not in the ledger; drawn at the default size.",
      draw: [{ kind: "board", fill: "yellow", lines: ["W"], cap: "Yellow, black lettering" }]
    }),
    b({
      id: "lb-whistle-scr", name: "Level-crossing whistle boards (South Central Railway)", scope: "SCR",
      meaning: "Stand 600 m before every unmanned crossing, and before manned gates outside station limits that lack a clear view; 350 m for an unmanned crossing on single line with clear visibility. A repeater board may stand 250 m before an unmanned crossing.",
      action: "Whistle intermittently and long from the board until past the crossing; from a repeater board, whistle continuously.",
      where: "Before level crossings, on South Central Railway (AS No. 12, 22.07.2014).",
      rule: "SR 4.50.3",
      ledger: ["C4-47", "C4-48"], src: SCR, conf: "primary",
      nodraw: "South Central's copy gives distances and whistling, not the board's appearance."
    }),
    b({
      id: "lb-whistle-wr", name: "Level-crossing whistle boards (Western Railway)", scope: "WR",
      meaning: "Stand 600 m before every unmanned crossing and before manned gates outside station limits. A non-interlocked manned crossing whose normal position is changed to open to road traffic must have whistle boards, and while it stays open a red flag by day or red light by night faces approaching trains on both sides.",
      action: "Whistle intermittently from the board up to the crossing.",
      where: "Before level crossings, on Western Railway (replaced by CS No. 42, 14.09.2016).",
      rule: "SR 16.03(1)(3)",
      ledger: ["C16-01", "C16-02", "C16-03"], src: WR, conf: "primary",
      nodraw: "Western Railway's copy gives distances and whistling, not the board's appearance."
    }),
    b({
      id: "lb-whistle-cr-w", name: "Whistle Indicator W (Central Railway)", scope: "CR",
      meaning: "A 0.61 m square yellow board bearing a black W 0.304 m high, 2.133 m above rail level.",
      action: "The ledger row describes the board only and gives no action.",
      where: "Along the line, on Central Railway.",
      rule: "SR 4.50-1(b)",
      ledger: ["C4-49"], src: CR, conf: "primary",
      draw: [{ kind: "board", fill: "yellow", w: 61, h: 61, lines: ["W"], post: true, cap: "61 cm square" }]
    }),
    b({
      id: "lb-whistle-cr-wl", name: "W/L whistle board at a level crossing (Central Railway)", scope: "CR",
      meaning: "Per the drawing: a 600 mm yellow board lettered W/L with a diagonal, under a Hindi board of the same size, its lower edge 2000 mm above rail. No Central Railway text describes it.",
      action: "The drawing gives no rule. The same board on Southern Railway means intermittent long whistles to the crossing (C4-41).",
      where: "On the approach of a level crossing, on Central Railway.",
      rule: "Drawing, SR 4.50-1",
      ledger: ["C4-41", "C4-50"], src: CR, conf: "primary",
      unconfirmed: "This rests on the drawing alone. The diagonal and the Hindi board are not drawn.",
      draw: [{ kind: "board", fill: "yellow", w: 60, h: 60, lines: ["W/L"], post: true, cap: "60 cm square" }]
    }),
    b({
      id: "lb-visibility-post", name: "Visibility test post", scope: "SR",
      meaning: "On Southern Railway: a black-and-white banded post, lit at night, 180 m from the centre of the Station Master's office. The Station Master who cannot see it from 180 m or more places two detonators about 10 m apart, at least 270 m outside the signal concerned.",
      action: "Station Master: if the post cannot be seen at 180 m, place the fog detonators. Fog-signal posts stand 270 m in rear of the First Stop signal.",
      where: "180 m from the Station Master's office, on Southern Railway.",
      rule: "SR 3.61(i)(c)(d), GR 3.61",
      ledger: ["C3-182", "C3-183", "C3-184"], src: SR, conf: "primary",
      draw: [{ kind: "board", shape: "banded", cap: "Black and white bands" }]
    }),
    b({
      id: "lb-banner-flag", name: "Banner flag", scope: "GR",
      meaning: "A temporary fixed danger signal: red cloth on a post at each end, stretched across the line. On Southern Railway it is at least 150 cm by 45 cm on poles at least 1.5 m high, and is not used at night.",
      action: "Stop.",
      where: "Across the line at a work site. For a stop restriction of a day or less it stands 600 m (BG) or 400 m (MG, NG) out; on Western Railway a red banner flag also stretches across the track about 3 m in rear of a Stop indicator.",
      rule: "GR 3.57, 15.09(1)(a); SR 3.57(i)(vi)",
      ledger: ["C3-177", "C3-178", "C15-02", "C15-33"], src: SR, conf: "primary",
      unconfirmed: "Drawn as a red board at the Southern Railway minimum size; a flag's cloth and pole are not drawn.",
      draw: [{ kind: "board", fill: "red", w: 150, h: 45, cap: "150 by 45 cm" }]
    }),
    b({
      id: "lb-lv-board", name: "LV tail board (Southern Railway)", scope: "SR",
      meaning: "A signal-red disc lettered LV in white, the day tail board on all trains except EMUs. By day the last vehicle shows a tail board or an unlit red tail lamp to show the train is complete.",
      action: "A Station Master who sees a train pass without a tail board or lamp has the station ahead stop it and check it is complete.",
      where: "On the last vehicle, by day, on Southern Railway.",
      rule: "SR 4.16(i), GR 4.16(1), 4.17(2)",
      ledger: ["C4-08", "C4-10", "C4-12"], src: SR, conf: "primary",
      draw: [{ kind: "board", shape: "disc", fill: "red", lines: ["LV"], cap: "LV disc" }]
    }),
    b({
      id: "lb-emu-turnover", name: "EMU turnover tail board (Southern Railway)", scope: "SR",
      meaning: "EMUs carry a turnover board with a red cross on white instead of the LV disc.",
      action: "Read it as the day tail board of an EMU: the train is complete.",
      where: "On the last vehicle of an EMU, by day, on Southern Railway.",
      rule: "SR 4.16(i)",
      ledger: ["C4-10"], src: SR, conf: "primary",
      draw: [{ kind: "board", cross: true, w: 60, h: 60, cap: "Red cross on white" }]
    }),
    b({
      id: "lb-tail-lamp", name: "Tail lamp", scope: "GR",
      meaning: "Outside station limits at night or in poor visibility a train needs at least one red tail light, plus two side lights showing red to the rear and white toward the engine. By night the last vehicle shows a flashing red tail lamp to show the train is complete. A light engine carries at least one red tail light.",
      action: "A Station Master seeing none at a passing train has it stopped ahead.",
      where: "On the last vehicle. Side lights may be dispensed with on goods trains and EMUs.",
      rule: "GR 4.15, 4.16(1)",
      ledger: ["C4-06", "C4-07", "C4-08"], src: SR, conf: "primary",
      unconfirmed: "The flashing is not drawn; a drawing is a held position.",
      draw: [{ kind: "head", lamps: ["R"], lit: [0], label: "Red tail lamp", cap: "Red tail lamp" }]
    }),
    b({
      id: "lb-engine-white", name: "Engine headlight and two white marker lights", scope: "GR",
      meaning: "No train may run at night, in fog or in long tunnels unless the engine carries an electric headlight and two white marker lights. The headlight is dimmed when standing at a station and when meeting a train on an adjacent track.",
      action: "If the headlight fails, or the engine runs tender-first in emergency, the two white marker lights show in the direction of travel and speed is limited by special instructions.",
      where: "On the front of the engine.",
      rule: "GR 4.14(1)(3)(4)",
      ledger: ["C4-01", "C4-03", "C4-04"], src: SR, conf: "primary",
      unconfirmed: "No row places the lights on the engine's front: the headlight is drawn high in the middle and the markers low at the corners.",
      draw: [
        { kind: "engine", headlight: true, markers: "W", cap: "Headlight and two white marker lights" }
      ]
    }),
    b({
      id: "lb-engine-red", name: "Shunting engine, two red marker lights", scope: "GR",
      meaning: "An engine shunting in stations and yards shows two red marker lights front and rear, at night or in poor visibility.",
      action: "Read it as a shunting movement, not a train.",
      where: "Front and rear of the engine.",
      rule: "GR 4.14(2)",
      ledger: ["C4-02"], src: SR, conf: "primary",
      unconfirmed: "No row places the lights on the engine's front: the headlight is drawn high in the middle and the markers low at the corners.",
      draw: [
        { kind: "engine", headlight: false, markers: "R", cap: "Two red marker lights" }
      ]
    }),
    b({
      id: "lb-eng-caution", name: "Caution indicator (Western Railway)", scope: "WR",
      meaning: "A yellow horizontal board 1400 by 400 mm, fish-tailed at one end and pointed at the other, with two black triangles meeting at the centre. Two 130 mm yellow lights, white back lights, 2000 mm above rail level on a post in 300 mm white and black bands.",
      action: "Reduce speed and be prepared to stop, or proceed at the speed shown, according to whether a Stop or a Speed indicator follows.",
      where: "At least 1200 m (BG) or 800 m (MG and NG) before a stop restriction, at least 800 m before a speed restriction.",
      rule: "GR 15.09(1)(b)(d); WR SR 15.09(2)(B), fig 1",
      ledger: ["C15-03", "C15-05", "C15-12", "C15-30", "C15-31"], src: WR, conf: "primary",
      unconfirmed: IND_SIMPLE,
      draw: [{ kind: "board", fill: "yellow", w: 140, h: 40, post: true, cap: "140 by 40 cm" }]
    }),
    b({
      id: "lb-eng-stop", name: "Stop indicator (Western Railway)", scope: "WR",
      meaning: "A 1400 by 400 mm board in red and white vertical bands (235, 230, 470, 230, 235 mm) with two 130 mm red lights and white back lights, 2000 mm above rail level.",
      action: "Stop dead. Sign the flagman's restriction book, get a Proceed with caution hand signal, then run at no more than 8 km/h until the whole train has cleared the restricted length.",
      where: "30 m from the obstruction. A Stop Dead restriction also gets a red banner flag about 3 m in rear.",
      rule: "GR 15.09(1)(b); WR SR 15.09(2)(C)(F), fig 2",
      ledger: ["C15-03", "C15-13", "C15-33", "C15-35"], src: WR, conf: "primary",
      unconfirmed: IND_SIMPLE + " It is drawn all red, not in red and white bands.",
      draw: [{ kind: "board", fill: "red", w: 140, h: 40, post: true, cap: "140 by 40 cm" }]
    }),
    b({
      id: "lb-eng-speed", name: "Speed indicator (Western Railway)", scope: "WR",
      meaning: "A yellow equilateral triangle of 1000 mm sides with the speed in black figures 300 mm high and 40 mm thick, lit at night by a lamp on a bracket, 2000 mm above rail level. On South Central Railway it is 0.914 m a side.",
      action: "Run at no more than the speed shown until the Termination indicator.",
      where: "30 m from the obstruction, for a restriction of more than a day.",
      rule: "GR 15.09(1)(d); WR SR 15.09(2)(B), fig 3",
      ledger: ["C15-05", "C15-14", "C15-17", "C15-42"], src: WR, conf: "primary",
      draw: [{ kind: "board", shape: "triangle", fill: "yellow", w: 100, lines: ["10"], post: true, cap: "1000 mm sides; \"10\" as in WR fig 3" }]
    }),
    b({
      id: "lb-eng-termination", name: "Termination indicators T/P and T/G (Western Railway)", scope: "WR",
      meaning: "A yellow disc 1000 mm across, lettered T/P (passenger) or T/G (goods) in black, 250 mm high and 40 mm thick, split by a black diagonal. It is lit at night, with its centre 1650 mm above rail level.",
      action: "Resume normal speed: a goods train when the engine passes T/G and a passenger train when it passes T/P (SCR). They stand one longest-passenger and one longest-goods-train length beyond the work.",
      where: "Beyond the restricted length.",
      rule: "GR 15.09(1)(b)(d); WR SR 15.09(2)(B)(i), figs 4-5",
      ledger: ["C15-03", "C15-15", "C15-30", "C15-36"], src: WR, conf: "primary",
      unconfirmed: "The black diagonal is not drawn.",
      draw: [
        { kind: "board", shape: "disc", fill: "yellow", lines: ["T/P"], cap: "Passenger" },
        { kind: "board", shape: "disc", fill: "yellow", lines: ["T/G"], cap: "Goods" }
      ]
    }),
    b({
      id: "lb-eng-goods-only", name: "Goods trains only plate (South Central Railway)", scope: "SCR",
      meaning: "A black-on-yellow plate reading goods trains only, under the Caution and Speed indicators, marks a restriction for continuous falling gradients. On MG, goods trains are held to 30 km/h on falling gradients of 1 in 200 or steeper running 2 km or more.",
      action: "A goods train obeys the restriction; the plate does not apply to passenger trains.",
      where: "Under the Caution and Speed indicators, on South Central Railway.",
      rule: "SR 15.09.1 para 1.2.2 Note",
      ledger: ["C15-18"], src: SCR, conf: "primary",
      unconfirmed: "Size is not in the ledger; drawn at a guessed small size.",
      draw: [{ kind: "board", fill: "yellow", w: 60, h: 36, lines: ["GOODS", "TRAINS ONLY"], cap: "Yellow, black lettering" }]
    }),
    b({
      id: "lb-eng-loop", name: "Loop Line Clearance Board (South Central Railway)", scope: "SCR",
      meaning: "A yellow disc reading T over LOOP, standing 720 m beyond the loop-line crossover (added by AS No. 9, 17.07.2011).",
      action: "Read it as the point beyond which the loop line is clear.",
      where: "720 m beyond the loop-line crossover, on South Central Railway.",
      rule: "SR 15.09.1 para 1.2.5, diagram E",
      ledger: ["C15-21"], src: SCR, conf: "primary",
      draw: [{ kind: "board", shape: "disc", fill: "yellow", lines: ["T", "LOOP"], cap: "Yellow disc" }]
    }),
    b({
      id: "lb-eng-cdg", name: "Continuous Down Gradient indicator (Central Railway)", scope: "CR",
      meaning: "A 91 cm yellow disc with a black C and a downward arrow, at the start of a long continuous falling gradient.",
      action: "Keep the train under control.",
      where: "At the start of a long continuous falling gradient, on Central Railway.",
      rule: "SR 4.08-1(b)(ii)",
      ledger: ["C15-25"], src: CR, conf: "primary",
      unconfirmed: "The downward arrow is not drawn.",
      draw: [{ kind: "board", shape: "disc", fill: "yellow", lines: ["C"], cap: "Yellow disc" }]
    })
  ];

  /* ======================================================================
     4. OHE BOARDS
     The ledger gives no colour for any of these (G-01), so every board is drawn
     white. DJ boards, the power-block limit board and a Danger 25000 V board are
     not here: no source read names them (G-02 to G-04).
     ====================================================================== */
  var o = mk("OHE boards");
  var OHE_COLOUR = "The ledger gives no colour for OHE boards; drawn white.";
  var OHE = [
    o({
      id: "oh-neutral-section", name: "Neutral section", scope: "GR",
      meaning: "A short insulated, dead stretch of overhead equipment separating areas fed by adjacent sub-stations or feeding posts.",
      action: "Coast through it with power switched off, unless special instructions allow otherwise. On Southern Railway approach at no less than 30 km/h so the train does not stall, and the Assistant Loco Pilot calls out every display board.",
      where: "Between feeding areas. Boards tell the Loco Pilot where to switch off and on.",
      rule: "GR 17.02(3), 17.07",
      ledger: ["C17-02", "C17-18", "C17-19", "C17-24", "C17-25", "C17-20", "C17-21", "C17-22", "C17-23"], src: SR, conf: "primary",
      note: "The wire itself cannot be drawn as a sign; the four boards that bracket it are drawn in the order a train meets them, from Southern Railway's figures 4 to 7.",
      draw: [
        { kind: "board", shape: "diamond", w: 45, h: 75, box: "500M", cap: "1. Warning, 500 m before" },
        { kind: "board", shape: "diamond", w: 45, h: 75, box: "250M", cap: "2. Warning, 250 m before" },
        { kind: "board", w: 40, h: 80, bars: "off", cap: "3. Power off" },
        { kind: "board", w: 40, h: 80, bars: "on", cap: "4. Power on, past the dead wire" }
      ]
    }),
    o({
      id: "oh-warning-500", name: "Neutral section warning board, 500 m", scope: "SR",
      meaning: "Fig 4: an upright 45 by 75 cm board with a diamond outline and 500M in a box at the centre.",
      action: "Prepare for the neutral section 500 m ahead.",
      where: "500 m ahead of the neutral section, on Southern Railway.",
      rule: "SR 17.07(i), fig 4",
      ledger: ["C17-20", "C17-21"], src: SR, conf: "primary",
      unconfirmed: OHE_COLOUR,
      draw: [{ kind: "board", shape: "diamond", w: 45, h: 75, box: "500M", cap: "45 by 75 cm" }]
    }),
    o({
      id: "oh-warning-250", name: "Neutral section warning board, 250 m", scope: "SR",
      meaning: "Fig 5: an upright 45 by 75 cm board with a diamond outline and 250M in a box at the centre.",
      action: "Prepare for the neutral section 250 m ahead.",
      where: "250 m ahead of the neutral section, on Southern Railway.",
      rule: "SR 17.07(i), fig 5",
      ledger: ["C17-20", "C17-21"], src: SR, conf: "primary",
      unconfirmed: OHE_COLOUR,
      draw: [{ kind: "board", shape: "diamond", w: 45, h: 75, box: "250M", cap: "45 by 75 cm" }]
    }),
    o({
      id: "oh-power-off", name: "Neutral section power-off board", scope: "SR",
      meaning: "Fig 6, 40 by 80 cm: two vertical bars with a horizontal bar in the gap between them. It marks where power is switched off; no Loco Pilot passes between the off and on boards with power on.",
      action: "Switch power off.",
      where: "At the start of the neutral section, on Southern Railway.",
      rule: "SR 17.07(i), fig 6",
      ledger: ["C17-22", "C17-23"], src: SR, conf: "primary",
      unconfirmed: OHE_COLOUR + " The text lists figures 6 and 7 against off and on without saying respectively, so fig 6 as off is a reading of the word order.",
      draw: [{ kind: "board", w: 40, h: 80, bars: "off", cap: "Fig 6, 40 by 80 cm" }]
    }),
    o({
      id: "oh-power-on", name: "Neutral section power-on board", scope: "SR",
      meaning: "Fig 7, 40 by 80 cm: three vertical bars in an unbroken line. It marks where power is switched on again.",
      action: "Switch power on.",
      where: "At the end of the neutral section, on Southern Railway.",
      rule: "SR 17.07(i), fig 7",
      ledger: ["C17-22", "C17-23"], src: SR, conf: "primary",
      unconfirmed: OHE_COLOUR + " The text lists figures 6 and 7 against off and on without saying respectively, so fig 7 as on is a reading of the word order.",
      draw: [{ kind: "board", w: 40, h: 80, bars: "on", cap: "Fig 7, 40 by 80 cm" }]
    }),
    o({
      id: "oh-lower-panto", name: "LOWER PANTO board", scope: "SR",
      meaning: "Fig 8, 61 by 43 cm: lettered LOWER PANTO with a pantograph symbol and a down arrow. Used at a temporary neutral section.",
      action: "Lower the pantograph.",
      where: "At a temporary neutral section, on Southern Railway; boards are provided only if the arrangement lasts more than 24 hours.",
      rule: "SR 17.07(ii)",
      ledger: ["C17-26", "C17-27", "C17-28"], src: SR, conf: "primary",
      unconfirmed: OHE_COLOUR + " The pantograph symbol and arrow are not drawn.",
      draw: [{ kind: "board", w: 61, h: 43, lines: ["LOWER", "PANTO"], cap: "61 by 43 cm" }]
    }),
    o({
      id: "oh-raise-panto", name: "RAISE PANTO board", scope: "SR",
      meaning: "Fig 9, 61 by 43 cm: lettered RAISE PANTO with a pantograph symbol and an up arrow. Used at a temporary neutral section.",
      action: "Raise the pantograph.",
      where: "At a temporary neutral section, on Southern Railway.",
      rule: "SR 17.07(ii)",
      ledger: ["C17-26", "C17-27", "C17-28"], src: SR, conf: "primary",
      unconfirmed: OHE_COLOUR + " The pantograph symbol and arrow are not drawn.",
      draw: [{ kind: "board", w: 61, h: 43, lines: ["RAISE", "PANTO"], cap: "61 by 43 cm" }]
    }),
    o({
      id: "oh-caution-unwired", name: "CAUTION UNWIRED TURNOUTS board", scope: "SR",
      meaning: "Fig 1, 90 by 60 cm, lettered CAUTION UNWIRED TURNOUTS.",
      action: "Electric crews stop short if wrongly signalled onto the unwired track.",
      where: "At the first OHE mast past the take-off of an unwired track, on Southern Railway.",
      rule: "SR 17.02(i), fig 1",
      ledger: ["C17-07"], src: SR, conf: "primary",
      unconfirmed: OHE_COLOUR,
      draw: [{ kind: "board", lines: ["CAUTION", "UNWIRED", "TURNOUTS"], cap: "90 by 60 cm" }]
    }),
    o({
      id: "oh-electric-stop", name: "ELECTRIC ENGINE STOP board", scope: "SR",
      meaning: "Fig 2, 90 by 60 cm, lettered ELECTRIC ENGINE STOP: the electric-traction limit.",
      action: "Electric stock enters the unwired track only on written authority, with pantographs lowered and locked.",
      where: "Ahead of the entry to unwired track, on Southern Railway.",
      rule: "SR 17.02(ii), fig 2",
      ledger: ["C17-08"], src: SR, conf: "primary",
      unconfirmed: OHE_COLOUR,
      draw: [{ kind: "board", lines: ["ELECTRIC", "ENGINE", "STOP"], cap: "90 by 60 cm" }]
    })
  ];

  /* ======================================================================
     5. ENGINEERING MARKERS
     The G&SR copies give the rules (C16-04, C16-06); the 2024 Permanent Way
     Manual gives the fouling mark's block and what the kilometre, gradient and
     curve posts carry (T-26, T-27, T-37, T-40, T-41). It gives no shape or size
     for the posts, so they have no drawing. Road-side level-crossing boards are
     still described nowhere, so they are not here.
     ====================================================================== */
  var e = mk("Engineering markers");
  var ENGINEERING = [
    e({
      id: "em-fouling-mark", name: "Fouling mark", scope: "GR",
      meaning: "The mark at which the infringement of fixed standard dimensions occurs, where two lines cross or join one another.",
      action: "When a train stops at a station, the Guard sees that the last vehicle has cleared the fouling marks of all points and crossings, and the Loco Pilot sees the same for the engine. If either is not clear, tell the Station Master at once and show a Stop hand signal on the fouled line.",
      where: "Where two lines cross or join. The Starter protects the first facing points or fouling mark where an Advanced Starter exists.",
      rule: "GR 1.02, 4.56, 4.58",
      ledger: ["C1-01", "C4-51", "C4-52", "C3-63", "T-40", "T-41"], src: WR, conf: "primary",
      note: "On Western Railway a Guard whose last vehicle is foul shows Proceed with caution; if it is still foul he shows Stop and writes fouling mark is not clear in the Train Intact Register. The Permanent Way Manual describes the mark: a stone or concrete block about 1500 by 250 by 125 mm, top edge rounded, top whitewashed, laid level with the top of the ballast, or scrap rail set in concrete and painted white. It stands where the track centres close to 4.265 m (existing works spaced 4.265 to 4.725 m) or 4.725 m, and carries the loop's clear standing length and wagon capacity.",
      unconfirmed: "Which way the block lies to the track is not stated; drawn along it.",
      draw: [{ kind: "track", mode: "fouling", cap: "Plan view; the block is whitewashed on top" }]
    }),
    e({
      id: "em-km-post", name: "Kilometre post", scope: "GR",
      meaning: "Marks the kilometrage along the line. Preferably reinforced concrete, with figures, arrows and letters in black on white.",
      action: "The manual gives no instruction to the crew. A section limit board at an exact kilometre stands beside the kilometre post.",
      where: "On the cess, set at right angles to the track. On electrified sections the kilometrage is also painted or plated on the OHE masts.",
      rule: "IRPWM 2024 paras 642, 643, 644",
      ledger: ["T-37", "T-38", "T-39"], src: "IRPWM-2024", conf: "primary",
      unconfirmed: "The manual gives the colours, black on white, but no shape or size: drawn as a plain plate on a post. The figures are an example.",
      draw: [
        { kind: "board", w: 60, h: 40, fill: "white", lines: ["123"], post: true, label: "Kilometre post, black figures on white", cap: "123 stands for the kilometre: an example" }
      ]
    }),
    e({
      id: "em-gradient-post", name: "Gradient post", scope: "GR",
      meaning: "Marks a change of gradient. Preferably reinforced concrete, with figures, arrows and letters in black on white.",
      action: "The manual gives no instruction to the crew.",
      where: "On the cess, set at right angles to the track.",
      rule: "IRPWM 2024 para 643",
      ledger: ["T-37"], src: "IRPWM-2024", conf: "primary",
      nodraw: "The manual gives its colours, black on white, but not what its figures and arrows show, so a drawing would have to invent them."
    }),
    e({
      id: "em-curve-board", name: "Curve board", scope: "GR",
      meaning: "Gives the curve's radius, length, transition length in metres and maximum cant in millimetres. A curve with a speed restriction gets separate speed boards for nominated stock and for other stock.",
      action: "Obey the speed boards that go with a restricted curve; the curve board itself carries no instruction.",
      where: "At the tangent point, on the outside of each approach to the curve.",
      rule: "IRPWM 2024 para 407(1)",
      ledger: ["T-26"], src: "IRPWM-2024", conf: "primary",
      nodraw: "The manual gives what the board shows, not its shape, size or colours."
    }),
    e({
      id: "em-transition-posts", name: "Transition rail posts", scope: "GR",
      meaning: "Rail posts that mark the beginning and the end of each transition curve, painted in red and white respectively.",
      action: "The manual gives no instruction to the crew.",
      where: "On the inside of the curve.",
      rule: "IRPWM 2024 para 407(2)",
      ledger: ["T-27"], src: "IRPWM-2024", conf: "primary",
      unconfirmed: "The manual gives the colours but no height or section, so each is drawn as a plain post.",
      draw: [
        { kind: "board", w: 10, h: 70, fill: "red", label: "Rail post painted red", cap: "Start of the transition: red" },
        { kind: "board", w: 10, h: 70, fill: "white", label: "Rail post painted white", cap: "End of the transition: white" }
      ]
    }),
    e({
      id: "em-height-gauge", name: "Height gauge", scope: "GR",
      meaning: "Stands on either side of the overhead equipment at every level crossing, set so that anything passing under the gauge also clears the equipment with adequate clearance.",
      action: "A vehicle that cannot pass the gauge without touching it may pass the equipment only under special instructions.",
      where: "At every level crossing with overhead equipment.",
      rule: "GR 16.11",
      ledger: ["C16-05"], src: WR, conf: "primary",
      nodraw: "No source read describes its appearance."
    }),
    e({
      id: "em-ohe-mast-line", name: "OHE mast marking", scope: "SR",
      meaning: "Every OHE mast carries a painted horizontal black line at rail level and the track-centre-to-mast distance.",
      action: "Track may not drift more than 30 mm in setting distance or 20 mm in level from those marks.",
      where: "On every OHE mast, on Southern Railway.",
      rule: "SR 17.06(i)",
      ledger: ["C17-17"], src: SR, conf: "primary",
      nodraw: "The row gives the marks, a black line at rail level and the distance to the track centre, but no drawing of how the distance is written."
    })
  ];

  /* ======================================================================
     6. HAND SIGNALS, DETONATORS, WHISTLE AND BELL CODES
     A drawing shows a held position, so a wave is drawn as arrows around the
     flag, and the speed of a movement is carried by the entry's text.
     ====================================================================== */
  var h = mk("Hand signals and audible");
  var SPEED_NOTE = "Given slower and slower to reduce speed further, ending in the Stop signal if a stop is wanted.";
  var HAND = [
    h({
      id: "hs-stop", name: "Hand signal: Stop", scope: "GR",
      meaning: "Stop dead. By day a red flag, or both arms raised with hands above the head. By night a red light, or a white light waved violently horizontally across the body.",
      action: "Stop at once.",
      where: "A flag (or, in emergency only, the hand) by day and a light by night. A white light waved violently is a Stop signal only when no red light is available.",
      rule: "GR 3.52, 3.53",
      ledger: ["C3-166", "C3-167", "C3-169"], src: SR, conf: "primary",
      draw: [
        { kind: "hand", pose: "stop", time: "day", cap: "Day: red flag" },
        { kind: "hand", pose: "stop-arms", time: "day", cap: "Day: both arms raised" },
        { kind: "hand", pose: "stop", time: "night", cap: "Night: red light" },
        { kind: "hand", pose: "stop-white", time: "night", cap: "Night: white lamp waved across the body" }
      ]
    }),
    h({
      id: "hs-proceed", name: "Hand signal: Proceed", scope: "GR",
      meaning: "By day a green flag held, or one arm held steadily; by night a green light held steadily.",
      action: "Proceed.",
      where: "By day and night. At night hand signals use red or green light, static or flashing.",
      rule: "GR 3.54",
      ledger: ["C3-167", "C3-170"], src: SR, conf: "primary",
      draw: [
        { kind: "hand", pose: "proceed", time: "day", cap: "Day: green flag" },
        { kind: "hand", pose: "proceed", time: "night", cap: "Night: green light" }
      ]
    }),
    h({
      id: "hs-caution", name: "Hand signal: Proceed with caution", scope: "GR",
      meaning: "A green flag or one arm, or by night a green light, waved vertically up and down. " + SPEED_NOTE,
      action: "Proceed with caution; reduce speed as the signal slows.",
      where: "By day and night.",
      rule: "GR 3.55",
      ledger: ["C3-172"], src: SR, conf: "primary",
      unconfirmed: "This and the shunt-away signal are the same movement at different speeds; a drawing cannot show speed.",
      draw: [
        { kind: "hand", pose: "caution", time: "day", cap: "Day" },
        { kind: "hand", pose: "caution", time: "night", cap: "Night" }
      ]
    }),
    h({
      id: "hs-shunt-away", name: "Hand signal: Shunt, move away", scope: "GR",
      meaning: "Move away from the person signalling: a green flag or one arm, or by night a green light, moved slowly up and down. " + SPEED_NOTE,
      action: "Move away from the signaller.",
      where: "Shunting, by day and night.",
      rule: "GR 3.56(a) and Note",
      ledger: ["C3-173", "C3-175"], src: SR, conf: "primary",
      unconfirmed: "The same movement as Proceed with caution at a different speed; a drawing cannot show speed.",
      draw: [
        { kind: "hand", pose: "shunt-away", time: "day", cap: "Day" },
        { kind: "hand", pose: "shunt-away", time: "night", cap: "Night" }
      ]
    }),
    h({
      id: "hs-shunt-toward", name: "Hand signal: Shunt, move towards", scope: "GR",
      meaning: "Move towards the person signalling: a green flag or one arm, or by night a green light, moved side to side across the body. " + SPEED_NOTE,
      action: "Move towards the signaller.",
      where: "Shunting, by day and night.",
      rule: "GR 3.56(b) and Note",
      ledger: ["C3-174", "C3-175"], src: SR, conf: "primary",
      draw: [
        { kind: "hand", pose: "shunt-toward", time: "day", cap: "Day" },
        { kind: "hand", pose: "shunt-toward", time: "night", cap: "Night" }
      ]
    }),
    h({
      id: "hs-shunt-coupling", name: "Hand signal: Shunt, move slowly for coupling", scope: "GR",
      meaning: "By day a green and a red flag held above the head, or both hands raised and moved toward and away from each other; by night a green light held above the head and moved by twisting the wrist.",
      action: "Move slowly for coupling.",
      where: "Shunting, by day and night.",
      rule: "GR 3.56(c)",
      ledger: ["C3-176"], src: SR, conf: "primary",
      draw: [
        { kind: "hand", pose: "shunt-coupling", time: "day", cap: "Day" },
        { kind: "hand", pose: "shunt-coupling", time: "night", cap: "Night" }
      ]
    }),
    h({
      id: "hs-all-ready", name: "Hand signal: All Ready", scope: "SR",
      meaning: "On Southern Railway: a green flag or light waved smartly three times overhead side to side, a pause, then twice vertically up and down.",
      action: "All is ready to start.",
      where: "By day and night, on Southern Railway.",
      rule: "SR 3.54(i)",
      ledger: ["C3-171"], src: SR, conf: "primary",
      draw: [
        { kind: "hand", pose: "all-ready", time: "day", cap: "Day" },
        { kind: "hand", pose: "all-ready", time: "night", cap: "Night" }
      ]
    }),
    h({
      id: "hs-all-right", name: "Hand signal: All Right", scope: "SR",
      meaning: "On Southern Railway: a green flag held out horizontally by day, or a green light waved horizontally by night, exchanged on both sides of the train.",
      action: "Acknowledge it by repeating it, and the Loco Pilot also gives a long whistle. A train whose crew fail to exchange it is stopped at the next block station and treated as a runaway until checked. If anything is wrong, staff show Stop.",
      where: "Staff at a station and the crew of a train running through it.",
      rule: "GR 4.42(2), SR 4.42(i)(ii)(iii)",
      ledger: ["C4-15", "C4-16", "C4-17", "C4-19"], src: SR, conf: "primary",
      draw: [
        { kind: "hand", pose: "all-right", time: "day", cap: "Day: green flag held out horizontally" },
        { kind: "hand", pose: "all-right", time: "night", cap: "Night: green light waved horizontally" }
      ]
    }),
    h({
      id: "hs-complete-arrival", name: "Hand signal: complete arrival (Western Railway)", scope: "WR",
      meaning: "Once the last vehicle is clear of all fouling marks, the Guard moves a green flag (day) or green light (night) in a circle three times.",
      action: "The Station Master may close the block section and grant Line Clear on that signal, but takes no approach signal off until he holds the signed Train Intact Register.",
      where: "By the Guard, at a station, on Western Railway. Between Churchgate and Virar he signs the register only when asked.",
      rule: "SR 8.02(1)",
      ledger: ["C8-11", "C8-12"], src: WR, conf: "primary",
      draw: [
        { kind: "hand", pose: "circle", time: "day", cap: "Day: green flag, three circles" },
        { kind: "hand", pose: "circle", time: "night", cap: "Night: green light, three circles" }
      ]
    }),
    h({
      id: "hs-warning-obstruction", name: "Warning of an obstruction: red flashing lamp or red flag", scope: "GR",
      meaning: "As amended in 2010, the signal to warn an incoming train of an obstruction is a red flashing hand-signal lamp at night or a red flag by day. The amended text does not mention fusees.",
      action: "Stop at once. If no further detail appears, wait 1 minute by day or 2 by night, then proceed cautiously to the next block station.",
      where: "Shown while the railway servant goes out to place detonators. Guards, Loco Pilots, patrolmen and gatemen on double or multiple line, ghat, suburban or Automatic Block territory carry it.",
      rule: "GR 3.65, 3.66, 3.67, 3.78(4)(5)",
      ledger: ["C3-193", "C3-194", "C3-195", "C3-197", "C3-218"], src: SR, conf: "primary",
      unconfirmed: "The flashing is not drawn; a drawing is a held position. The red flag is not drawn.",
      draw: [{ kind: "head", lamps: ["R"], lit: [0], label: "Red hand-signal lamp", cap: "Red lamp, flashing" }]
    }),
    h({
      id: "ds-detonator", name: "Detonator (fog signal)", scope: "GR",
      meaning: "Clips to the rail and explodes with a loud report when a wheel passes, to attract the Loco Pilot's attention. It is placed label up and fixed by bending its clasps round the railhead.",
      action: "After one explodes: whistle intermittently and slow so as to stop short of any obstruction. After 1.5 km with no further detonator, resume authorised speed and report at the next station.",
      where: "On the rail. On mixed gauge, on the common rail or one rail of each gauge.",
      rule: "GR 3.59, 3.60, 3.78(2)",
      ledger: ["C3-180", "C3-181", "C3-217"], src: SR, conf: "primary",
      unconfirmed: "The ledger gives no size, shape or colour beyond the clasps; drawn as a plain box in cross-section.",
      draw: [{ kind: "track", mode: "clip", cap: "Label up, clasps bent round the railhead" }]
    }),
    h({
      id: "ds-fog", name: "Two detonators in fog", scope: "GR",
      meaning: "In fog, two detonators about 10 m apart are placed at least 270 m outside the signal concerned, to tell the Loco Pilot where it is.",
      action: "Loco Pilot: a detonator explodes, whistle and slow to stop short of any obstruction.",
      where: "At least 270 m outside the signal. The Station Master places them when he cannot see the visibility test object at 180 m or more.",
      rule: "GR 3.61(1)(2)(a)",
      ledger: ["C3-182", "C3-183"], src: SR, conf: "primary",
      draw: [{ kind: "track", mode: "layout", end: "signal", marks: [{ at: 270, n: 2, text: "270 m or more" }], cap: "Distance to scale; the 10 m between the two is widened to show" }]
    }),
    h({
      id: "ds-obstruction", name: "Detonators protecting an obstruction", scope: "GR",
      meaning: "Walk out showing Stop and place one detonator at 400 m and three detonators about 10 m apart at 800 m. On broad gauge those distances are 600 m and 1200 m; on Southern Railway's MG and NG sections, 500 m and 1000 m.",
      action: "If recalled before the obstruction clears, leave the three detonators down and pick up the single one on the way back.",
      where: "On the rails in rear of the obstruction.",
      rule: "GR 3.62(1)(2), Note (i)",
      ledger: ["C3-187", "C3-188", "C3-189"], src: SR, conf: "primary",
      draw: [{ kind: "track", mode: "layout", end: "obstruction", marks: [{ at: 600, n: 1 }, { at: 1200, n: 3 }], cap: "Broad gauge (C3-188); the 10 m spacing is widened to show" }]
    })
  ];

  // Whistle codes and the train's bell codes (Loco Pilot and Guard) are Southern
  // Railway's: GR 4.50 and 4.51 leave them to special instructions, so every code
  // carries the SR scope and says so. The block bell between stations is GR 14.05,
  // a General Rule, and lives in section 3, not here.
  function code(category, id, name, pattern, meaning, ledger, rule, extraWhere) {
    return mk(category)({
      id: id, name: name, scope: "SR", pattern: pattern, meaning: meaning,
      action: "The Loco Pilot sounds it; the Guard and crew read it as the meaning given.",
      where: "Southern Railway's code; GR 4.50 and 4.51 leave whistle codes and the train's bell codes to special instructions, so other zones may differ." + (extraWhere || ""),
      rule: rule, ledger: ledger, src: SR, conf: "primary",
      // No row gives a blast's length, so the bars show order and long against short only.
      unconfirmed: "Bars show the order of the sounds and long against short; no row gives their length in seconds.",
      draw: [{ kind: "timing", pattern: pattern, label: name, cap: pattern }]
    });
  }
  var W = "SR 4.50(i)", WH = "Hand signals and audible";
  var WHISTLE = [
    code(WH, "wh-short", "Whistle: one short", "o", "Leading engine ready to start, or the banker acknowledging; engine ready to leave or go to the loco yard; on the run, assistance not required or the banker acknowledging it has stopped.", ["C4-23", "C4-24"], W + " no. 1"),
    code(WH, "wh-2-short", "Whistle: two short", "o o", "Call for the Guard's signal; signals not exchanged by the Guard or by station staff.", ["C4-25"], W + " no. 2"),
    code(WH, "wh-long-short", "Whistle: one long, one short", "— o", "Guard to release brakes; before starting from a station or mid-section; main line clear after backing into a siding.", ["C4-26"], W + " no. 3"),
    code(WH, "wh-3-short", "Whistle: three short", "o o o", "Guard to apply brakes; train out of control, Guard to assist.", ["C4-27"], W + " no. 4"),
    code(WH, "wh-4-short", "Whistle: four short", "o o o o", "Train cannot proceed (accident, failure, obstruction); protect the train in rear.", ["C4-28"], W + " no. 5"),
    code(WH, "wh-2-long-2-short", "Whistle: two long, two short", "— — o o", "Call the Guard to the engine.", ["C4-29"], W + " no. 6"),
    code(WH, "wh-short-long-short", "Whistle: short, long, short", "o — o", "Token not received or missed; wrong authority to proceed; passing a Stop signal at on on proper authority.", ["C4-30"], W + " no. 7"),
    code(WH, "wh-long", "Whistle: one long", "—", "Vacuum recreated on a ghat, remove sprags; passing an Automatic signal at on; passing an IB signal at on with its telephone out of order; on the run, acknowledging the Guard's signal.", ["C4-31"], W + " no. 8"),
    code(WH, "wh-continuous", "Whistle: long, continuous", "———— (continuous)", "Approaching a tunnel, curve, cutting, poor visibility or accident site; recalling the man protecting the rear; material train ready; running through a station; approaching a Stop signal at on or with signals obscured; detained at a Stop signal.", ["C4-32"], W + " no. 9"),
    code(WH, "wh-train-parting", "Whistle: long, short, long, short", "— o — o", "Train parting; train arriving incomplete.", ["C4-33"], W + " no. 10"),
    code(WH, "wh-alarm-chain", "Whistle: two short, one long", "o o —", "Alarm chain pulled; insufficient vacuum in engine; Guard applies vacuum brake.", ["C4-34"], W + " no. 11"),
    code(WH, "wh-raise-panto", "Whistle: two long (raise pantograph)", "— —", "Raise pantograph. Acknowledged by the other engine.", ["C4-35"], W + " no. 12"),
    code(WH, "wh-lower-panto", "Whistle: long, short, long (lower pantograph)", "— o —", "Lower pantograph. Acknowledged by the other engine.", ["C4-35"], W + " no. 13"),
    code(WH, "wh-defective-signal", "Whistle: long, two short", "— o o", "Signal arm lowered but light out; arm not fully off; defective signal.", ["C4-36"], W + " no. 14"),
    code(WH, "wh-fouling", "Whistle: three long", "— — —", "Fouling mark not cleared.", ["C4-37"], W + " no. 15"),
    code(WH, "wh-frequent-short", "Whistle: short blasts, repeated", "o o o o o …", "Apprehension of danger; danger warning to an approaching train whose path is fouled; working single line during total communication failure or temporary single-line working; moving in the wrong direction or against the established direction in Automatic territory.", ["C4-38"], W + " no. 16"),
    code(WH, "wh-intermittent-long", "Whistle: long blasts, intermittent", "— … — … —", "Approaching a level crossing.", ["C4-39"], W + " no. 17")
  ];
  var BELL = [
    code(WH, "bl-1", "Bell: one ring", "O", "Stop train. The code is acknowledged by repeating it.", ["C4-43", "C4-44"], "SR 4.51(i) no. 1"),
    code(WH, "bl-2", "Bell: two rings", "OO", "Start train.", ["C4-44"], "SR 4.51(i) no. 2"),
    code(WH, "bl-3", "Bell: three rings", "OOO", "Guard required by the Loco Pilot.", ["C4-44"], "SR 4.51(i) no. 3"),
    code(WH, "bl-4", "Bell: four rings", "OOOO", "Protect the train in rear.", ["C4-44"], "SR 4.51(i) no. 4"),
    code(WH, "bl-1-pause-1", "Bell: one, pause, one", "O  O", "Speed restriction over, resume speed.", ["C4-45"], "SR 4.51(i) no. 5"),
    code(WH, "bl-2-pause-2", "Bell: two, pause, two", "OO  OO", "Passing an Automatic signal at on.", ["C4-45"], "SR 4.51(i) no. 6"),
    code(WH, "bl-3-pause-3", "Bell: three, pause, three", "OOO  OOO", "Motorman not to exceed the prescribed speed.", ["C4-45"], "SR 4.51(i) no. 7", " If the bell fails, the same code is sounded on the horn with the matching hand signal (C4-46).")
  ];
  BELL[6].ledger.push("C4-46");

  Rails.data.signs = [].concat(FIXED, MARKERS, BOARDS, OHE, ENGINEERING, HAND, WHISTLE, BELL);
})();
