/* ============================================================================
   RAILS · DATA · GLOSSARY
   ----------------------------------------------------------------------------
   Every abbreviation used in reference sections 2-5, for section 9 to render
   and for each <abbr title> in index.html to match.

     · EXPANSION  only as research.md spells it out, with the row it is in.
                  Where research.md uses the letters but never expands them,
                  `expansion` is null and `note` says what the letters are used
                  for instead. A guessed expansion would be the one claim on the
                  page with no source behind it.
     · TITLE      an <abbr> carries `expansion` as its title, or for a null one
                  `note` plus " (letters not spelled out in research.md)".
                  build/verify_reference.py holds the page to that rule.
     · SENSES     one entry per meaning, so "AC" appears twice: air-conditioned
                  in a coach code, and the letter for AC traction.

   Not abbreviations for this file: SI unit symbols (mm, km/h, kV, t), source
   ids inside citations (they resolve in data/sources.js), and codes the page
   decodes where they stand (class, wagon and coach codes, their letters, form
   numbers).

   Public namespace: window.Rails.data.glossary
   ========================================================================== */
(function () {
  "use strict";

  var NOT_EXPANDED = " (letters not spelled out in research.md)";

  var entries = [
    { id: "ac-air", abbr: "AC", expansion: "air-conditioned", rows: ["RS-16"], note: "In coach codes and names." },
    { id: "ac-current", abbr: "AC", expansion: null, rows: ["L-03", "C17-14"], note: "A in a locomotive class code, and the 25 kV supply on Southern Railway" },
    { id: "acc", abbr: "ACC", expansion: null, rows: ["O6-06"], note: "The approval that extended the Railway Board Chairman & CEO's term" },
    { id: "adrm", abbr: "ADRM", expansion: null, rows: ["O6-41"], note: "A post below the DRM; Jabalpur's directory lists two" },
    { id: "blw", abbr: "BLW", expansion: "Banaras Locomotive Works", rows: ["O6-50", "O6-52"], note: "" },
    { id: "bslb", abbr: "BSLB", expansion: "Block Section Limit Board", rows: ["C3-127", "C8-36"], note: "" },
    { id: "cag", abbr: "CAG", expansion: null, rows: ["O6-58"], note: "The auditor whose report gives the count of railway PSUs" },
    { id: "ceo", abbr: "CEO", expansion: null, rows: ["O6-02", "O6-05"], note: "The role the Railway Board's Chairman acts in" },
    { id: "clw", abbr: "CLW", expansion: "Chittaranjan Locomotive Works", rows: ["O6-50", "O6-52"], note: "" },
    { id: "cms", abbr: "CMS", expansion: "cast manganese steel", rows: ["T-50"], note: "" },
    { id: "concor", abbr: "CONCOR", expansion: "Container Corporation of India", rows: ["O6-59"], note: "" },
    { id: "cris", abbr: "CRIS", expansion: "Centre for Railway Information Systems", rows: ["O6-58"], note: "" },
    { id: "crs", abbr: "CRS", expansion: "Commission of Railway Safety", rows: ["O6-70", "O6-73"], note: "" },
    { id: "cse", abbr: "CSE", expansion: "Civil Services Examination", rows: ["O6-17"], note: "" },
    { id: "ctc", abbr: "CTC", expansion: null, rows: ["C9-24"], note: "The system whose operator may run a whole automatic section" },
    { id: "cwr", abbr: "CWR", expansion: null, rows: ["T-19"], note: "An LWR continued through station yards, points and crossings included" },
    { id: "dc", abbr: "DC", expansion: null, rows: ["L-03"], note: "C in a locomotive class code" },
    { id: "dcm", abbr: "DCM", expansion: null, rows: ["O6-41", "O6-42"], note: "Part of the title Sr DCM, who heads the commercial department at a division" },
    { id: "dee", abbr: "DEE", expansion: null, rows: ["O6-41", "O6-44"], note: "Part of the title Sr DEE, the electrical post at a division" },
    { id: "demu", abbr: "DEMU", expansion: null, rows: ["OP-02"], note: "Passenger trains numbered with a leading 7" },
    { id: "den", abbr: "DEN", expansion: null, rows: ["O6-41", "O6-44"], note: "Part of the title Sr DEN, the civil engineering post at a division" },
    { id: "dfm", abbr: "DFM", expansion: null, rows: ["O6-41", "O6-44"], note: "Part of the title Sr DFM, the accounts and finance post at a division" },
    { id: "dlw", abbr: "DLW", expansion: "Diesel Locomotive Works", rows: ["O6-53"], note: "" },
    { id: "dme", abbr: "DME", expansion: null, rows: ["O6-41", "O6-44"], note: "Part of the title Sr DME, the rolling stock maintenance post at a division" },
    { id: "dmm", abbr: "DMM", expansion: "Divisional Material Manager", rows: ["O6-43"], note: "" },
    { id: "dmu", abbr: "DMU", expansion: null, rows: ["RS-13"], note: "A self-propelled unit ICF builds" },
    { id: "dmw", abbr: "DMW", expansion: null, rows: ["O6-53"], note: "The former name of Patiala Locomotive Works" },
    { id: "dom", abbr: "DOM", expansion: null, rows: ["O6-41", "O6-42"], note: "Part of the title Sr DOM, who heads the operating department at a division" },
    { id: "dpo", abbr: "DPO", expansion: null, rows: ["O6-41", "O6-44"], note: "Part of the title Sr DPO, the staff post at a division" },
    { id: "drm", abbr: "DRM", expansion: null, rows: ["O6-31", "O6-40"], note: "The overall in-charge of a division" },
    { id: "dste", abbr: "DSTE", expansion: null, rows: ["O6-41", "O6-44"], note: "Part of the title Sr DSTE, the signalling and telecom post at a division" },
    { id: "easy", abbr: "EASY", expansion: null, rows: ["Sources"], note: "Part of the name MADE EASY, a source for the IRMS recruitment rules" },
    { id: "ei", abbr: "EI", expansion: "Electronic Interlocking", rows: ["ST-174", "ST-181"], note: "" },
    { id: "emu", abbr: "EMU", expansion: null, rows: ["RS-14", "C9-14"], note: "Self-propelled multiple-unit stock" },
    { id: "en", abbr: "EN", expansion: null, rows: ["T-15"], note: "The prefix of EN 13481, the standard modern fastenings are approved to" },
    { id: "erc", abbr: "ERC", expansion: "Elastic Rail Clip", rows: ["T-14", "T-15"], note: "" },
    { id: "ese", abbr: "ESE", expansion: null, rows: ["O6-17"], note: "The examination that recruits IRMS engineering and stores officers" },
    { id: "ftc", abbr: "FTC", expansion: "fit for track circuiting", rows: ["T-12"], note: "" },
    { id: "fy", abbr: "FY", expansion: "Financial Year", rows: ["O6-50", "O6-51"], note: "" },
    { id: "gr", abbr: "GR", expansion: "General Rule", rows: ["Sources"], note: "Binds every Indian Railways open line." },
    { id: "hg", abbr: "HG", expansion: null, rows: ["ST-102"], note: "Halt station category, HG-1 to HG-3" },
    { id: "ib", abbr: "IB", expansion: "Intermediate Block", rows: ["C3-66", "C3-94"], note: "" },
    { id: "icf", abbr: "ICF", expansion: "Integral Coach Factory", rows: ["RS-10"], note: "" },
    { id: "iit", abbr: "IIT", expansion: null, rows: ["Sources"], note: "Part of the name of the SATHEE (IIT Kanpur) exam pages that list the production units" },
    { id: "iras", abbr: "IRAS", expansion: null, rows: ["O6-07", "O6-14"], note: "One of the eight services merged into the IRMS: accounts" },
    { id: "ircon", abbr: "IRCON", expansion: "Ircon International", rows: ["O6-59"], note: "" },
    { id: "irctc", abbr: "IRCTC", expansion: "Indian Railway Catering and Tourism Corporation", rows: ["O6-59"], note: "" },
    { id: "irfc", abbr: "IRFC", expansion: "Indian Railway Finance Corporation", rows: ["O6-59"], note: "" },
    { id: "irhs", abbr: "IRHS", expansion: "Indian Railway Health Service", rows: ["O6-15"], note: "" },
    { id: "irms", abbr: "IRMS", expansion: "Indian Railway Management Service", rows: ["O6-10", "O6-15"], note: "" },
    { id: "irps", abbr: "IRPS", expansion: null, rows: ["O6-14"], note: "One of the eight services merged into the IRMS: personnel" },
    { id: "irse", abbr: "IRSE", expansion: "Indian Railway Service of Engineers", rows: ["O6-07", "O6-14"], note: "" },
    { id: "irsee", abbr: "IRSEE", expansion: "Indian Railway Service of Electrical Engineers", rows: ["O6-14"], note: "" },
    { id: "irsem", abbr: "IRSEM", expansion: null, rows: ["Sources"], note: "The signal engineering manual; parts of it that opened were read for the stations section" },
    { id: "irsme", abbr: "IRSME", expansion: null, rows: ["O6-14"], note: "One of the eight services merged into the IRMS: mechanical engineers" },
    { id: "irss", abbr: "IRSS", expansion: null, rows: ["O6-14"], note: "One of the eight services merged into the IRMS: stores" },
    { id: "irsse", abbr: "IRSSE", expansion: null, rows: ["O6-14"], note: "One of the eight services merged into the IRMS: signal engineers" },
    { id: "irts", abbr: "IRTS", expansion: "Indian Railway Traffic Service", rows: ["O6-14"], note: "" },
    { id: "krcl", abbr: "KRCL", expansion: "Konkan Railway Corporation", rows: ["O6-60"], note: "" },
    { id: "lhb", abbr: "LHB", expansion: "Linke Hofmann Busch", rows: ["RS-11"], note: "The German firm whose coach design ICF builds; L in a coach code." },
    { id: "lwr", abbr: "LWR", expansion: null, rows: ["T-19"], note: "A welded rail whose central part does not move longitudinally with temperature" },
    { id: "made", abbr: "MADE", expansion: null, rows: ["Sources"], note: "Part of the name MADE EASY, a source for the IRMS recruitment rules" },
    { id: "mcf", abbr: "MCF", expansion: null, rows: ["O6-51", "O6-52"], note: "The coach production unit at Rae Bareli" },
    { id: "memu", abbr: "MEMU", expansion: "mainline EMU", rows: ["RS-13"], note: "ICF's gloss; passenger trains numbered with a leading 6." },
    { id: "mrvc", abbr: "MRVC", expansion: "Mumbai Railway Vikas Corporation", rows: ["O6-60"], note: "" },
    { id: "ncr", abbr: "NCR", expansion: null, rows: ["Sources"], note: "A railway whose history document of the RPF is a source" },
    { id: "nftc", abbr: "NFTC", expansion: null, rows: ["T-12"], note: "The other marking painted on a PSC sleeper after its resistance test" },
    { id: "nsg", abbr: "NSG", expansion: null, rows: ["ST-102"], note: "Non-suburban station category, NSG-1 to NSG-6" },
    { id: "ohe", abbr: "OHE", expansion: "overhead equipment", rows: ["C17-02", "C17-14"], note: "C17-02 uses the phrase and C17-14 the letters for the same thing." },
    { id: "pce", abbr: "PCE", expansion: null, rows: ["T-34"], note: "The officer whose approval a 1 in 8.5 turnout off straight track needs" },
    { id: "pi", abbr: "PI", expansion: "Panel Interlocking", rows: ["ST-173"], note: "" },
    { id: "pib", abbr: "PIB", expansion: null, rows: ["Sources"], note: "The source of the releases on the Railway Board, the IRMS and the output figures" },
    { id: "plw", abbr: "PLW", expansion: "Patiala Locomotive Works", rows: ["O6-50", "O6-52"], note: "" },
    { id: "psc", abbr: "PSC", expansion: "pre-stressed concrete", rows: ["T-11"], note: "" },
    { id: "psu", abbr: "PSU", expansion: "public sector undertaking", rows: ["O6-58", "O6-59"], note: "" },
    { id: "rcc", abbr: "RCC", expansion: null, rows: ["T-37"], note: "The preferred material for kilometre and gradient posts" },
    { id: "rcf", abbr: "RCF", expansion: "Rail Coach Factory", rows: ["O6-51", "O6-52"], note: "" },
    { id: "rdso", abbr: "RDSO", expansion: null, rows: ["T-21", "RS-01"], note: "Issues the speed certificate for nominated stock and the electric-locomotive haulage booklet" },
    { id: "rfid", abbr: "RFID", expansion: "Radio Frequency Identification", rows: ["KV-14", "KV-08"], note: "The tags on the sleepers that tell Kavach where the train is." },
    { id: "rites", abbr: "RITES", expansion: null, rows: ["O6-59"], note: "One of the seven listed railway PSUs" },
    { id: "rlda", abbr: "RLDA", expansion: "Rail Land Development Authority", rows: ["O6-58"], note: "" },
    { id: "rpf", abbr: "RPF", expansion: "Railway Protection Force", rows: ["O6-80", "O6-81"], note: "" },
    { id: "rri", abbr: "RRI", expansion: "Route Relay Interlocking", rows: ["ST-173"], note: "" },
    { id: "rvnl", abbr: "RVNL", expansion: "Rail Vikas Nigam Limited", rows: ["O6-59"], note: "" },
    { id: "rwf", abbr: "RWF", expansion: "Rail Wheel Factory", rows: ["O6-52", "O6-54"], note: "" },
    { id: "rwp", abbr: "RWP", expansion: "Rail Wheel Plant", rows: ["O6-55"], note: "" },
    { id: "sathee", abbr: "SATHEE", expansion: null, rows: ["Sources"], note: "The exam-prep site whose pages list the production units" },
    { id: "sej", abbr: "SEJ", expansion: "switch expansion joint", rows: ["T-50"], note: "" },
    { id: "sg", abbr: "SG", expansion: null, rows: ["ST-102"], note: "Suburban station category, SG-1 to SG-3" },
    { id: "sil", abbr: "SIL", expansion: "Safety Integrity Level", rows: ["KV-14", "KV-13", "OP-31"], note: "Kavach's specification rates each function SIL-4 or non-SIL; the Loco Pilot's panel is SIL-2." },
    { id: "slb", abbr: "SLB", expansion: "Shunting Limit Board", rows: ["C3-125", "C3-126"], note: "" },
    { id: "slr", abbr: "SLR", expansion: null, rows: ["RS-42"], note: "A coach type in RDSO's design-case passenger train" },
    { id: "sos", abbr: "SOS", expansion: "Save Our Souls", rows: ["KV-14", "KV-45"], note: "A Kavach message that brakes every Kavach train near its source." },
    { id: "spad", abbr: "SPAD", expansion: "signal passing at danger", rows: ["OP-31", "OP-30"], note: "Running past a Stop signal at danger without proper authority (OP-30)." },
    { id: "spart", abbr: "SPART", expansion: "accident relief train", rows: ["RS-13"], note: "ICF's gloss, not a letter-by-letter expansion." },
    { id: "spc", abbr: "SPC", expansion: null, rows: ["RS-41"], note: "The Vande Bharat coupler type in RDSO's buffer-stop specification" },
    { id: "spic", abbr: "SPIC", expansion: "inspection car", rows: ["RS-13"], note: "ICF's gloss, not a letter-by-letter expansion." },
    { id: "sr", abbr: "SR", expansion: "Subsidiary Rule", rows: ["Sources"], note: "Binds one zone. research.md also writes \"On SR\" for Southern Railway; this page spells the zone out instead." },
    { id: "swr", abbr: "SWR", expansion: null, rows: ["T-19"], note: "Welded rail that expands and contracts throughout its length with temperature" },
    { id: "tao", abbr: "TAO", expansion: null, rows: ["RS-02"], note: "Part of the label \"WAG-5 (TAO motors)\" in RDSO's weight table" },
    { id: "tcas", abbr: "TCAS", expansion: "Train Collision Avoidance System", rows: ["KV-01", "KV-14"], note: "Kavach's former name." },
    { id: "tlc", abbr: "TLC", expansion: "Traction Loco Controller", rows: ["C17-05"], note: "Books electric locomotives and crews." },
    { id: "tpc", abbr: "TPC", expansion: "Traction Power Controller", rows: ["C17-05"], note: "Controls power on the traction distribution system." },
    { id: "tvu", abbr: "TVU", expansion: "Train Vehicle Unit", rows: ["T-53"], note: "" },
    { id: "uhf", abbr: "UHF", expansion: "Ultra-High Frequency", rows: ["KV-14", "KV-11"], note: "Kavach's radio band, 406 to 470 MHz." },
    { id: "uic", abbr: "UIC", expansion: null, rows: ["T-07", "T-08"], note: "In the rail profile name UIC 60, since replaced by 60 E1" },
    { id: "uts", abbr: "UTS", expansion: null, rows: ["T-06", "T-10"], note: "The rail grade, as in 60 kg 90 UTS rail" },
    { id: "vdu", abbr: "VDU", expansion: "Visual Display Unit", rows: ["ST-200"], note: "" }
  ];

  entries.forEach(function (e) { e.title = e.expansion || e.note + NOT_EXPANDED; });

  Rails.data.glossary = entries;
})();
