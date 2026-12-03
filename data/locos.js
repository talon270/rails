/* ============================================================================
   RAILS · DATA · LOCOS
   ----------------------------------------------------------------------------
   What js/decoder.js reads:

     · SCHEME    the letters of a class code: gauge, traction, duty
     · CLASSES   15 known classes, each spec line carrying its own src and conf
     · ROSTER    every class in Wikipedia's "Locomotives of India" tables (84),
                 the standard steam classes it lists (52) and the classes it
                 names only in prose (3), each row naming its research.md row;
                 js/rosters.js draws them and js/decoder.js looks codes up in them
     · SOURCES   registered into Rails.data.sources if that table lacks them

   Every line here is `secondary`: read on 2026-10-29 from IRFCA (the scheme) and
   from the infobox of each class's Wikipedia article (the specs). None was
   checked against an RDSO or builder datasheet, so the page renders all of it
   with the gold tag. Where a source page disagrees with itself the line says so.

   Public namespace: window.Rails.data.locos
   ========================================================================== */
(function () {
  "use strict";

  var SCHEME_SRC = "IRFCA-LOCO";

  // Deliberately no web addresses: shipped files are grepped for them, and the
  // title plus read date is enough to find each page again.
  var sources = {};
  sources[SCHEME_SRC] = {
    title: "IRFCA, Indian Railways FAQ: Locomotives, classification scheme. Read 2026-10-29.",
    conf: "secondary"
  };

  // Lengths were read later, for games/cabin, from the same infoboxes; they keep
  // their own source id so each spec line says when it was read.
  var LEN_SRC = "WP-LENGTHS";
  sources[LEN_SRC] = {
    title: "Wikipedia infoboxes of the WAP-7, WAG-9, WAP-5 and WAP-4, dimensions only. Read 2026-11-15 for games/cabin (its traffic-pool.md rows P-205, P-206) and not re-opened here.",
    conf: "secondary",
    year: "read 2026"
  };

  function wp(cls) { return "WP-" + cls; }
  function addWp(cls) {
    sources[wp(cls)] = {
      title: "Wikipedia, \"Indian locomotive class " + cls + "\", infobox and specifications. Read 2026-10-29.",
      conf: "secondary"
    };
  }

  // Each row: code, the article id (WAG-12B is read from the WAG-12 article), the
  // nominal horsepower used only to test the diesel digit rule (null where the
  // rule does not apply), and the spec lines. Power is the continuous rating where
  // the article gives one, and every row says which rating it is.
  var raw = [
    { code: "WAP-4", art: "WAP-4", hp: null, specs: [
      ["Power", "5,050 hp (3,766 kW), continuous"],
      ["Top speed", "140 km/h"],
      ["Wheels", "Co′Co′ (UIC)"],
      ["Builder", "Chittaranjan Locomotive Works"],
      ["Length", "18.794 m", LEN_SRC]
    ]},
    { code: "WAP-5", art: "WAP-5", hp: null, specs: [
      ["Power", "6,000 hp (4,474 kW)"],
      ["Top speed", "160 km/h operational; 184 km/h reached on trials"],
      ["Wheels", "Bo′Bo′ (UIC)"],
      ["Builder", "Chittaranjan Locomotive Works; Adtranz (Switzerland) supplied the first ten"],
      ["Length", "18,162 mm over buffers", LEN_SRC]
    ]},
    { code: "WAP-7", art: "WAP-7", hp: null, specs: [
      ["Power", "6,120 hp (4,564 kW) continuous; 6,350 hp (4,740 kW) maximum"],
      ["Top speed", "140 km/h (WAP-7); 160 km/h (WAP-7HS)"],
      ["Wheels", "Co-Co"],
      ["Builder", "Chittaranjan, Banaras and Patiala Locomotive Works"],
      ["Length", "20,562 mm over beams", LEN_SRC]
    ]},
    { code: "WAG-5", art: "WAG-5", hp: null, specs: [
      ["Power", "3,850 hp (2,870 kW), continuous"],
      ["Top speed", "Not stated: the article lists 105, 100 and 80 km/h without saying which is service"],
      ["Wheels", "Co′Co′ (UIC)"],
      ["Builder", "Chittaranjan Locomotive Works; BHEL"]
    ]},
    { code: "WAG-7", art: "WAG-7", hp: null, specs: [
      ["Power", "5,000 hp (3,730 kW) continuous; 5,350 hp (3,990 kW) maximum"],
      ["Top speed", "105 km/h"],
      ["Wheels", "Co′Co′ (UIC)"],
      ["Builder", "Chittaranjan Locomotive Works; BHEL"]
    ]},
    { code: "WAG-9", art: "WAG-9", hp: null, specs: [
      ["Power", "6,120 hp (4,564 kW) for the original; the WAG-9HH variant is 9,000 hp"],
      ["Top speed", "100 km/h"],
      ["Wheels", "Co′Co′ (UIC)"],
      ["Builder", "Chittaranjan, Banaras and Patiala Locomotive Works; BHEL"],
      ["Length", "20.562 m", LEN_SRC]
    ]},
    { code: "WAG-12B", art: "WAG-12", hp: null, specs: [
      ["Power", "12,000 hp, continuous. The article also prints 9,000 kW, but 12,000 hp is 8,948 kW, so its two figures disagree slightly"],
      ["Top speed", "120 km/h"],
      ["Wheels", "Bo′Bo′+Bo′Bo′ (UIC), two units in one body"],
      ["Builder", "ELF Madhepura"]
    ]},
    { code: "WAM-4", art: "WAM-4", hp: null, specs: [
      ["Power", "3,640 hp (2,710 kW)"],
      ["Top speed", "120 km/h"],
      ["Wheels", "Co′Co′ (UIC)"],
      ["Builder", "Chittaranjan Locomotive Works"]
    ]},
    { code: "WCAM-3", art: "WCAM-3", hp: null, specs: [
      ["Power", "5,000 hp (3,700 kW) on AC, 4,600 hp (3,400 kW) on DC, continuous; 5,350 hp maximum on AC"],
      ["Top speed", "105 km/h in the infobox; the article's own specifications table says 130 km/h on AC"],
      ["Wheels", "Co′Co′ (UIC)"],
      ["Builder", "BHEL"]
    ]},
    { code: "WDM-2", art: "WDM-2", hp: 2600, specs: [
      ["Power", "2,600 hp (1,900 kW) maximum; 2,430 hp (1,810 kW) site rated"],
      ["Top speed", "120 km/h"],
      ["Wheels", "Co′Co′ (UIC)"],
      ["Builder", "Alco; Banaras Locomotive Works"]
    ]},
    { code: "WDM-3A", art: "WDM-3A", hp: 3100, specs: [
      ["Power", "3,100 hp (2,300 kW) on earlier units; 3,300 hp (2,500 kW) as rebuilt"],
      ["Top speed", "120 km/h"],
      ["Wheels", "Co′Co′ (UIC)"],
      ["Builder", "Banaras and Patiala Locomotive Works"]
    ]},
    { code: "WDG-3A", art: "WDG-3A", hp: 3100, specs: [
      ["Power", "3,100 hp (2,300 kW)"],
      ["Top speed", "105 km/h"],
      ["Wheels", "Co-Co"],
      ["Builder", "Banaras Locomotive Works; Diesel Loco Modernisation Works"]
    ]},
    { code: "WDG-4", art: "WDG-4", hp: 4000, specs: [
      ["Power", "4,000 hp (2,980 kW), or 4,500 hp (3,360 kW) in the uprated version"],
      ["Top speed", "105 km/h"],
      ["Wheels", "Co′Co′ (UIC)"],
      ["Builder", "EMD (USA); Banaras Locomotive Works"]
    ]},
    { code: "WDP-4", art: "WDP-4", hp: 4000, specs: [
      ["Power", "4,000 hp (2,980 kW) for the WDP-4; the WDP-4B and WDP-4D are 4,500 hp (3,360 kW)"],
      ["Top speed", "160 km/h in service for the WDP-4; 130 km/h WDP-4B; 135 km/h WDP-4D"],
      ["Wheels", "Bo1-1Bo, later rebuilt Co′Co′ (UIC)"],
      ["Builder", "EMD; Banaras Locomotive Works"]
    ]},
    { code: "WDS-6", art: "WDS-6", hp: null, specs: [
      ["Power", "1,400 hp (1,000 kW) maximum; 1,300 hp (970 kW) site rated"],
      ["Top speed", "71 km/h"],
      ["Wheels", "Co′Co′ (UIC)"],
      ["Builder", "Banaras Locomotive Works; Central Railway workshop at Parel"]
    ]}
  ];

  var classes = raw.map(function (r) {
    addWp(r.art);
    return {
      code: r.code,
      hp: r.hp,
      specs: r.specs.map(function (s) {
        return { k: s[0], v: s[1], src: s[2] || wp(r.art), conf: "secondary" };
      })
    };
  });

  var scheme = {
    gauge: {
      W: "Broad, 1676 mm",
      Y: "Metre, 1000 mm",
      Z: "Narrow, 762 mm (2 ft 6 in)",
      N: "Narrow, 610 mm (2 ft)"
    },
    // Two-letter codes are tried before single letters: WCAM is C + A read as one
    // dual-system traction, not "C" followed by a duty letter "A".
    traction: {
      CA: "Dual AC/DC electric",
      DA: "Dual diesel / AC electric",
      D: "Diesel",
      C: "DC electric",
      A: "AC electric",
      B: "Battery electric"
    },
    duty: {
      M: "Mixed traffic",
      P: "Passenger",
      G: "Goods",
      S: "Shunting",
      L: "Light duty (obsolete)",
      U: "Multiple unit",
      R: "Railcar"
    },
    src: SCHEME_SRC,
    conf: "secondary"
  };

  // Generated 2026-11-23 from Wikipedia's "Locomotives of India", revision 1386439589
  // (2026-11-18), by the scratch script gen_locos.py; each row names its research.md row.
  var ROSTER = [
 {
  "row": "L-R-01",
  "code": "WCP-1",
  "codes": [
   "WCP-1"
  ],
  "group": "Electric, broad gauge",
  "traction": "DC",
  "duty": "Passenger",
  "builders": "SLM",
  "wheels": "2-Bo-A1",
  "built": "22",
  "years": "1928–30",
  "power": "2,160 bhp",
  "status": "Retired"
 },
 {
  "row": "L-R-02",
  "code": "WCP-2",
  "codes": [
   "WCP-2"
  ],
  "group": "Electric, broad gauge",
  "traction": "DC",
  "duty": "Passenger",
  "builders": "SLM",
  "wheels": "2-Bo-A1",
  "built": "1",
  "years": "1938",
  "power": "2,160 bhp",
  "status": "Retired"
 },
 {
  "row": "L-R-03",
  "code": "WCP-3",
  "codes": [
   "WCP-3"
  ],
  "group": "Electric, broad gauge",
  "traction": "DC",
  "duty": "Passenger",
  "builders": "Hawthorn Leslie",
  "wheels": "2-Co-2",
  "built": "1",
  "years": "1928",
  "power": "2,250 bhp",
  "status": "Retired"
 },
 {
  "row": "L-R-04",
  "code": "WCP-4",
  "codes": [
   "WCP-4"
  ],
  "group": "Electric, broad gauge",
  "traction": "DC",
  "duty": "Passenger",
  "builders": "Hawthorn Leslie, BBC",
  "wheels": "2-Co-2",
  "built": "1",
  "years": "1928",
  "power": "2,390 bhp",
  "status": "Retired"
 },
 {
  "row": "L-R-05",
  "code": "WCM-1",
  "codes": [
   "WCM-1"
  ],
  "group": "Electric, broad gauge",
  "traction": "DC",
  "duty": "Mixed",
  "builders": "English Electric",
  "wheels": "Co-Co",
  "built": "7",
  "years": "1954–55",
  "power": "3,170 bhp",
  "status": "Retired"
 },
 {
  "row": "L-R-06",
  "code": "WCM-2",
  "codes": [
   "WCM-2"
  ],
  "group": "Electric, broad gauge",
  "traction": "DC",
  "duty": "Mixed",
  "builders": "English Electric",
  "wheels": "Co-Co",
  "built": "12",
  "years": "1956–57",
  "power": "2,810 bhp",
  "status": "Retired"
 },
 {
  "row": "L-R-07",
  "code": "WCM-3",
  "codes": [
   "WCM-3"
  ],
  "group": "Electric, broad gauge",
  "traction": "DC",
  "duty": "Mixed",
  "builders": "Hitachi",
  "wheels": "Co-Co",
  "built": "3",
  "years": "1958",
  "power": "2,460 bhp",
  "status": "Retired"
 },
 {
  "row": "L-R-08",
  "code": "WCM-4",
  "codes": [
   "WCM-4"
  ],
  "group": "Electric, broad gauge",
  "traction": "DC",
  "duty": "Mixed",
  "builders": "Hitachi",
  "wheels": "Co-Co",
  "built": "7",
  "years": "1960",
  "power": "3,290 bhp",
  "status": "Retired"
 },
 {
  "row": "L-R-09",
  "code": "WCM-5",
  "codes": [
   "WCM-5"
  ],
  "group": "Electric, broad gauge",
  "traction": "DC",
  "duty": "Mixed",
  "builders": "CLW",
  "wheels": "Co-Co",
  "built": "21",
  "years": "1961–63",
  "power": "3,700 bhp",
  "status": "Retired"
 },
 {
  "row": "L-R-10",
  "code": "WCM-6",
  "codes": [
   "WCM-6"
  ],
  "group": "Electric, broad gauge",
  "traction": "DC",
  "duty": "Mixed",
  "builders": "CLW",
  "wheels": "Co-Co",
  "built": "2",
  "years": "1995",
  "power": "5,000 bhp",
  "status": "Retired"
 },
 {
  "row": "L-R-11",
  "code": "WCG-1",
  "codes": [
   "WCG-1"
  ],
  "group": "Electric, broad gauge",
  "traction": "DC",
  "duty": "Goods",
  "builders": "SLM",
  "wheels": "C-C",
  "built": "41",
  "years": "1925–29",
  "power": "2,400 bhp",
  "status": "Retired"
 },
 {
  "row": "L-R-12",
  "code": "WCG-2",
  "codes": [
   "WCG-2"
  ],
  "group": "Electric, broad gauge",
  "traction": "DC",
  "duty": "Goods",
  "builders": "CLW",
  "wheels": "Co-Co",
  "built": "57",
  "years": "1970–76",
  "power": "1,640 bhp",
  "status": "Retired"
 },
 {
  "row": "L-R-13",
  "code": "WAM-1",
  "codes": [
   "WAM-1"
  ],
  "group": "Electric, broad gauge",
  "traction": "AC",
  "duty": "Mixed",
  "builders": "50 cycles group",
  "wheels": "B-B",
  "built": "100",
  "years": "1959–60",
  "power": "2,870 bhp",
  "status": "Retired",
  "note": "builders cell carries a footnote: Consortium of KraussMaffei, Krupp, SFAC and La Brugeoise et Nivelles"
 },
 {
  "row": "L-R-14",
  "code": "WAM-2",
  "codes": [
   "WAM-2"
  ],
  "group": "Electric, broad gauge",
  "traction": "AC",
  "duty": "Mixed",
  "builders": "Mitsubishi",
  "wheels": "Bo-Bo",
  "built": "36",
  "years": "1960–64",
  "power": "2,760 bhp",
  "status": "Retired"
 },
 {
  "row": "L-R-15",
  "code": "WAM-3",
  "codes": [
   "WAM-3"
  ],
  "group": "Electric, broad gauge",
  "traction": "AC",
  "duty": "Mixed",
  "builders": "Mitsubishi",
  "wheels": "Bo-Bo",
  "built": "2",
  "years": "1964",
  "power": "2,760 bhp",
  "status": "Retired"
 },
 {
  "row": "L-R-16",
  "code": "WAM-4",
  "codes": [
   "WAM-4"
  ],
  "group": "Electric, broad gauge",
  "traction": "AC",
  "duty": "Mixed",
  "builders": "CLW",
  "wheels": "Co-Co",
  "built": "500",
  "years": "1970–83",
  "power": "3,640 bhp",
  "status": "Retired"
 },
 {
  "row": "L-R-17",
  "code": "WAP-1",
  "codes": [
   "WAP-1"
  ],
  "group": "Electric, broad gauge",
  "traction": "AC",
  "duty": "Passenger",
  "builders": "CLW",
  "wheels": "Co-Co",
  "built": "65",
  "years": "1980–96",
  "power": "3,760 bhp",
  "status": "In service"
 },
 {
  "row": "L-R-18",
  "code": "WAP-3",
  "codes": [
   "WAP-3"
  ],
  "group": "Electric, broad gauge",
  "traction": "AC",
  "duty": "Passenger",
  "builders": "CLW",
  "wheels": "Co-Co",
  "built": "9",
  "years": "1987–88",
  "power": "3,760 bhp",
  "status": "Retired"
 },
 {
  "row": "L-R-19",
  "code": "WAP-4",
  "codes": [
   "WAP-4"
  ],
  "group": "Electric, broad gauge",
  "traction": "AC",
  "duty": "Passenger",
  "builders": "CLW",
  "wheels": "Co-Co",
  "built": "778",
  "years": "1994–2015",
  "power": "5,000 bhp",
  "status": "In service"
 },
 {
  "row": "L-R-20",
  "code": "WAP-5",
  "codes": [
   "WAP-5"
  ],
  "group": "Electric, broad gauge",
  "traction": "AC",
  "duty": "Passenger",
  "builders": "ABB, CLW",
  "wheels": "Bo-Bo",
  "built": "249",
  "years": "1995–2024",
  "power": "6,000 bhp",
  "status": "In service"
 },
 {
  "row": "L-R-21",
  "code": "WAP-6",
  "codes": [
   "WAP-6"
  ],
  "group": "Electric, broad gauge",
  "traction": "AC",
  "duty": "Passenger",
  "builders": "CLW",
  "wheels": "Co-Co",
  "built": "17",
  "years": "1995–98",
  "power": "5,000 bhp",
  "status": "Retired"
 },
 {
  "row": "L-R-22",
  "code": "WAP-7",
  "codes": [
   "WAP-7"
  ],
  "group": "Electric, broad gauge",
  "traction": "AC",
  "duty": "Passenger",
  "builders": "CLW, BLW, PLW",
  "wheels": "Co-Co",
  "built": "2435",
  "years": "2000–present",
  "power": "6,350 bhp",
  "status": "In service"
 },
 {
  "row": "L-R-23",
  "code": "WDAP-5",
  "codes": [
   "WDAP-5"
  ],
  "group": "Electric, broad gauge",
  "traction": "Dual (AC/diesel)",
  "duty": "Passenger",
  "builders": "BLW",
  "wheels": "Co-Co",
  "built": "1",
  "years": "2019–",
  "power": "4,500 bhp (diesel); 5,500 bhp (AC)",
  "status": "In trials"
 },
 {
  "row": "L-R-24",
  "code": "WAG-1",
  "codes": [
   "WAG-1"
  ],
  "group": "Electric, broad gauge",
  "traction": "AC",
  "duty": "Goods",
  "builders": "SNCF, CLW",
  "wheels": "B-B",
  "built": "112",
  "years": "1963–66",
  "power": "2,900 bhp",
  "status": "Retired"
 },
 {
  "row": "L-R-25",
  "code": "WAG-2",
  "codes": [
   "WAG-2"
  ],
  "group": "Electric, broad gauge",
  "traction": "AC",
  "duty": "Goods",
  "builders": "Hitachi, Mitsubishi",
  "wheels": "B-B",
  "built": "45",
  "years": "1964–65",
  "power": "3,180 bhp",
  "status": "Retired"
 },
 {
  "row": "L-R-26",
  "code": "WAG-3",
  "codes": [
   "WAG-3"
  ],
  "group": "Electric, broad gauge",
  "traction": "AC",
  "duty": "Goods",
  "builders": "Henschel, CLW",
  "wheels": "B-B",
  "built": "10",
  "years": "1965",
  "power": "3,150 bhp",
  "status": "Retired"
 },
 {
  "row": "L-R-27",
  "code": "WAG-4",
  "codes": [
   "WAG-4"
  ],
  "group": "Electric, broad gauge",
  "traction": "AC",
  "duty": "Goods",
  "builders": "CLW",
  "wheels": "B-B",
  "built": "186",
  "years": "1966–69",
  "power": "3,150 bhp",
  "status": "Retired"
 },
 {
  "row": "L-R-28",
  "code": "WAG-5",
  "codes": [
   "WAG-5"
  ],
  "group": "Electric, broad gauge",
  "traction": "AC",
  "duty": "Goods",
  "builders": "CLW, BHEL",
  "wheels": "Co-Co",
  "built": "1196",
  "years": "1984–98",
  "power": "3,900 bhp",
  "status": "In service"
 },
 {
  "row": "L-R-29",
  "code": "WAG-6A",
  "codes": [
   "WAG-6A"
  ],
  "group": "Electric, broad gauge",
  "traction": "AC",
  "duty": "Goods",
  "builders": "ASEA",
  "wheels": "Bo-Bo-Bo",
  "built": "6",
  "years": "1987–89",
  "power": "6,000 bhp",
  "status": "Retired"
 },
 {
  "row": "L-R-30",
  "code": "WAG-6B/C",
  "codes": [
   "WAG-6B",
   "WAG-6C"
  ],
  "group": "Electric, broad gauge",
  "traction": "AC",
  "duty": "Goods",
  "builders": "Hitachi",
  "wheels": "Bo-Bo-Bo",
  "built": "12",
  "years": "1988",
  "power": "6,110 bhp",
  "status": "Retired",
  "note": "cell names more than one class: WAG-6B/C"
 },
 {
  "row": "L-R-31",
  "code": "WAG-7",
  "codes": [
   "WAG-7"
  ],
  "group": "Electric, broad gauge",
  "traction": "AC",
  "duty": "Goods",
  "builders": "CLW",
  "wheels": "Co-Co",
  "built": "2020",
  "years": "1992–2015",
  "power": "5,000 bhp",
  "status": "In service"
 },
 {
  "row": "L-R-32",
  "code": "WAG-8",
  "codes": [
   "WAG-8"
  ],
  "group": "Electric, broad gauge",
  "traction": "AC",
  "duty": "Goods",
  "builders": "BHEL",
  "wheels": "Co-Co",
  "built": "1",
  "years": "1990",
  "power": "5,000 bhp",
  "status": "Retired"
 },
 {
  "row": "L-R-33",
  "code": "WAG-9",
  "codes": [
   "WAG-9"
  ],
  "group": "Electric, broad gauge",
  "traction": "AC",
  "duty": "Goods",
  "builders": "ABB, CLW",
  "wheels": "Co-Co",
  "built": "89",
  "years": "1996–present",
  "power": "6,000 bhp",
  "status": "In service"
 },
 {
  "row": "L-R-34",
  "code": "WAG-9H/HC/I",
  "codes": [
   "WAG-9H",
   "WAG-9HC",
   "WAG-9I"
  ],
  "group": "Electric, broad gauge",
  "traction": "AC",
  "duty": "Goods",
  "builders": "CLW, BHEL, BLW, PLW",
  "wheels": "Co-Co",
  "built": "7618",
  "years": "2006–present",
  "power": "6,000 bhp",
  "status": "In service",
  "note": "cell names more than one class: WAG-9H/HC/I"
 },
 {
  "row": "L-R-35",
  "code": "WAG-9HH/EF9K",
  "codes": [
   "WAG-9HH"
  ],
  "group": "Electric, broad gauge",
  "traction": "AC",
  "duty": "Goods",
  "builders": "CLW",
  "wheels": "Co-Co",
  "built": "59",
  "years": "2020–present",
  "power": "9,000 bhp",
  "status": "In service",
  "aliases": [
   "EF9K"
  ],
  "note": "cell carries an EF-code beside the WAG code"
 },
 {
  "row": "L-R-36",
  "code": "WAG-9/EF12K",
  "codes": [
   "WAG-9"
  ],
  "group": "Electric, broad gauge",
  "traction": "AC",
  "duty": "Goods",
  "builders": "CLW",
  "wheels": "Co-Co+Co-Co",
  "built": "238",
  "years": "2023–present",
  "power": "12,000 bhp",
  "status": "In service",
  "aliases": [
   "EF12K"
  ],
  "note": "cell carries an EF-code beside the WAG code; code begins WAG-9, same as the WAG-9 row above it; the two rows differ in builders, wheels, built, years and power"
 },
 {
  "row": "L-R-37",
  "code": "WAG-10",
  "codes": [
   "WAG-10"
  ],
  "group": "Electric, broad gauge",
  "traction": "AC",
  "duty": "Goods",
  "builders": "BLW",
  "wheels": "Co-Co-Co-Co",
  "built": "1",
  "years": "2018–present",
  "power": "10,000 bhp",
  "status": "In service"
 },
 {
  "row": "L-R-38",
  "code": "WAG-11",
  "codes": [
   "WAG-11"
  ],
  "group": "Electric, broad gauge",
  "traction": "AC",
  "duty": "Goods",
  "builders": "BLW",
  "wheels": "Co-Co-Co-Co",
  "built": "4",
  "years": "2018–present",
  "power": "12,000 bhp",
  "status": "In service"
 },
 {
  "row": "L-R-39",
  "code": "WAG-12",
  "codes": [
   "WAG-12"
  ],
  "group": "Electric, broad gauge",
  "traction": "AC",
  "duty": "Goods",
  "builders": "Alstom, ELF",
  "wheels": "Bo-Bo-Bo-Bo",
  "built": "668",
  "years": "2017–present",
  "power": "12,000 bhp",
  "status": "In service"
 },
 {
  "row": "L-R-40",
  "code": "WAG D-9",
  "codes": [],
  "group": "Electric, broad gauge",
  "traction": "AC",
  "duty": "Goods",
  "builders": "Siemens",
  "wheels": "Co-Co",
  "built": "72",
  "years": "2025–present",
  "power": "9,000 bhp",
  "status": "In service"
 },
 {
  "row": "L-R-41",
  "code": "WCAM-1",
  "codes": [
   "WCAM-1"
  ],
  "group": "Electric, broad gauge",
  "traction": "Dual (DC/AC)",
  "duty": "Mixed",
  "builders": "CLW",
  "wheels": "Co-Co",
  "built": "54",
  "years": "1975–79",
  "power": "2,930 bhp (DC); 3,640 bhp (AC)",
  "status": "Retired"
 },
 {
  "row": "L-R-42",
  "code": "WCAM-2",
  "codes": [
   "WCAM-2"
  ],
  "group": "Electric, broad gauge",
  "traction": "Dual (DC/AC)",
  "duty": "Mixed",
  "builders": "CLW",
  "wheels": "Co-Co",
  "built": "20",
  "years": "1995–96",
  "power": "3,780 bhp (DC); 4,720 bhp (AC)",
  "status": "Retired"
 },
 {
  "row": "L-R-43",
  "code": "WCAM-3",
  "codes": [
   "WCAM-3"
  ],
  "group": "Electric, broad gauge",
  "traction": "Dual (DC/AC)",
  "duty": "Mixed",
  "builders": "BHEL",
  "wheels": "Co-Co",
  "built": "53",
  "years": "1997–98",
  "power": "4,600 bhp (DC); 5,000 bhp (AC)",
  "status": "Retired"
 },
 {
  "row": "L-R-44",
  "code": "WCAG-1",
  "codes": [
   "WCAG-1"
  ],
  "group": "Electric, broad gauge",
  "traction": "Dual (DC/AC)",
  "duty": "Goods",
  "builders": "BHEL",
  "wheels": "Co-Co",
  "built": "12",
  "years": "1999–2000",
  "power": "4,600 bhp (DC); 5,000 bhp (AC)",
  "status": "In service"
 },
 {
  "row": "L-R-45",
  "code": "YCG-1",
  "codes": [
   "YCG-1"
  ],
  "group": "Electric, metre gauge",
  "traction": "DC",
  "duty": "Goods",
  "builders": "English Electric",
  "wheels": "Bo-Bo",
  "built": "4",
  "years": "1930",
  "power": "640 bhp",
  "status": "Retired"
 },
 {
  "row": "L-R-46",
  "code": "YAM-1",
  "codes": [
   "YAM-1"
  ],
  "group": "Electric, metre gauge",
  "traction": "AC",
  "duty": "Mixed",
  "builders": "Mitsubishi",
  "wheels": "B-B",
  "built": "20",
  "years": "1964–66",
  "power": "1,740 bhp",
  "status": "Retired"
 },
 {
  "row": "L-R-47",
  "code": "WDM-1",
  "codes": [
   "WDM-1"
  ],
  "group": "Diesel, broad gauge",
  "traction": "diesel",
  "duty": "Mixed",
  "builders": "ALCO",
  "wheels": "Co-Co",
  "built": "100",
  "years": "1957–59",
  "power": "1,950 bhp",
  "status": "Retired",
  "numbers": "17000-17099"
 },
 {
  "row": "L-R-48",
  "code": "WDM-2",
  "codes": [
   "WDM-2"
  ],
  "group": "Diesel, broad gauge",
  "traction": "diesel",
  "duty": "Mixed",
  "builders": "ALCO, BLW",
  "wheels": "Co-Co",
  "built": "2700",
  "years": "1962–98",
  "power": "2,600 bhp",
  "status": "Retired",
  "numbers": "16000-16887, 17100-17999, 18040-18079, 18112-18514, 18523-18900, 18903-18999"
 },
 {
  "row": "L-R-49",
  "code": "WDM-2G",
  "codes": [
   "WDM-2G"
  ],
  "group": "Diesel, broad gauge",
  "traction": "diesel",
  "duty": "Mixed",
  "builders": "PLW",
  "wheels": "Co-Co",
  "built": "2",
  "years": "2013",
  "power": "2,400 bhp",
  "status": "Retired",
  "numbers": "80000,80001"
 },
 {
  "row": "L-R-50",
  "code": "WDM-3",
  "codes": [
   "WDM-3"
  ],
  "group": "Diesel, broad gauge",
  "traction": "diesel",
  "duty": "Mixed",
  "builders": "Henschel",
  "wheels": "Bo-Bo",
  "built": "8",
  "years": "1970",
  "power": "2,500 bhp",
  "status": "Retired",
  "numbers": "18515-18522"
 },
 {
  "row": "L-R-51",
  "code": "WDM-3A",
  "codes": [
   "WDM-3A"
  ],
  "group": "Diesel, broad gauge",
  "traction": "diesel",
  "duty": "Mixed",
  "builders": "BLW",
  "wheels": "Co-Co",
  "built": "1431",
  "years": "1994–98",
  "power": "3,100 bhp",
  "status": "In service",
  "numbers": "13xxx, 14001-14057, 14058-14143, 16000-",
  "note": "numbers cell printed ends with an open range \"16000-\" (truncated in the article)"
 },
 {
  "row": "L-R-52",
  "code": "WDM-3D",
  "codes": [
   "WDM-3D"
  ],
  "group": "Diesel, broad gauge",
  "traction": "diesel",
  "duty": "Mixed",
  "builders": "BLW",
  "wheels": "Co-Co",
  "built": "500",
  "years": "2003–13",
  "power": "3,300 bhp",
  "status": "In service",
  "numbers": "11101 - 11590"
 },
 {
  "row": "L-R-53",
  "code": "WDM-4",
  "codes": [
   "WDM-4"
  ],
  "group": "Diesel, broad gauge",
  "traction": "diesel",
  "duty": "Mixed",
  "builders": "GM",
  "wheels": "Co-Co",
  "built": "72",
  "years": "1962",
  "power": "2,600 bhp",
  "status": "Retired",
  "numbers": "18000-039, 18080-18111"
 },
 {
  "row": "L-R-54",
  "code": "WDM-6",
  "codes": [
   "WDM-6"
  ],
  "group": "Diesel, broad gauge",
  "traction": "diesel",
  "duty": "Mixed",
  "builders": "BLW",
  "wheels": "Bo-Bo",
  "built": "2",
  "years": "1981–82",
  "power": "1,350 bhp",
  "status": "Retired",
  "numbers": "18901,18902"
 },
 {
  "row": "L-R-55",
  "code": "WDM-7",
  "codes": [
   "WDM-7"
  ],
  "group": "Diesel, broad gauge",
  "traction": "diesel",
  "duty": "Mixed",
  "builders": "BLW",
  "wheels": "Co-Co",
  "built": "15",
  "years": "1987–89",
  "power": "2,000 bhp",
  "status": "Retired",
  "numbers": "11001-11015"
 },
 {
  "row": "L-R-56",
  "code": "WDP-1",
  "codes": [
   "WDP-1"
  ],
  "group": "Diesel, broad gauge",
  "traction": "diesel",
  "duty": "Passenger",
  "builders": "BLW, ALCO",
  "wheels": "Bo-Bo",
  "built": "69",
  "years": "1995–99",
  "power": "2,300 bhp",
  "status": "In service",
  "numbers": "15001-15069"
 },
 {
  "row": "L-R-57",
  "code": "WDP-3A",
  "codes": [
   "WDP-3A"
  ],
  "group": "Diesel, broad gauge",
  "traction": "diesel",
  "duty": "Passenger",
  "builders": "BLW, ALCO",
  "wheels": "Co-Co",
  "built": "44",
  "years": "1998–2002",
  "power": "3,100 bhp",
  "status": "In service",
  "numbers": "15501-15544"
 },
 {
  "row": "L-R-58",
  "code": "WDP-4",
  "codes": [
   "WDP-4"
  ],
  "group": "Diesel, broad gauge",
  "traction": "diesel",
  "duty": "Passenger",
  "builders": "EMD, BLW",
  "wheels": "Co-Co",
  "built": "711",
  "years": "2002–18",
  "power": "4,000 bhp",
  "status": "In service",
  "numbers": "20000-20103, 40001-40608"
 },
 {
  "row": "L-R-59",
  "code": "WDG-2/3A",
  "codes": [
   "WDG-2",
   "WDG-3A"
  ],
  "group": "Diesel, broad gauge",
  "traction": "diesel",
  "duty": "Goods",
  "builders": "BLW",
  "wheels": "Co-Co",
  "built": "2004",
  "years": "1995–2010",
  "power": "3,100 bhp",
  "status": "In service",
  "numbers": "14501-14999, 13000-13665",
  "note": "cell names more than one class: WDG-2/3A"
 },
 {
  "row": "L-R-60",
  "code": "WDG-4",
  "codes": [
   "WDG-4"
  ],
  "group": "Diesel, broad gauge",
  "traction": "diesel",
  "duty": "Goods",
  "builders": "EMD, BLW",
  "wheels": "Co-Co",
  "built": "1188",
  "years": "1999–2018",
  "power": "4,500 bhp",
  "status": "In service",
  "numbers": "12001-12999, 70001-70190"
 },
 {
  "row": "L-R-61",
  "code": "WDG-4D",
  "codes": [
   "WDG-4D"
  ],
  "group": "Diesel, broad gauge",
  "traction": "diesel",
  "duty": "Goods",
  "builders": "BLW",
  "wheels": "Co-Co",
  "built": "583",
  "years": "2012–2018",
  "power": "4,500 bhp",
  "status": "In service",
  "numbers": "70301-70882, 12681"
 },
 {
  "row": "L-R-62",
  "code": "WDG-4G",
  "codes": [
   "WDG-4G"
  ],
  "group": "Diesel, broad gauge",
  "traction": "diesel",
  "duty": "Goods",
  "builders": "GE, DLF",
  "wheels": "Co-Co",
  "built": "606",
  "years": "2017–present",
  "power": "4,500 bhp",
  "status": "In service",
  "numbers": "49001-49700"
 },
 {
  "row": "L-R-63",
  "code": "WDG-5",
  "codes": [
   "WDG-5"
  ],
  "group": "Diesel, broad gauge",
  "traction": "diesel",
  "duty": "Goods",
  "builders": "BLW",
  "wheels": "Co-Co",
  "built": "7",
  "years": "2012–17",
  "power": "5,500 bhp",
  "status": "In service",
  "numbers": "50001-50007"
 },
 {
  "row": "L-R-64",
  "code": "WDG-6G",
  "codes": [
   "WDG-6G"
  ],
  "group": "Diesel, broad gauge",
  "traction": "diesel",
  "duty": "Goods",
  "builders": "GE, DLF",
  "wheels": "Co-Co",
  "built": "223",
  "years": "2018–present",
  "power": "6,000 bhp",
  "status": "In service",
  "numbers": "69001-69300"
 },
 {
  "row": "L-R-65",
  "code": "WDS-1",
  "codes": [
   "WDS-1"
  ],
  "group": "Diesel, broad gauge",
  "traction": "diesel",
  "duty": "Shunter",
  "builders": "GE",
  "wheels": "Bo-Bo",
  "built": "15",
  "years": "1944–45",
  "power": "386 bhp",
  "status": "Retired",
  "numbers": "19000-19014"
 },
 {
  "row": "L-R-66",
  "code": "WDS-2",
  "codes": [
   "WDS-2"
  ],
  "group": "Diesel, broad gauge",
  "traction": "diesel",
  "duty": "Shunter",
  "builders": "Krauss-Maffei",
  "wheels": "C",
  "built": "30",
  "years": "1954–55",
  "power": "440 bhp",
  "status": "Retired",
  "numbers": "19016-19045"
 },
 {
  "row": "L-R-67",
  "code": "WDS-3",
  "codes": [
   "WDS-3"
  ],
  "group": "Diesel, broad gauge",
  "traction": "diesel",
  "duty": "Shunter",
  "builders": "Maschinenbau Kiel",
  "wheels": "C",
  "built": "7",
  "years": "1961",
  "power": "618 bhp",
  "status": "Retired",
  "numbers": "19046-19052"
 },
 {
  "row": "L-R-68",
  "code": "WDS-4",
  "codes": [
   "WDS-4"
  ],
  "group": "Diesel, broad gauge",
  "traction": "diesel",
  "duty": "Shunter",
  "builders": "CLW",
  "wheels": "C",
  "built": "662",
  "years": "1968–97",
  "power": "600–700 bhp",
  "status": "Retired",
  "numbers": "19057-19732"
 },
 {
  "row": "L-R-69",
  "code": "WDS-5",
  "codes": [
   "WDS-5"
  ],
  "group": "Diesel, broad gauge",
  "traction": "diesel",
  "duty": "Shunter",
  "builders": "ALCO, BLW",
  "wheels": "Co-Co",
  "built": "21",
  "years": "1967",
  "power": "1,065 bhp",
  "status": "Retired",
  "numbers": "19087-19107"
 },
 {
  "row": "L-R-70",
  "code": "WDS-6",
  "codes": [
   "WDS-6"
  ],
  "group": "Diesel, broad gauge",
  "traction": "diesel",
  "duty": "Shunter",
  "builders": "BLW",
  "wheels": "Co-Co",
  "built": "270",
  "years": "1975–present",
  "power": "1,400 bhp",
  "status": "In service"
 },
 {
  "row": "L-R-71",
  "code": "WDS-8",
  "codes": [
   "WDS-8"
  ],
  "group": "Diesel, broad gauge",
  "traction": "diesel",
  "duty": "Shunter",
  "builders": "CLW",
  "wheels": "Bo-Bo",
  "built": "5",
  "years": "1979–82",
  "power": "800 bhp",
  "status": "Retired"
 },
 {
  "row": "L-R-72",
  "code": "YDM-1",
  "codes": [
   "YDM-1"
  ],
  "group": "Diesel, metre gauge",
  "traction": "diesel",
  "duty": "Mixed",
  "builders": "NBL",
  "wheels": "B-B",
  "built": "20",
  "years": "1955–56",
  "power": "700 bhp",
  "status": "Retired"
 },
 {
  "row": "L-R-73",
  "code": "YDM-2",
  "codes": [
   "YDM-2"
  ],
  "group": "Diesel, metre gauge",
  "traction": "diesel",
  "duty": "Mixed",
  "builders": "CLW",
  "wheels": "B-B",
  "built": "41",
  "years": "1986–90",
  "power": "700 bhp",
  "status": "Retired"
 },
 {
  "row": "L-R-74",
  "code": "YDM-3",
  "codes": [
   "YDM-3"
  ],
  "group": "Diesel, metre gauge",
  "traction": "diesel",
  "duty": "Mixed",
  "builders": "EMD",
  "wheels": "B-B",
  "built": "30",
  "years": "1961–62",
  "power": "1,390 bhp",
  "status": "Retired"
 },
 {
  "row": "L-R-75",
  "code": "YDM-4",
  "codes": [
   "YDM-4"
  ],
  "group": "Diesel, metre gauge",
  "traction": "diesel",
  "duty": "Mixed",
  "builders": "ALCO, BLW",
  "wheels": "Co-Co",
  "built": "541",
  "years": "1961–93",
  "power": "1,400 bhp",
  "status": "In service"
 },
 {
  "row": "L-R-76",
  "code": "YDM-5",
  "codes": [
   "YDM-5"
  ],
  "group": "Diesel, metre gauge",
  "traction": "diesel",
  "duty": "Mixed",
  "builders": "GM",
  "wheels": "C-C",
  "built": "25",
  "years": "1964",
  "power": "1,390 bhp",
  "status": "Retired"
 },
 {
  "row": "L-R-77",
  "code": "ZDM-1",
  "codes": [
   "ZDM-1"
  ],
  "group": "Diesel, 2 ft 6 in gauge",
  "traction": "diesel",
  "duty": "Mixed",
  "builders": "Arnold Jung",
  "wheels": "B-B",
  "built": "5",
  "years": "1955",
  "power": "290 bhp",
  "status": "Retired"
 },
 {
  "row": "L-R-78",
  "code": "ZDM-2",
  "codes": [
   "ZDM-2"
  ],
  "group": "Diesel, 2 ft 6 in gauge",
  "traction": "diesel",
  "duty": "Mixed",
  "builders": "Maschinenbau Kiel",
  "wheels": "B-B",
  "built": "25",
  "years": "1964–65",
  "power": "700 bhp",
  "status": "Retired"
 },
 {
  "row": "L-R-79",
  "code": "ZDM-3",
  "codes": [
   "ZDM-3"
  ],
  "group": "Diesel, 2 ft 6 in gauge",
  "traction": "diesel",
  "duty": "Mixed",
  "builders": "CLW",
  "wheels": "B-B",
  "built": "40",
  "years": "1970–82",
  "power": "700 bhp",
  "status": "In service"
 },
 {
  "row": "L-R-80",
  "code": "ZDM-4",
  "codes": [
   "ZDM-4"
  ],
  "group": "Diesel, 2 ft 6 in gauge",
  "traction": "diesel",
  "duty": "Mixed",
  "builders": "CLW",
  "wheels": "1-B-B-1",
  "built": "49",
  "years": "1975–90",
  "power": "700 bhp",
  "status": "In service"
 },
 {
  "row": "L-R-81",
  "code": "ZDM-5",
  "codes": [
   "ZDM-5"
  ],
  "group": "Diesel, 2 ft 6 in gauge",
  "traction": "diesel",
  "duty": "Mixed",
  "builders": "CLW",
  "wheels": "B-B",
  "built": "41",
  "years": "1989",
  "power": "450 bhp",
  "status": "In service"
 },
 {
  "row": "L-R-82",
  "code": "NDM-1",
  "codes": [
   "NDM-1"
  ],
  "group": "Diesel, 2 ft gauge",
  "traction": "diesel",
  "duty": "Mixed",
  "builders": "Arnold Jung",
  "wheels": "B-B",
  "built": "7",
  "years": "1955",
  "power": "290 bhp",
  "status": "In service"
 },
 {
  "row": "L-R-83",
  "code": "NDM-5",
  "codes": [
   "NDM-5"
  ],
  "group": "Diesel, 2 ft gauge",
  "traction": "diesel",
  "duty": "Mixed",
  "builders": "CLW",
  "wheels": "B-B",
  "built": "11",
  "years": "1987–89",
  "power": "450 bhp",
  "status": "In service"
 },
 {
  "row": "L-R-84",
  "code": "NDM-6",
  "codes": [
   "NDM-6"
  ],
  "group": "Diesel, 2 ft gauge",
  "traction": "diesel",
  "duty": "Mixed",
  "builders": "SAN",
  "wheels": "B",
  "built": "6",
  "years": "1997",
  "power": "335 bhp",
  "status": "In service"
 }
];

  var STEAM = [
 {
  "row": "L-S-01",
  "code": "SP",
  "group": "Steam, standard classes",
  "gauge": "broad gauge",
  "type": "4-4-0",
  "built": "designs of 1903-06; no quantity given",
  "note": "BESA standard passenger"
 },
 {
  "row": "L-S-02",
  "code": "SG",
  "group": "Steam, standard classes",
  "gauge": "broad gauge",
  "type": "0-6-0",
  "built": "designs of 1903-06; no quantity given",
  "note": "BESA standard goods"
 },
 {
  "row": "L-S-03",
  "code": "PT",
  "group": "Steam, standard classes",
  "gauge": "broad gauge",
  "type": "2-6-4T",
  "built": "no quantity given",
  "note": "BESA passenger tank"
 },
 {
  "row": "L-S-04",
  "code": "HP",
  "group": "Steam, standard classes",
  "gauge": "broad gauge",
  "type": "4-6-0",
  "built": "no quantity given",
  "note": "BESA heavy passenger"
 },
 {
  "row": "L-S-05",
  "code": "AP",
  "group": "Steam, standard classes",
  "gauge": "broad gauge",
  "type": "4-4-2",
  "built": "no quantity given",
  "note": "BESA Atlantic passenger"
 },
 {
  "row": "L-S-06",
  "code": "HG",
  "group": "Steam, standard classes",
  "gauge": "broad gauge",
  "type": "2-8-0",
  "built": "no quantity given",
  "note": "BESA heavy goods"
 },
 {
  "row": "L-S-07",
  "code": "HT",
  "group": "Steam, standard classes",
  "gauge": "broad gauge",
  "type": "2-8-2T",
  "built": "no quantity given",
  "note": "BESA heavy tank"
 },
 {
  "row": "L-S-08",
  "code": "XA",
  "group": "Steam, standard classes",
  "gauge": "broad gauge",
  "type": "4-6-2",
  "built": "operating from 1927; no quantity given",
  "note": "IRS branch passenger, 12.5-ton axle load"
 },
 {
  "row": "L-S-09",
  "code": "XB",
  "group": "Steam, standard classes",
  "gauge": "broad gauge",
  "type": "4-6-2",
  "built": "from 1927",
  "note": "IRS light passenger, 17-ton"
 },
 {
  "row": "L-S-10",
  "code": "XC",
  "group": "Steam, standard classes",
  "gauge": "broad gauge",
  "type": "4-6-2",
  "built": "from 1927",
  "note": "IRS heavy passenger, 19.5-ton"
 },
 {
  "row": "L-S-11",
  "code": "XD",
  "group": "Steam, standard classes",
  "gauge": "broad gauge",
  "type": "2-8-2",
  "built": "from 1927",
  "note": "IRS light goods, 17-ton"
 },
 {
  "row": "L-S-12",
  "code": "XE",
  "group": "Steam, standard classes",
  "gauge": "broad gauge",
  "type": "2-8-2",
  "built": "from 1927",
  "note": "IRS heavy goods, 22.5-ton"
 },
 {
  "row": "L-S-13",
  "code": "XF",
  "group": "Steam, standard classes",
  "gauge": "broad gauge",
  "type": "0-8-0",
  "built": "from 1927",
  "note": "IRS light shunting, 18-ton"
 },
 {
  "row": "L-S-14",
  "code": "XG",
  "group": "Steam, standard classes",
  "gauge": "broad gauge",
  "type": "0-8-0",
  "built": "from 1927",
  "note": "IRS heavy shunting, 23-ton"
 },
 {
  "row": "L-S-15",
  "code": "XH",
  "group": "Steam, standard classes",
  "gauge": "broad gauge",
  "type": "2-8-2 (4-cylinder)",
  "built": "none built",
  "note": "IRS, 28-ton axle load"
 },
 {
  "row": "L-S-16",
  "code": "XP",
  "group": "Steam, standard classes",
  "gauge": "broad gauge",
  "type": "4-6-2",
  "built": "from 1927",
  "note": "IRS experimental passenger, 18.5-ton"
 },
 {
  "row": "L-S-17",
  "code": "XS",
  "group": "Steam, standard classes",
  "gauge": "broad gauge",
  "type": "4-6-2 (4-cylinder)",
  "built": "from 1927",
  "note": "IRS experimental, 21.5-ton"
 },
 {
  "row": "L-S-18",
  "code": "XT",
  "group": "Steam, standard classes",
  "gauge": "broad gauge",
  "type": "0-4-2T",
  "built": "from 1927",
  "note": "IRS light tank, 15-ton"
 },
 {
  "row": "L-S-19",
  "code": "WP",
  "group": "Steam, standard classes",
  "gauge": "broad gauge",
  "type": "4-6-2",
  "built": "post-war; no quantity given",
  "note": "passenger, 18.50-ton axle load"
 },
 {
  "row": "L-S-20",
  "code": "WG",
  "group": "Steam, standard classes",
  "gauge": "broad gauge",
  "type": "2-8-2",
  "built": "post-war",
  "note": "goods, 18.50-ton"
 },
 {
  "row": "L-S-21",
  "code": "WL (1st)",
  "group": "Steam, standard classes",
  "gauge": "broad gauge",
  "type": "4-6-2",
  "built": "1939: four for North Western Railway",
  "note": "light, 16.00-ton; all went to Pakistan at partition"
 },
 {
  "row": "L-S-22",
  "code": "WL (2nd)",
  "group": "Steam, standard classes",
  "gauge": "broad gauge",
  "type": "4-6-2",
  "built": "post-war",
  "note": "light, 16.75-ton"
 },
 {
  "row": "L-S-23",
  "code": "WM",
  "group": "Steam, standard classes",
  "gauge": "broad gauge",
  "type": "2-6-4T",
  "built": "post-war",
  "note": "16.25-ton"
 },
 {
  "row": "L-S-24",
  "code": "WT",
  "group": "Steam, standard classes",
  "gauge": "broad gauge",
  "type": "2-8-4T",
  "built": "post-war",
  "note": "18.00-ton"
 },
 {
  "row": "L-S-25",
  "code": "WU",
  "group": "Steam, standard classes",
  "gauge": "broad gauge",
  "type": "2-4-2T",
  "built": "post-war",
  "note": "16.50-ton"
 },
 {
  "row": "L-S-26",
  "code": "WV",
  "group": "Steam, standard classes",
  "gauge": "broad gauge",
  "type": "2-6-2T",
  "built": "post-war",
  "note": "16.25-ton"
 },
 {
  "row": "L-S-27",
  "code": "WW",
  "group": "Steam, standard classes",
  "gauge": "broad gauge",
  "type": "0-6-2T",
  "built": "post-war",
  "note": "16.50-ton"
 },
 {
  "row": "L-S-28",
  "code": "P",
  "group": "Steam, standard classes",
  "gauge": "metre gauge",
  "type": "4-6-0",
  "built": "no quantity given",
  "note": "BESA passenger"
 },
 {
  "row": "L-S-29",
  "code": "M",
  "group": "Steam, standard classes",
  "gauge": "metre gauge",
  "type": "4-6-0",
  "built": "no quantity given",
  "note": "BESA mixed"
 },
 {
  "row": "L-S-30",
  "code": "G",
  "group": "Steam, standard classes",
  "gauge": "metre gauge",
  "type": "4-8-0",
  "built": "no quantity given",
  "note": "BESA goods"
 },
 {
  "row": "L-S-31",
  "code": "T",
  "group": "Steam, standard classes",
  "gauge": "metre gauge",
  "type": "2-6-2T",
  "built": "no quantity given",
  "note": "BESA tank"
 },
 {
  "row": "L-S-32",
  "code": "YA",
  "group": "Steam, standard classes",
  "gauge": "metre gauge",
  "type": "4-6-2",
  "built": "none built",
  "note": "IRS late 1920s, 9-ton axle load"
 },
 {
  "row": "L-S-33",
  "code": "YB",
  "group": "Steam, standard classes",
  "gauge": "metre gauge",
  "type": "4-6-2",
  "built": "161 built for India and 50 for Burma",
  "note": "IRS late 1920s, 10-ton"
 },
 {
  "row": "L-S-34",
  "code": "YC",
  "group": "Steam, standard classes",
  "gauge": "metre gauge",
  "type": "4-6-2",
  "built": "15 built for India and 13 for Burma",
  "note": "IRS, 12-ton"
 },
 {
  "row": "L-S-35",
  "code": "YD",
  "group": "Steam, standard classes",
  "gauge": "metre gauge",
  "type": "2-8-2",
  "built": "171 for India, 61 for Burma, 25 for East Pakistan",
  "note": "IRS, 10-ton"
 },
 {
  "row": "L-S-36",
  "code": "YE",
  "group": "Steam, standard classes",
  "gauge": "metre gauge",
  "type": "2-8-2",
  "built": "none built",
  "note": "IRS, 12-ton"
 },
 {
  "row": "L-S-37",
  "code": "YF",
  "group": "Steam, standard classes",
  "gauge": "metre gauge",
  "type": "0-6-2; later examples 2-6-2",
  "built": "111 built for India",
  "note": "IRS, 8-ton"
 },
 {
  "row": "L-S-38",
  "code": "YK",
  "group": "Steam, standard classes",
  "gauge": "metre gauge",
  "type": "2-6-0",
  "built": "25 built for India",
  "note": "IRS, 2-6-0 version of YF, 8-ton"
 },
 {
  "row": "L-S-39",
  "code": "YT",
  "group": "Steam, standard classes",
  "gauge": "metre gauge",
  "type": "0-4-2T",
  "built": "2 built for India",
  "note": "IRS, 8-ton"
 },
 {
  "row": "L-S-40",
  "code": "YL",
  "group": "Steam, standard classes",
  "gauge": "metre gauge",
  "type": "2-6-2",
  "built": "264 built 1953-1957",
  "note": "IRS post-war, mixed traffic, 8-ton"
 },
 {
  "row": "L-S-41",
  "code": "YG",
  "group": "Steam, standard classes",
  "gauge": "metre gauge",
  "type": "2-8-2",
  "built": "1074 built 1949-1972",
  "note": "IRS post-war goods, 10 1/2-ton"
 },
 {
  "row": "L-S-42",
  "code": "YP",
  "group": "Steam, standard classes",
  "gauge": "metre gauge",
  "type": "4-6-2",
  "built": "871 built 1949-1970",
  "note": "IRS post-war passenger, 10 1/2-ton"
 },
 {
  "row": "L-S-43",
  "code": "YM",
  "group": "Steam, standard classes",
  "gauge": "metre gauge",
  "type": "2-6-4T",
  "built": "12 built 1956",
  "note": "IRS post-war, 9-ton"
 },
 {
  "row": "L-S-44",
  "code": "ZA",
  "group": "Steam, standard classes",
  "gauge": "2 ft 6 in gauge",
  "type": "2-6-2",
  "built": "none built",
  "note": "IRS, 4.5-ton axle load"
 },
 {
  "row": "L-S-45",
  "code": "ZB",
  "group": "Steam, standard classes",
  "gauge": "2 ft 6 in gauge",
  "type": "2-6-2",
  "built": "no quantity given",
  "note": "IRS, 6-ton"
 },
 {
  "row": "L-S-46",
  "code": "ZC",
  "group": "Steam, standard classes",
  "gauge": "2 ft 6 in gauge",
  "type": "2-8-2",
  "built": "none built",
  "note": "IRS, 6-ton"
 },
 {
  "row": "L-S-47",
  "code": "ZD",
  "group": "Steam, standard classes",
  "gauge": "2 ft 6 in gauge",
  "type": "4-6-2",
  "built": "none built",
  "note": "IRS, 8-ton"
 },
 {
  "row": "L-S-48",
  "code": "ZE",
  "group": "Steam, standard classes",
  "gauge": "2 ft 6 in gauge",
  "type": "2-8-2",
  "built": "no quantity given",
  "note": "IRS, 8-ton"
 },
 {
  "row": "L-S-49",
  "code": "ZF",
  "group": "Steam, standard classes",
  "gauge": "2 ft 6 in gauge",
  "type": "2-6-2T",
  "built": "no quantity given",
  "note": "IRS, 8-ton"
 },
 {
  "row": "L-S-50",
  "code": "QA",
  "group": "Steam, standard classes",
  "gauge": "2 ft gauge",
  "type": "2-6-2",
  "built": "none built (group heading)",
  "note": "IRS, 4.5-ton axle load; listed under the 2 ft gauge heading"
 },
 {
  "row": "L-S-51",
  "code": "QB",
  "group": "Steam, standard classes",
  "gauge": "2 ft gauge",
  "type": "2-6-2",
  "built": "none built (group heading)",
  "note": "IRS, 6-ton"
 },
 {
  "row": "L-S-52",
  "code": "QC",
  "group": "Steam, standard classes",
  "gauge": "2 ft gauge",
  "type": "2-8-2",
  "built": "none built (group heading)",
  "note": "IRS, 6-ton"
 }
];

  // Classes the article names in prose with no table row (research.md L-W-23, L-W-24, L-W-M09).
  var PROSE = [
    { row: "L-W-24", code: "WCDS-6", group: "Named in prose only", text: "A YDM-4 converted in 2009 to a broad-gauge shunter by Golden Rock Railway Workshop and delivered to RITES; the C stands for \u201cconverted\u201d." },
    { row: "L-W-23", code: "WAG5HA", group: "Named in prose only", text: "The first battery and AC dual shunter, introduced in 2020 by Southern Railway; the H stands for \u201chybrid\u201d. Printed without a hyphen." },
    { row: "L-W-M09", code: "WRD-1", group: "Named in prose only", text: "Diesel-mechanical railcars from Commonwealth Engineering, Australia, 1958: 400 hp, 83 seats, 110 km/h; the article gives an \u201cunknown number\u201d." }
  ];

  // Multiple units get no rows: the article gives code ranges and names only.
  var UNITS = "Multiple units have no rows here because the article gives none: it says DC units are classed WCU-1 to WCU-15 and AC units WAU-1 to WAU-4, and it names DEMU and DHMU, diesel units with electric and hydraulic transmission, without class codes (research.md L-W-M01, L-W-M02, L-W-M07). Vande Bharat and other trainsets are in the rolling stock section, not here.";

  var ROSTER_SRC = "WP-LOCOS";
  sources[ROSTER_SRC] = {
    title: "Wikipedia, \"Locomotives of India\", revision of 18 Nov 2026 (id 1386439589), read 2026-11-23: its six class tables and its steam lists.",
    conf: "secondary",
    year: "2026"
  };

  Rails.data.locos = { scheme: scheme, classes: classes, sources: sources,
                       roster: ROSTER, steam: STEAM, prose: PROSE, units: UNITS, rosterSrc: ROSTER_SRC };

  // Merged only when absent, so slice 2 rewriting sources.js never loses a row
  // and this file never overwrites one.
  var shared = Rails.data.sources = Rails.data.sources || {};
  Object.keys(sources).forEach(function (id) {
    if (!shared[id]) shared[id] = sources[id];
  });
})();
