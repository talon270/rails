/* ============================================================================
   RAILS · DATA · ZONES AND DIVISIONS
   ----------------------------------------------------------------------------
   · ASOF       the date the list was checked, and what it was checked against
   · SOURCES    ids registered into Rails.data.sources (this file adds them so
                that sources.js, which slice 2 rewrites, never has to know)
   · GROUPS     five colour groups; colour is a region, not a zone
   · ZONES      17 zones that have divisions, plus Konkan Railway (regions)
   · DIVISIONS  one row per division HQ: city-level lon/lat, source, confidence
   · EXCLUDED   what other sources count that this map does not, and why

   Public namespace: window.Rails.data.zones
   ========================================================================== */
(function () {
  "use strict";

  /* Checked 2026-10-29. Every division below is `secondary`: none was read in a
     Railway Board or gazette document. PIB's pages returned HTTP 403 to the
     fetch tool, so the two PIB releases are listed as corroboration seen in
     search results, not as sources read. The list matches Wikipedia's table
     (72 rows, last edited 2026-10-19) and, with Konkan Railway's two regions
     taken out, the 70 you get from the Railway Year Book 2024-25's 69
     divisions plus Rayagada (count as reported by a secondary guide). */
  var ASOF = {
    date: "2026-10-29",
    label: "29 Oct 2026",
    against: "Wikipedia's zone table (last edited 19 Oct 2026) and its South Coast Railway article; PIB releases seen in search results but not opened (HTTP 403)",
    expected: { zones: 17, divisions: 70, regions: 2 }
  };

  Rails.data.sources = Rails.data.sources || {};
  // `year` is what a citation prints after the clause, as in data/sources.js: the year
  // the source describes, or when an undated page was read (PLAN-round2.md B6).
  var S = {
    "WIKI-ZONES": { title: "Wikipedia, Zones and divisions of Indian Railways, last edited 2026-10-19, read 2026-10-29", conf: "secondary", year: "2026" },
    "WIKI-SCOR": { title: "Wikipedia, South Coast Railway zone, read 2026-10-29", conf: "secondary", year: "2026" },
    "WIKI-JAMMU": { title: "Wikipedia, Jammu railway division, seen in search results 2026-10-29, page not opened (inaugurated 6 Jan 2025, carved from Firozpur)", conf: "secondary", year: "undated, read 2026" },
    "PIB-2100854": { title: "PIB release PRID 2100854 (Cabinet, Feb 2025): truncated Waltair retained as Visakhapatnam; Rayagada under East Coast Railway. Seen in search results; fetch returned 403, not read.", conf: "secondary", year: "2025" },
    "PIB-2256199": { title: "PIB release PRID 2256199 (28 Apr 2026): gazette notification for the South Coast Railway zone, effective 1 June 2026. Seen in search results; fetch returned 403, not read.", conf: "secondary", year: "2026" }
  };
  Object.keys(S).forEach(function (k) { Rails.data.sources[k] = S[k]; });

  /* Colour is a region because 17 hues cannot be told apart on a dot, and red,
     yellow, green and white are reserved for signal aspects. The zone code is
     always printed next to the dot's name, so colour is never the only cue. */
  var GROUPS = {
    north: "North", east: "East and North-East", central: "Central", south: "South", west: "West"
  };

  var ZONES = [
    { code: "NR", name: "Northern Railway", hq: "Delhi", group: "north" },
    { code: "NER", name: "North Eastern Railway", hq: "Gorakhpur", group: "north" },
    { code: "NWR", name: "North Western Railway", hq: "Jaipur", group: "north" },
    { code: "NCR", name: "North Central Railway", hq: "Prayagraj", group: "north" },
    { code: "NFR", name: "Northeast Frontier Railway", hq: "Guwahati", group: "east" },
    { code: "ER", name: "Eastern Railway", hq: "Kolkata", group: "east" },
    { code: "SER", name: "South Eastern Railway", hq: "Kolkata", group: "east" },
    { code: "ECR", name: "East Central Railway", hq: "Hajipur", group: "east" },
    { code: "ECoR", name: "East Coast Railway", hq: "Bhubaneswar", group: "east" },
    { code: "WCR", name: "West Central Railway", hq: "Jabalpur", group: "central" },
    { code: "SECR", name: "South East Central Railway", hq: "Bilaspur", group: "central" },
    { code: "SCR", name: "South Central Railway", hq: "Secunderabad", group: "central" },
    { code: "SR", name: "Southern Railway", hq: "Chennai", group: "south" },
    { code: "SWR", name: "South Western Railway", hq: "Hubballi", group: "south" },
    { code: "SCoR", name: "South Coast Railway", hq: "Visakhapatnam", group: "south",
      note: "In operation since 1 June 2026. Headquarters are temporary, at Siripuram, Visakhapatnam; the permanent building is under construction." },
    { code: "WR", name: "Western Railway", hq: "Mumbai (Churchgate)", group: "west" },
    { code: "CR", name: "Central Railway", hq: "Mumbai (CSMT)", group: "west" },
    { code: "KR", name: "Konkan Railway", hq: "Navi Mumbai", group: "west", corporation: true,
      note: "A corporation that runs on IR rules, not a zone with divisions. Ratnagiri and Karwar are its two regions, drawn as dashed dots and not counted in the 70." }
  ];

  // d(zone, name, hq, lon, lat, extra): city-level coordinates, good to about 0.1 degree.
  var rows = [];
  function d(zone, name, hq, lon, lat, extra) {
    var r = { id: (zone + "-" + name).toLowerCase().replace(/[^a-z0-9]+/g, "-"), zone: zone, name: name, hq: hq,
              lon: lon, lat: lat, src: "WIKI-ZONES", conf: "secondary" };
    for (var k in extra) r[k] = extra[k];
    rows.push(r);
  }

  d("NR", "Delhi", "New Delhi", 77.22, 28.64);
  d("NR", "Ambala", "Ambala", 76.78, 30.37);
  d("NR", "Firozpur", "Firozpur", 74.61, 30.93);
  d("NR", "Lucknow", "Lucknow", 80.95, 26.85);
  d("NR", "Moradabad", "Moradabad", 78.78, 28.84);
  d("NR", "Jammu", "Jammu", 74.87, 32.73, { src: "WIKI-JAMMU", note: "Newest NR division: inaugurated 6 January 2025, carved from Firozpur. Older pages still say NR has five." });

  d("NER", "Izzatnagar", "Bareilly", 79.43, 28.37);
  d("NER", "Lucknow", "Lucknow", 80.95, 26.85);
  d("NER", "Varanasi", "Varanasi", 83.01, 25.32);

  d("NFR", "Alipurduar", "Alipurduar", 89.53, 26.49);
  d("NFR", "Katihar", "Katihar", 87.57, 25.54);
  d("NFR", "Lumding", "Lumding", 93.17, 25.75);
  d("NFR", "Rangiya", "Rangiya", 91.63, 26.45);
  d("NFR", "Tinsukia", "Tinsukia", 95.36, 27.49);

  d("ER", "Asansol", "Asansol", 86.98, 23.68);
  d("ER", "Howrah", "Howrah", 88.32, 22.59);
  d("ER", "Malda", "Malda Town", 88.14, 25.0);
  d("ER", "Sealdah", "Kolkata", 88.37, 22.57);

  d("SER", "Adra", "Adra", 86.67, 23.5);
  d("SER", "Chakradharpur", "Chakradharpur", 85.63, 22.68);
  d("SER", "Kharagpur", "Kharagpur", 87.32, 22.35);
  d("SER", "Ranchi", "Ranchi", 85.31, 23.34);

  d("SCR", "Secunderabad", "Secunderabad", 78.5, 17.44);
  d("SCR", "Hyderabad", "Hyderabad", 78.47, 17.39);
  d("SCR", "Nanded", "Nanded", 77.32, 19.15);

  d("SR", "Chennai", "Chennai", 80.27, 13.08);
  d("SR", "Madurai", "Madurai", 78.12, 9.92);
  d("SR", "Palakkad", "Palakkad", 76.65, 10.78);
  d("SR", "Salem", "Salem", 78.15, 11.66);
  d("SR", "Thiruvananthapuram", "Thiruvananthapuram", 76.95, 8.49);
  d("SR", "Tiruchirappalli", "Tiruchirappalli", 78.69, 10.8);

  d("CR", "Bhusawal", "Bhusawal", 75.78, 21.05);
  d("CR", "Mumbai", "Mumbai (CSMT)", 72.84, 18.94);
  d("CR", "Nagpur", "Nagpur", 79.09, 21.15);
  d("CR", "Pune", "Pune", 73.87, 18.53);
  d("CR", "Solapur", "Solapur", 75.91, 17.66);

  d("WR", "Ahmedabad", "Ahmedabad", 72.58, 23.02);
  d("WR", "Bhavnagar", "Bhavnagar", 72.15, 21.76);
  d("WR", "Mumbai", "Mumbai Central", 72.82, 18.97);
  d("WR", "Rajkot", "Rajkot", 70.8, 22.3);
  d("WR", "Ratlam", "Ratlam", 75.04, 23.33);
  d("WR", "Vadodara", "Vadodara", 73.18, 22.31);

  d("NWR", "Ajmer", "Ajmer", 74.64, 26.45);
  d("NWR", "Bikaner", "Bikaner", 73.31, 28.02);
  d("NWR", "Jaipur", "Jaipur", 75.79, 26.92);
  d("NWR", "Jodhpur", "Jodhpur", 73.02, 26.29);

  d("SWR", "Bengaluru", "Bengaluru", 77.57, 12.98);
  d("SWR", "Hubballi", "Hubballi", 75.12, 15.36);
  d("SWR", "Mysuru", "Mysuru", 76.65, 12.3);

  d("WCR", "Bhopal", "Bhopal", 77.41, 23.26);
  d("WCR", "Jabalpur", "Jabalpur", 79.95, 23.18);
  d("WCR", "Kota", "Kota", 75.84, 25.18);

  d("NCR", "Agra", "Agra", 78.01, 27.18);
  d("NCR", "Jhansi", "Jhansi", 78.57, 25.45);
  d("NCR", "Prayagraj", "Prayagraj", 81.84, 25.43);

  d("SECR", "Bilaspur", "Bilaspur", 82.15, 22.08);
  d("SECR", "Nagpur", "Nagpur", 79.09, 21.15);
  d("SECR", "Raipur", "Raipur", 81.63, 21.25);

  d("ECoR", "Khurda Road", "Khurda Road", 85.62, 20.18, { note: "Reorganised in the 2026 split: 115 route-km of the old Waltair division joined it (Wikipedia, secondary)." });
  d("ECoR", "Sambalpur", "Sambalpur", 83.97, 21.47);
  d("ECoR", "Rayagada", "Rayagada", 83.42, 19.17, {
    src: "WIKI-SCOR", also: ["PIB-2100854"], routeKm: 541,
    note: "New in 2026, carved from Waltair. 541 route-km is Wikipedia's figure. A Feb 2025 PIB summary said about 680 km, which was the plan before the split was settled. The Singapore Road to Vizianagaram section is the boundary with Visakhapatnam."
  });

  d("ECR", "Danapur", "Danapur", 85.04, 25.63);
  d("ECR", "Dhanbad", "Dhanbad", 86.43, 23.8);
  d("ECR", "Mughalsarai", "Pt. Deen Dayal Upadhyaya Jn", 83.12, 25.28);
  d("ECR", "Samastipur", "Samastipur", 85.78, 25.86);
  d("ECR", "Sonpur", "Sonpur", 85.18, 25.69);

  d("SCoR", "Guntakal", "Guntakal", 77.38, 15.17, { src: "WIKI-SCOR", also: ["PIB-2256199"], routeKm: 1346, note: "Moved from South Central Railway on 1 June 2026." });
  d("SCoR", "Guntur", "Guntur", 80.44, 16.31, { src: "WIKI-SCOR", also: ["PIB-2256199"], routeKm: 613, note: "Moved from South Central Railway on 1 June 2026." });
  d("SCoR", "Vijayawada", "Vijayawada", 80.62, 16.52, { src: "WIKI-SCOR", also: ["PIB-2256199"], routeKm: 1111, note: "Moved from South Central Railway on 1 June 2026." });
  d("SCoR", "Visakhapatnam", "Visakhapatnam", 83.22, 17.69, {
    src: "WIKI-SCOR", also: ["PIB-2100854", "PIB-2256199"], routeKm: 450,
    note: "The truncated Waltair division, renamed. Sources disagree on its size: Wikipedia gives 450 route-km, a PIB summary about 410 km. Unresolved. Wikipedia's own three-way split of Waltair's 1,106 km sums to 1,116, so treat every figure here as approximate."
  });

  d("KR", "Ratnagiri", "Ratnagiri", 73.3, 16.99, { kind: "region" });
  d("KR", "Karwar", "Karwar", 74.13, 14.81, { kind: "region" });

  var EXCLUDED = [
    { what: "Metro Railway, Kolkata", why: "Wikipedia counts it as a zone (its total is 19); it has no divisions and is a metro, which PLAN-rails.md puts out of scope." },
    { what: "Waltair division", why: "Gone as a name: the truncated remainder is Visakhapatnam, the rest became Rayagada (ECoR) and part of Khurda Road. Older pages and timetables still say Waltair." }
  ];

  Rails.data.zones = { asOf: ASOF, groups: GROUPS, zones: ZONES, divisions: rows, excluded: EXCLUDED };
})();
