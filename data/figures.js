/* ============================================================================
   RAILS · DATA · FIGURES
   ----------------------------------------------------------------------------
   The parameters of every drawing placed in a reference section by
   <figure data-draw='{"kind":"…","fig":"<id>"}'> (PLAN-visual.md). A drawing
   stores parameters, never SVG, as the catalogue's entries do, so a fix to a
   renderer in js/draw.js corrects every figure that uses it.

     · rows     the research.md rows the drawing rests on. verify_reference.py
                fails the run unless the figure's caption cites every one, and
                unless every number drawn also appears in that caption.
     · params   what the renderer draws. A label may name a part or repeat a
                figure its caption cites, and nothing else.

   Positions along a strip run 0 to 100 and give order only: no strip is to
   scale, and its caption says so. The coupler bars are the one drawing to
   scale, because every length in them is a row.

   Public namespace: window.Rails.data.figures
   ========================================================================== */
(function () {
  "use strict";

  var OFFICERS = "Departmental officers\nSr DOM, Sr DCM, Sr DEN, Sr DSTE,\nSr DEE, Sr DME, Sr DFM, Sr DPO:\nthey answer to the DRM and to\ntheir department's head at zonal HQ";

  Rails.data.figures = {

    // Page top: the whole system in one picture. Every label is a link to its section.
    "overview": {
      rows: ["OP-10", "OP-11", "OP-12", "OP-13"],
      params: {
        label: "One train approaching a block station, with each part named for the section that explains it: track, signalling, stations, rolling stock, operations and organisation.",
        rows: [{ items: [
          { t: "station", lane: 0, from: 0, to: 100, text: "Organisation: the Railway Board, zones and divisions", short: "Organisation: Board, zones, divisions", href: "#organisation" },
          { t: "station", lane: 1, from: 0, to: 100, text: "Operations: a Controller regulates traffic on the section", short: "Operations: the Controller", href: "#operations" },
          { t: "station", lane: 2, from: 38, to: 84, text: "Stations: the Station Master's limits", href: "#stations" },
          { t: "train", from: 3, to: 19, text: "Rolling stock: loco\nand coaches; the Loco\nPilot drives, the Guard\nis in charge", href: "#rolling-stock" },
          { t: "signal", at: 34, text: "Signalling: signals\ntell the Loco Pilot", href: "#signalling" },
          { t: "signal", at: 44 },
          { t: "points", at: 56 },
          { t: "signal", at: 74 },
          { t: "mark", at: 94, text: "Track: rails,\nsleepers, ballast", href: "#track" }
        ] }]
      }
    },

    // Section 2, Rail, sleepers, fastenings, ballast.
    "track-section": {
      rows: ["T-01", "T-07", "T-11", "T-14", "T-16", "T-17", "T-18"],
      params: {
        label: "A broad-gauge track cross-section: two rails on a concrete sleeper, held by clips, on crushed-stone ballast over the formation, with the gauge, the ballast cushion and the formation width marked. Not to scale.",
        gauge: "1676 mm", rail: "rail: 60 or\n52 kg/m", clip: "Elastic Rail\nClip", sleeper: "PSC\nsleeper",
        ballast: "ballast:\ncrushed stone", cushion: "300 mm", formation: "formation: 7850 mm wide, single line"
      }
    },

    // Section 2, Curves, cant and cant deficiency (PLAN-round2.md B4).
    "track-cant": {
      rows: ["T-42", "T-20"],
      params: {
        label: "A broad-gauge track on a curve, seen end on: the sleeper and both rails tilted so the outer rail stands above the inner rail, whose head is the reference level. The rise between the two is the cant. Not to scale.",
        cant: true, inner: "inner rail:\nreference level", outer: "outer rail:\nraised", cantText: "cant: at most\n185 mm"
      }
    },

    // Section 2, Turnouts (PLAN-round2.md B4), after the figure in IRPWM-2024 para 426.
    "turnout": {
      rows: ["T-43", "T-44", "T-45", "T-46"],
      params: {
        label: "A turnout in plan, the train running left to right and diverging to the right: the switch assembly, where the tongue rail lies against the stock rail; the lead assembly; and the crossing assembly, with the nose of crossing, the wing rails beside it and a check rail inside each outer rail. Not to scale.",
        assemblies: ["switch\nassembly", "lead\nassembly", "crossing\nassembly"],
        stock: "stock rail", tongue: "tongue rail", check: "check rail", wing: "wing rail", nose: "nose of\ncrossing"
      }
    },

    // Section 3, Block sections and Line Clear.
    "block-overlap": {
      rows: ["C8-01", "C8-02", "C8-04"],
      params: {
        label: "Two block stations on double line. A train waits at the station in rear; the station in advance gives Line Clear only while the line is clear up to its first Stop signal and an adequate distance beyond it.",
        rows: [{ items: [
          { t: "station", from: 0, to: 26, text: "Block station in rear" },
          { t: "station", from: 58, to: 100, text: "Block station in advance" },
          { t: "arrow", from: 62, to: 18, text: "Line Clear, given by the station in advance", short: "Line Clear" },
          { t: "train", from: 3, to: 15, text: "waits for\nLine Clear" },
          { t: "signal", at: 62, text: "first Stop\nsignal" },
          { t: "mark", at: 90, text: "clear up\nto here" },
          { t: "span", from: 62, to: 90, text: "adequate distance: at least 400 m two-aspect,\nat least 180 m multiple-aspect", short: "400 m or 180 m" }
        ] }]
      }
    },

    // Section 3, What must be clear before Line Clear.
    "signal-order": {
      rows: ["C8-35", "C8-36", "C3-61"],
      params: {
        label: "A class B double-line station with multiple-aspect signalling, in the train's direction: Distant, Home, Block Section Limit Board, points, Starter, Advanced Starter. The block section ends at the board; the station section runs on to the Advanced Starter.",
        rows: [{ items: [
          { t: "train", from: 0, to: 8 },
          { t: "signal", at: 14, text: "Distant" },
          { t: "signal", at: 30, text: "Home" },
          { t: "board", at: 42, text: "BSLB" },
          { t: "points", at: 52, text: "points" },
          { t: "signal", at: 68, text: "Starter" },
          { t: "signal", at: 86, text: "Advanced Starter:\nthe Last Stop signal" },
          { t: "span", from: 0, to: 42, open: "start", text: "block section: ends at the BSLB", short: "block section" },
          { t: "span", from: 42, to: 86, text: "station section: runs on to the Advanced Starter", short: "station section" }
        ] }]
      }
    },

    // Section 3, Automatic block. The only strip that lights aspects.
    "auto-aspects": {
      rows: ["C9-37", "C9-39"],
      params: {
        label: "Signals behind a train in automatic block territory. Three-aspect: red, yellow, then green further back. Four-aspect: red, single yellow, double yellow, then green.",
        rows: [
          { title: "Three-aspect", items: [
            { t: "signal", at: 8, lit: ["G"], text: "green" },
            { t: "signal", at: 28, lit: ["G"], text: "green" },
            { t: "signal", at: 48, lit: ["Y"], text: "yellow" },
            { t: "signal", at: 68, lit: ["R"], text: "red" },
            { t: "train", from: 76, to: 94, text: "train" }
          ] },
          { title: "Four-aspect", items: [
            { t: "signal", at: 8, lit: ["G"], text: "green" },
            { t: "signal", at: 28, lit: ["Y", "Y"], text: "double yellow" },
            { t: "signal", at: 48, lit: ["Y"], text: "single yellow" },
            { t: "signal", at: 68, lit: ["R"], text: "red" },
            { t: "train", from: 76, to: 94, text: "train" }
          ] }
        ]
      }
    },

    // Section 4, Block stations, non-block stations and their classes.
    "station-classes": {
      rows: ["ST-03", "ST-04", "ST-05"],
      params: {
        label: "What each class of block station needs before it gives Line Clear. Class A: the line clear at least 400 metres beyond the Home or up to the Starter. Class B: Line Clear may be given before the line inside the station is cleared. Class C: the last train complete and at least 400 metres beyond the Home.",
        rows: [
          { title: "Class A", items: [
            { t: "signal", at: 22, text: "Home" },
            { t: "signal", at: 66, text: "Starter" },
            { t: "span", from: 22, to: 66, text: "clear for at least 400 m beyond the Home,\nor up to the Starter", short: "400 m, or to the Starter" }
          ] },
          { title: "Class B", items: [
            { t: "signal", at: 22, text: "Home" },
            { t: "train", from: 36, to: 52, text: "line not yet cleared:\nLine Clear may still be given" },
            { t: "signal", at: 66, text: "Starter" }
          ] },
          { title: "Class C, a block hut", items: [
            { t: "signal", at: 22, text: "Home" },
            { t: "train", from: 66, to: 86, text: "the last train, complete\nand still running" },
            { t: "span", from: 22, to: 66, text: "the whole train at least 400 m beyond the Home", short: "at least 400 m" }
          ] }
        ]
      }
    },

    // Section 5, Locomotive class codes.
    "loco-code": {
      rows: ["L-01", "L-02", "L-03", "L-04", "L-05", "L-06"],
      params: {
        label: "The class code WAG-12B split into its parts: W broad gauge, A AC electric, G goods, 12 the series, B the subtype.",
        parts: [
          { s: "W", text: "gauge:\nbroad" }, { s: "A", text: "traction:\nAC electric" }, { s: "G", text: "duty:\ngoods" },
          { s: "-" }, { s: "12", text: "series:\nthe model" }, { s: "B", text: "subtype:\na variation" }
        ]
      }
    },

    // Section 5, How long a coach is. The only drawing to scale.
    "coach-lengths": {
      rows: ["RS-40", "RS-41", "RS-43", "RS-44"],
      params: {
        label: "Coupler projections drawn to one scale: LHB 230, Vande Bharat 450, ICF 480 and EMU side buffers 560 millimetres. An LHB coach to another scale: a 23,540 millimetre body and two 230 millimetre couplers make 24,000 millimetres, the RDSO limit.",
        groups: [
          { title: "Coupler projection, to one scale", unit: "mm", bars: [
            { text: "LHB centre buffer coupler", value: 230 },
            { text: "Vande Bharat coupler (SPC)", value: 450 },
            { text: "ICF centre buffer coupler", value: 480 },
            { text: "EMU, MEMU, DMU side buffers", value: 560 }
          ] },
          { title: "An LHB coach, to another", unit: "mm", body: "23,540 mm body\n+ two 230 mm couplers",
            stack: [{ value: 230 }, { value: 23540 }, { value: 230 }],
            limit: { value: 24000, text: "24,000 mm:\nRDSO's limit" } }
        ]
      }
    },

    // Section 6, Who is in charge of a train.
    "crew": {
      rows: ["OP-10", "OP-11", "OP-12", "OP-13", "OP-14", "C3-228", "C17-05"],
      params: {
        label: "Who obeys whom about one train: the Assistant Loco Pilot obeys the Loco Pilot, who obeys the Guard on starting, stopping and moving and the Station Master's orders. The Controller and the Traction Power Controller stand apart.",
        rows: [
          [ { id: "guard", text: "Guard\nin charge of\nthe train" }, { id: "ctl", text: "Controller\nregulates traffic\non a section" },
            { id: "tpc", text: "Traction Power\nController\ncontrols traction power" }, { id: "sm", text: "Station Master\ntraffic within\nstation limits" } ],
          [ { id: "lp", text: "Loco Pilot\ndrives the train" } ],
          [ { id: "alp", text: "Assistant Loco Pilot\ncalls out each aspect" } ]
        ],
        // On a phone the two boxes with no lines go first, so the Guard and the
        // Station Master share the row just above the Loco Pilot.
        narrowRows: [
          [ { id: "ctl", text: "Controller\nregulates traffic\non a section" }, { id: "tpc", text: "Traction Power\nController\ncontrols traction power" } ],
          [ { id: "guard", text: "Guard\nin charge of\nthe train" }, { id: "sm", text: "Station Master\ntraffic within\nstation limits" } ],
          [ { id: "lp", text: "Loco Pilot\ndrives the train" } ],
          [ { id: "alp", text: "Assistant Loco Pilot\ncalls out each aspect" } ]
        ],
        edges: [
          { from: "lp", to: "guard", text: "obeys on starting,\nstopping, moving", short: "obeys", lx: -8, anchor: "end" },
          { from: "lp", to: "sm", text: "obeys orders", short: "obeys" },
          { from: "alp", to: "lp", text: "obeys" }
        ]
      }
    },

    // Section 7, Who runs a division.
    "division": {
      rows: ["O6-02", "O6-31", "O6-40", "O6-41", "O6-70", "O6-86"],
      params: {
        label: "How a division is run: zonal General Managers report to the Railway Board; departmental officers answer to the Divisional Railway Manager and to their department's head at the zone. The Commission of Railway Safety sits apart, under the Ministry of Civil Aviation.",
        rows: [
          [ { id: "civ", text: "Ministry of Civil Aviation" }, { id: "board", text: "Railway Board\nChairman & CEO, four Members" } ],
          [ { id: "crs", text: "Commission of Railway Safety" }, { id: "zone", text: "Zone\nGeneral Manager, and each\ndepartment's head at zonal HQ" } ],
          [ { id: "drm", text: "Division\nDRM, the overall in-charge" } ],
          [ { id: "off", text: OFFICERS } ]
        ],
        // A line from the officers to the zone would cross the Division box, so the
        // matrix is said in the officers' box instead of drawn.
        narrowRows: [
          [ { id: "civ", text: "Ministry of Civil Aviation" } ], [ { id: "crs", text: "Commission of Railway Safety" } ],
          [ { id: "board", text: "Railway Board\nChairman & CEO, four Members" } ],
          [ { id: "zone", text: "Zone\nGeneral Manager, and each\ndepartment's head at zonal HQ" } ],
          [ { id: "drm", text: "Division\nDRM, the overall in-charge" } ],
          [ { id: "off", text: OFFICERS } ]
        ],
        edges: [
          { from: "crs", to: "civ", text: "works under" },
          { from: "zone", to: "board", text: "General Managers\nreport to the Board", short: "report to" },
          { from: "off", to: "drm", text: "answer to the DRM" }
        ]
      }
    },

    /* ---- Placement strips (PLAN-signals.md B3) ------------------------------
       One per signal a train meets by position rather than by look. Each is a
       catalogue entry's drawing too (data/signs.js), so section 3 and the
       catalogue show the same strip. `focus` marks the signal the strip is about;
       the station around it is the rules' class B double-line drawing (C8-36)
       wherever a row puts the signal there. Not to scale, like every strip. */
    "place-outer": {
      rows: ["C3-57", "C3-121"],
      params: {
        label: "A class B double-line station with two-aspect signals, in the train's direction: Outer, Home, points, Starter. The Outer is marked.",
        rows: [{ items: [
          { t: "train", from: 0, to: 10 },
          { t: "signal", at: 24, text: "Outer: the\nFirst Stop signal", focus: true },
          { t: "signal", at: 50, text: "Home" },
          { t: "points", at: 62, text: "points" },
          { t: "signal", at: 86, text: "Starter" }
        ] }]
      }
    },
    "place-home": {
      rows: ["C8-36", "C3-58"],
      params: {
        label: "A class B double-line station with multiple-aspect signals: Distant, Home, Block Section Limit Board, points, Starter, Advanced Starter. The Home is marked.",
        rows: [{ items: [
          { t: "signal", at: 8, text: "Distant" },
          { t: "signal", at: 28, text: "Home: outside\nall connections", focus: true },
          { t: "board", at: 44, text: "BSLB" },
          { t: "points", at: 54, text: "points" },
          { t: "signal", at: 70, text: "Starter" },
          { t: "signal", at: 90, text: "Advanced\nStarter" }
        ] }]
      }
    },
    "place-routing": {
      rows: ["C3-59"],
      params: {
        label: "An approach with diverging routes: Home, Routing signal, the diverging points, Starter. The Routing signal is marked; its place between the Home and the points is inferred from its purpose.",
        rows: [{ items: [
          { t: "train", from: 0, to: 10 },
          { t: "signal", at: 22, text: "Home" },
          { t: "signal", at: 46, text: "Routing\nsignal", focus: true },
          { t: "points", at: 60, text: "diverging\npoints" },
          { t: "signal", at: 86, text: "Starter" }
        ] }]
      }
    },
    "place-starter": {
      rows: ["C3-61", "C3-63"],
      params: {
        label: "A station with a Starter and an Advanced Starter: Home, points, Starter, facing points, Advanced Starter. The Starter is marked.",
        rows: [{ items: [
          { t: "signal", at: 8, text: "Home" },
          { t: "points", at: 22, text: "points" },
          { t: "signal", at: 46, text: "Starter: protects\nthe facing points", focus: true },
          { t: "points", at: 62, text: "facing\npoints" },
          { t: "signal", at: 88, text: "Advanced\nStarter" }
        ] }]
      }
    },
    "place-intermediate-starter": {
      rows: ["C3-236", "C3-238", "C3-239"],
      params: {
        label: "A station with three starting signals: Home, points, Starter, Intermediate Starter, Advanced Starter. The Intermediate Starter is marked.",
        rows: [{ items: [
          { t: "signal", at: 6, text: "Home" },
          { t: "points", at: 18, text: "points" },
          { t: "signal", at: 40, text: "Starter" },
          { t: "signal", at: 64, text: "Intermediate\nStarter", focus: true },
          { t: "signal", at: 90, text: "Advanced\nStarter" }
        ] }]
      }
    },
    "place-advanced-starter": {
      rows: ["C8-36", "C3-61", "C3-62"],
      params: {
        label: "The class B double-line station again, with the Advanced Starter marked: the outermost starting signal and the Last Stop signal.",
        rows: [{ items: [
          { t: "signal", at: 8, text: "Distant" },
          { t: "signal", at: 26, text: "Home" },
          { t: "board", at: 40, text: "BSLB" },
          { t: "points", at: 50, text: "points" },
          { t: "signal", at: 66, text: "Starter" },
          { t: "signal", at: 88, text: "Advanced Starter:\nthe Last Stop signal", focus: true }
        ] }]
      }
    },
    "place-last-stop": {
      rows: ["C3-61", "C3-62"],
      params: {
        label: "Which signal is the Last Stop signal: the Starter where it is the only starting signal, the Advanced Starter where there are more.",
        rows: [
          { title: "One starting signal", items: [
            { t: "signal", at: 14, text: "Home" },
            { t: "points", at: 34, text: "points" },
            { t: "signal", at: 72, text: "Starter: the\nLast Stop signal", focus: true }
          ] },
          { title: "More than one", items: [
            { t: "signal", at: 10, text: "Home" },
            { t: "points", at: 26, text: "points" },
            { t: "signal", at: 50, text: "Starter" },
            { t: "signal", at: 82, text: "Advanced Starter:\nthe Last Stop signal", focus: true }
          ] }
        ]
      }
    },
    "place-ib": {
      rows: ["C3-66", "C3-148"],
      params: {
        label: "A block section split by an Intermediate Block Post: the rear station's Last Stop signal, the IB signal, the Home of the station ahead. The IB signal is marked.",
        rows: [{ items: [
          { t: "station", from: 0, to: 18, text: "station\nin rear", short: "rear" },
          { t: "signal", at: 16, text: "Last Stop" },
          { t: "signal", at: 52, text: "IB signal: the\nIB post's Home", focus: true },
          { t: "signal", at: 84, text: "Home" },
          { t: "station", from: 82, to: 100, text: "station\nahead", short: "ahead" },
          { t: "span", from: 16, to: 52, text: "first half", short: "first half" },
          { t: "span", from: 52, to: 84, text: "second half", short: "second half" }
        ] }]
      }
    },
    "place-gate-stop": {
      rows: ["C3-130", "C3-131"],
      params: {
        label: "A level crossing gate between stations, protected by a Gate Stop signal at an adequate distance. The Gate Stop signal is marked.",
        rows: [{ items: [
          { t: "train", from: 0, to: 12 },
          { t: "signal", at: 40, text: "Gate Stop signal", focus: true },
          { t: "mark", at: 74, text: "level crossing gate" }
        ] }]
      }
    },
    "place-automatic": {
      rows: ["C9-02", "C9-03"],
      params: {
        label: "Automatic block between two stations: Automatic signals divide the line into sections, each from one Stop signal to the next. One Automatic signal is marked.",
        rows: [{ items: [
          { t: "station", from: 0, to: 14, text: "station", short: "station" },
          { t: "signal", at: 28, text: "Automatic" },
          { t: "signal", at: 50, text: "Automatic", focus: true },
          { t: "signal", at: 72, text: "Automatic" },
          { t: "station", from: 86, to: 100, text: "station", short: "station" },
          { t: "span", from: 50, to: 72, text: "one section", short: "section" }
        ] }]
      }
    },
    "place-semi-automatic": {
      rows: ["C9-07", "C3-69"],
      params: {
        label: "Automatic block between two stations, where the rear station's Advanced Starter and the next station's Home carry A markers: the Semi-Automatic signals, marked.",
        rows: [{ items: [
          { t: "station", from: 0, to: 16, text: "station\nin rear", short: "rear" },
          { t: "signal", at: 14, text: "Advanced Starter:\nSemi-Automatic", focus: true },
          { t: "signal", at: 40, text: "Automatic" },
          { t: "signal", at: 60, text: "Automatic" },
          { t: "signal", at: 86, text: "Home:\nSemi-Automatic", focus: true },
          { t: "station", from: 84, to: 100, text: "station\nahead", short: "ahead" }
        ] }]
      }
    },
    "place-mod-semi-automatic": {
      rows: ["C9-06", "C9-07"],
      params: {
        label: "Automatic block between two stations, with one mid-section signal converted to a Modified Semi-Automatic, controlled by the Station Master ahead. It is marked.",
        rows: [{ items: [
          { t: "station", from: 0, to: 14, text: "station\nin rear", short: "rear" },
          { t: "signal", at: 12, text: "Advanced\nStarter" },
          { t: "signal", at: 34, text: "Automatic" },
          { t: "signal", at: 58, text: "Modified\nSemi-Automatic", focus: true },
          { t: "signal", at: 86, text: "Home" },
          { t: "station", from: 84, to: 100, text: "station\nahead", short: "ahead" }
        ] }]
      }
    },

    /* ---- Route sequences (PLAN-signals.md B5) --------------------------------
       What each signal shows, route by route, from South Central's SR 3.07.1
       tables. A dark housing is a signal the table leaves blank for that route.
       `ri` is the Home's route indicator. Lamp colours are lit as the table
       says; the lamp layout is the strip's usual stack, not the real head. */
    "seq-scr-single": {
      rows: ["C3-250"],
      params: {
        label: "South Central Railway, single-Distant territory: what the Distant, Home, Starter and Advanced Starter show for each of five routes.",
        rows: [
          { title: "Stop at the Home", items: [
            { t: "signal", at: 8, lit: ["Y"], text: "Distant" },
            { t: "signal", at: 32, lit: ["R"], text: "Home" },
            { t: "signal", at: 60, text: "Starter" },
            { t: "signal", at: 88, text: "Advanced\nStarter" }
          ] },
          { title: "Stop at the main-line Starter", items: [
            { t: "signal", at: 8, lit: ["Y", "Y"], text: "Distant" },
            { t: "signal", at: 32, lit: ["Y"], text: "Home" },
            { t: "signal", at: 60, lit: ["R"], text: "main\nStarter" },
            { t: "signal", at: 88, text: "Advanced\nStarter" }
          ] },
          { title: "Stop at the loop Starter", items: [
            { t: "signal", at: 8, lit: ["Y", "Y"], text: "Distant" },
            { t: "signal", at: 32, lit: ["Y"], ri: true, text: "Home, route\nindicator lit" },
            { t: "signal", at: 60, lit: ["R"], text: "loop\nStarter" },
            { t: "signal", at: 88, text: "Advanced\nStarter" }
          ] },
          { title: "Run through the loop", items: [
            { t: "signal", at: 8, lit: ["Y", "Y"], text: "Distant" },
            { t: "signal", at: 32, lit: ["Y"], ri: true, text: "Home, route\nindicator lit" },
            { t: "signal", at: 60, lit: ["Y"], text: "loop\nStarter" },
            { t: "signal", at: 88, lit: ["G"], text: "Advanced\nStarter" }
          ] },
          { title: "Run through on the main line", items: [
            { t: "signal", at: 8, lit: ["G"], text: "Distant" },
            { t: "signal", at: 32, lit: ["G"], text: "Home" },
            { t: "signal", at: 60, lit: ["G"], text: "main\nStarter" },
            { t: "signal", at: 88, lit: ["G"], text: "Advanced\nStarter" }
          ] }
        ]
      }
    },
    "seq-scr-double": {
      rows: ["C3-251", "C3-252"],
      params: {
        label: "South Central Railway, Double-Distant territory: what the Distant, Inner Distant, Home, Starter and Advanced Starter show for each of five routes.",
        rows: [
          { title: "Stop at the Home", items: [
            { t: "signal", at: 6, lit: ["Y", "Y"], text: "Distant" },
            { t: "signal", at: 26, lit: ["Y"], text: "Inner\nDistant" },
            { t: "signal", at: 46, lit: ["R"], text: "Home" },
            { t: "signal", at: 68, text: "Starter" },
            { t: "signal", at: 90, text: "Advanced\nStarter" }
          ] },
          { title: "Stop at the main-line Starter", items: [
            { t: "signal", at: 6, lit: ["G"], text: "Distant" },
            { t: "signal", at: 26, lit: ["Y", "Y"], text: "Inner\nDistant" },
            { t: "signal", at: 46, lit: ["Y"], text: "Home" },
            { t: "signal", at: 68, lit: ["R"], text: "main\nStarter" },
            { t: "signal", at: 90, text: "Advanced\nStarter" }
          ] },
          { title: "Run through on the main line", items: [
            { t: "signal", at: 6, lit: ["G"], text: "Distant" },
            { t: "signal", at: 26, lit: ["G"], text: "Inner\nDistant" },
            { t: "signal", at: 46, lit: ["G"], text: "Home" },
            { t: "signal", at: 68, lit: ["G"], text: "main\nStarter" },
            { t: "signal", at: 90, lit: ["G"], text: "Advanced\nStarter" }
          ] },
          { title: "Stop at the loop Starter", items: [
            { t: "signal", at: 6, lit: ["Y", "Y"], text: "Distant" },
            { t: "signal", at: 26, lit: ["Y", "Y"], text: "Inner\nDistant" },
            { t: "signal", at: 46, lit: ["Y"], ri: true, text: "Home, route\nindicator lit" },
            { t: "signal", at: 68, lit: ["R"], text: "loop\nStarter" },
            { t: "signal", at: 90, text: "Advanced\nStarter" }
          ] },
          { title: "Run through the loop", items: [
            { t: "signal", at: 6, lit: ["Y", "Y"], text: "Distant" },
            { t: "signal", at: 26, lit: ["Y", "Y"], text: "Inner\nDistant" },
            { t: "signal", at: 46, lit: ["Y"], ri: true, text: "Home, route\nindicator lit" },
            { t: "signal", at: 68, lit: ["Y"], text: "loop\nStarter" },
            { t: "signal", at: 90, lit: ["G"], text: "Advanced\nStarter" }
          ] }
        ]
      }
    }
  };

  /* ---- drill cards (PLAN-visual.md's drawings, drilled by js/quiz.js) -------
     Each card asks about one drawing. `show: "letters"` draws it with each
     label swapped for a letter (A first along the track) and the ranges
     blanked; the right answer is the letter of `target`, and the other choices
     are the other letters on the same row. Any other card asks `q` with
     `answer` and three `others`, each a real name or figure from the page,
     never an invented one. Every reveal shows the full drawing, `why` and the
     card's rows; `conf: "secondary"` adds the gold tag. Ids start "fig-",
     which no sign uses, so a card's record sits in rails.v1 beside the signs'. */
  Rails.data.drill = [
    { id: "fig-cant-rail", fig: "track-cant",
      q: "On a curve, which rail is raised to give the track its cant?",
      answer: "the outer rail", others: ["the inner rail", "the check rail", "the stock rail"],
      why: "The inner rail of a curve is the reference level; the super-elevation is provided by raising the outer rail.",
      rows: ["T-42"] },
    { id: "fig-cant-turnouts", fig: "track-cant",
      q: "What is the most design cant allowed on any track with turnouts?",
      answer: "140 mm", others: ["185 mm", "165 mm", "75 mm"],
      why: "Design cant is capped at 185 mm on Group A and B routes, 165 mm on other routes and 140 mm on any track with turnouts.",
      rows: ["T-20"] },
    { id: "fig-turnout-order", fig: "turnout",
      q: "A train enters a turnout at the toe of the switch. Which sub-assembly does it meet second?",
      answer: "the lead assembly", others: ["the switch assembly", "the crossing assembly", "the turn-in curve"],
      why: "A turnout is a switch assembly, a lead assembly and a crossing assembly, in that order; the lead curve usually begins at the toe of the curved switch and runs to the toe of the crossing.",
      rows: ["T-43", "T-44"] },
    { id: "fig-turnout-tongue", fig: "turnout",
      q: "In the switch, which rail houses against the stock rail?",
      answer: "the tongue rail", others: ["the check rail", "the wing rail", "the nose of crossing"],
      why: "The tongue rail houses against the stock rail; one that does not house properly, leaving a gap of 5 mm or more at its toe, counts as worn or damaged.",
      rows: ["T-45"] },
    { id: "fig-turnout-check", fig: "turnout",
      q: "Too much clearance at the check rail can damage which part of the crossing?",
      answer: "the nose of crossing", others: ["the tongue rail", "the stock rail", "the wing rail"],
      why: "Damage to the nose of crossing may come from tight gauge or from excessive clearance at the check rail, which is kept between 41 and 45 mm on a fan-shaped turnout.",
      rows: ["T-46"] },
    { id: "fig-order-last", fig: "signal-order", show: "letters", target: "Advanced Starter:\nthe Last Stop signal",
      q: "A class B station on double line, train running left to right. Which letter is the Last Stop signal?",
      why: "With more than one starting signal, the outermost, the Advanced Starter, is the Last Stop signal: the limit no train may pass without the authority to proceed.",
      rows: ["C3-61", "C3-62"] },
    { id: "fig-order-bslb", fig: "signal-order", show: "letters", target: "BSLB",
      q: "On this class B station, which letter is the board at which the block section ends?",
      why: "On the line drawn with a Block Section Limit Board, the block section ends at the BSLB and the station section runs on to the Advanced Starter.",
      rows: ["C8-36"] },
    { id: "fig-order-first", fig: "signal-order", show: "letters", target: "Distant",
      q: "Which letter is the first signal a train meets on its way into this station?",
      why: "In the train's direction the rules' drawing puts the Distant, then the Home, the BSLB, the points, the Starter and the Advanced Starter.",
      rows: ["C8-36"] },
    { id: "fig-overlap-end", fig: "block-overlap", show: "letters", target: "clear up\nto here",
      q: "The station in advance gives Line Clear only while the line is clear up to its first Stop signal and an adequate distance beyond. Which letter marks the end of that distance?",
      why: "Line Clear needs the line clear up to the first Stop signal of the station giving it and for an adequate distance beyond.",
      rows: ["C8-02"] },
    { id: "fig-overlap-ma", fig: "block-overlap", show: "letters",
      q: "With multiple-aspect signalling, how long is that adequate distance beyond the first Stop signal, at least?",
      answer: "180 m", others: ["400 m", "120 m", "2000 m"],
      why: "At least 400 m with two-aspect signalling and at least 180 m with multiple-aspect or modified lower-quadrant signalling, unless approved special instructions say otherwise.",
      rows: ["C8-04"] },
    { id: "fig-auto-yy", fig: "auto-aspects", show: "letters", letterSkip: ["train"], row: 1, unlit: true, target: "double yellow",
      q: "Four-aspect automatic block. The train has just passed signal D. Which signal shows double yellow?",
      why: "Behind a train in four-aspect territory the signals run red, single yellow, double yellow, then green: D red, C single yellow, B double yellow.",
      rows: ["C9-39"] },
    { id: "fig-auto-y", fig: "auto-aspects", show: "letters", letterSkip: ["train"], row: 0, unlit: true, target: "yellow",
      q: "Three-aspect automatic block. The train has just passed signal D. Which signal shows yellow?",
      why: "Behind a train in three-aspect territory the signal just passed is red, the one before it yellow, and every one further back green.",
      rows: ["C9-37"] },
    { id: "fig-class-b", fig: "station-classes",
      q: "Which class of station may give Line Clear before the line has been cleared for the train within the station section?",
      answer: "Class B", others: ["Class A", "Class C", "Class D"],
      why: "Class B may give Line Clear before the line is cleared within the station section; class A needs the line clear 400 m beyond the Home or up to the Starter; class D is a non-block station.",
      rows: ["ST-04", "ST-03", "ST-06"] },
    { id: "fig-class-c", fig: "station-classes",
      q: "A block hut, class C, may give Line Clear only once the whole of the last train has passed complete how far beyond the Home?",
      answer: "at least 400 m", others: ["at least 180 m", "at least 120 m", "at least 2000 m"],
      why: "Class C: the whole of the last train has passed complete at least 400 m beyond the Home signal and is continuing its journey.",
      rows: ["ST-05"] },
    { id: "fig-track-cushion", fig: "track-section",
      q: "What is the least ballast cushion under the sleeper at the rail seat for a track renewal?",
      answer: "300 mm", others: ["350 mm", "250 mm", "150 mm"],
      why: "300 mm for track renewals (350 mm where possible), 350 mm for doubling, gauge conversion and new lines, 250 mm for loops other than passenger running loops; clean cushion never below 150 mm.",
      rows: ["T-17"] },
    { id: "fig-track-formation", fig: "track-section",
      q: "How wide is the formation for a new single line on straight track, at least?",
      answer: "7850 mm", others: ["13160 mm", "1676 mm", "300 mm"],
      why: "7850 mm for a single line and 13160 mm for a double line, on straight track, for new works.",
      rows: ["T-18"] },
    { id: "fig-code-duty", fig: "loco-code",
      q: "Read WDM-3A the way the drawing reads WAG-12B. What does the M stand for?",
      answer: "mixed traffic", others: ["goods", "passenger", "shunting"],
      why: "The third letter gives the duty: M mixed traffic, P passenger, G goods, S shunting.",
      rows: ["L-04"], conf: "secondary" },
    { id: "fig-coupler-lhb", fig: "coach-lengths",
      q: "How far does an LHB coach's centre buffer coupler project from the end of the coach?",
      answer: "230 mm", others: ["450 mm", "480 mm", "560 mm"],
      why: "LHB 230 mm; the Vande Bharat coupler 450 mm; an ICF coach's centre buffer coupler 480 mm; EMU, MEMU and DMU side buffers 560 mm.",
      rows: ["RS-41"] },
    { id: "fig-crew-guard", fig: "crew",
      q: "Once the engine is attached, whom does the Loco Pilot obey on starting, stopping and moving the train?",
      answer: "the Guard", others: ["the Controller", "the Traction Power Controller", "the Assistant Loco Pilot"],
      why: "After the engine is attached, the Loco Pilot obeys the Guard on starting, stopping and moving the train for traffic purposes, and the Station Master's orders.",
      rows: ["OP-14"] },
    { id: "fig-crew-alp", fig: "crew",
      q: "Besides the Loco Pilot, who calls out each signal's aspect as soon as it is visible?",
      answer: "the Assistant Loco Pilot", others: ["the Guard", "the Station Master", "the Controller"],
      why: "The Loco Pilot and the Assistant Loco Pilot identify each signal as soon as it is visible and call its aspect out to each other.",
      rows: ["C3-228"] },
    { id: "fig-div-crs", fig: "division",
      q: "The Commission of Railway Safety works under which body?",
      answer: "the Ministry of Civil Aviation", others: ["the Railway Board", "the zone's General Manager", "the Divisional Railway Manager"],
      why: "The Commission of Railway Safety works under the Ministry of Civil Aviation.",
      rows: ["O6-70"] },
    { id: "fig-div-drm", fig: "division",
      q: "Who is the overall in-charge of a division?",
      answer: "the Divisional Railway Manager", others: ["the General Manager", "the Senior Divisional Operations Manager", "the Railway Board"],
      why: "The DRM is the overall in-charge of the division; departmental officers answer to the DRM and to their department's head at zonal headquarters.",
      rows: ["O6-40", "O6-31"], conf: "secondary" }
  ];
})();
