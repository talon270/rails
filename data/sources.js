/* ============================================================================
   RAILS · DATA · SOURCES
   ----------------------------------------------------------------------------
   Every entry elsewhere carries a `src` id that must resolve here, and a `conf`
   of "primary" (checked against G&SR, IRSEM or a manual) or "secondary" (IRFCA
   or Wikipedia only; rendered with the gold tag).

   This file holds the documents the signs catalogue and reference sections 1-5
   and 8 cite, copied from the Sources tables of research.md. data/locos.js and
   data/zones.js add their own ids to this table when they load, so it is
   extended, never replaced.

   `year` is what a citation on the page prints after the clause: the year the
   document describes. For a rulebook that is its latest correction slip, not
   1976; for an undated web page it says so and gives the year it was read.

   Public namespace: window.Rails.data.sources
   ========================================================================== */
(function () {
  "use strict";

  // Page numbers in research.md are PDF page indexes, not the printed folio.
  // A General Rule binds every open line; a Subsidiary Rule (SR) binds one zone,
  // so each sign entry carries a `scope` and the card says whose rule it is.
  Rails.data.sources = {
    "GSR-SR": {
      title: "Indian Railways (Open Lines) General Rules (1976) with the Subsidiary Rules and Appendix of Southern Railway, reprint 2018, correction memos up to No. 02/2023 (26.02.2023)",
      conf: "primary",
      year: "2023"
    },
    "GSR-WR": {
      title: "General Rules for Indian Railways with the Subsidiary Rules of Western Railway, 2008, corrected up to CS No. 91 (03.08.2023). The newest GR text of the copies read",
      conf: "primary",
      year: "2023"
    },
    "GSR-SCR": {
      title: "General Rules for Indian Railways with Subsidiary Rules and Special Instructions of South Central Railway, 2008, including A.S. No. 16 (06.07.2015). Its cover calls it educational reference only",
      conf: "primary",
      year: "2015"
    },
    "GSR-CR": {
      title: "Indian Railways (Open Lines) General Rules and Subsidiary Rules of the Central Railway, 2020, diglot. The text layer is OCR of a scan, so every number cited from it was checked against the page image",
      conf: "primary",
      year: "2020"
    },
    "GR-DFC": {
      title: "General Rules for Dedicated Freight Corridor Railway with Subsidiary Rules, DFCCIL 2018 (G.S.R. 765(E), 10.08.2018). It governs the DFC, not Indian Railways open lines",
      conf: "primary",
      year: "2018"
    },

    // Track, rolling stock and operations (research.md chapters T, RS, OP).
    "IRPWM-2024": {
      title: "Indian Railways Permanent Way Manual 2024, IRICEN Pune for the Railway Board; PDF created 25.09.2024. Broad gauge only. Every row citing it was rechecked on 3 Dec 2026 in IRICEN's copy corrected up to correction slip 16 (30.09.2026); a later slip is not reflected",
      conf: "primary",
      year: "2024"
    },
    "IRPWM-2020": {
      title: "Indian Railways Permanent Way Manual, redrafted 2020 edition, third-party uploads. Cross-check only: nothing rests on it alone",
      conf: "primary",
      year: "2020"
    },
    "RB-WMM-2015": {
      title: "Maintenance Manual for Wagons, IRCAMTECH, December 2015, Ministry of Railways (Railway Board). Its figures are as of 2015; it defers to RDSO's later instructions",
      conf: "primary",
      year: "2015"
    },
    "RDSO-PUB0002": {
      title: "RDSO, Haulage Capacity of Electric Locomotives, PUB0002 Rev. 0; PDF created 29.06.2016. Introduction, index and table headers read; the load tables were not transcribed",
      conf: "primary",
      year: "2016"
    },
    "ICF-ABOUT": {
      title: "Integral Coach Factory, \"About ICF\", last reviewed 22.11.2025. A production unit describing itself: its records are its own claims",
      conf: "primary",
      year: "2025"
    },
    "ICF-SHELL": {
      title: "Integral Coach Factory, Rolling Stock Department (Mechanical) overview, last reviewed 16.11.2022",
      conf: "primary",
      year: "2022"
    },
    "ICF-OUTTURN": {
      title: "Integral Coach Factory, \"Physical despatch of coaches and EMUs\". Undated; read 2026-10-29. Coach type codes only, with no key to the letters",
      conf: "primary",
      year: "undated, read 2026"
    },
    "PIB-65917": {
      title: "PIB, Ministry of Railways, \"Railways to Switch to 'Five' - Digit System for Numbering all its Passenger Carrying Trains from December 2010\", 23.09.2010",
      conf: "primary",
      year: "2010"
    },
    "PIB-67228": {
      title: "PIB, Ministry of Railways, \"Five Digit Numbering Scheme for Trains to be Effective from 20th December 2010\", 18.11.2010",
      conf: "primary",
      year: "2010"
    },
    "PIB-68597": {
      title: "PIB, Ministry of Railways, \"IRCTC's Website and 139 Rail Sampark Reorient to Five Digits Train Numbers\", 20.12.2010",
      conf: "primary",
      year: "2010"
    },
    "PIB-188609": {
      title: "PIB, Prime Minister's Office, \"India's First Semi High Speed Train, 'Vande Bharat Express' to be flagged off by PM tomorrow\", 14.02.2019",
      conf: "primary",
      year: "2019"
    },
    "PIB-VB-2026": {
      title: "PIB backgrounder, \"Vande Bharat Express: Modernising Inter-City Rail Mobility in India\", 16.01.2026. Written before the Vande Bharat Sleeper's planned January 2026 launch",
      conf: "primary",
      year: "2026"
    },
    "RDSO-KAVACH-SRS": {
      title: "RDSO, System Requirement Specification of KAVACH (The Indian Railway ATP), RDSO/SPN/196/2020 Version 4.0, Amendment 3, effective 07.06.2024. A specification: what Kavach must do, not what fitted units do",
      conf: "primary",
      year: "2024"
    },
    "SCR-KAVACH-TM": {
      title: "Training Module on Kavach System for Traffic Staff, CoE/Kavach/2024/008 Issue 2.0, signed 26.12.2024, header \"O/o ADRM/O/SC/SCR\". One division's training material",
      conf: "primary",
      year: "2024"
    },
    "PIB-KAVACH-2026": {
      title: "PIB, \"On Safer Tracks: How Kavach and AI Are Strengthening Railway Safety in India\", 06.02.2026",
      conf: "primary",
      year: "2026"
    },
    "PIB-2221011": {
      title: "PIB, Ministry of Railways, \"Indian Railways Speeds Up Kavach 4.0 Safety Rollout with 472 km Commissioned Across Three Sections\", 30.01.2026",
      conf: "primary",
      year: "2026"
    },
    "PIB-2245720": {
      title: "PIB, Ministry of Railways, \"Railway Minister Reviews Progress of Kavach Implementation\", 26.03.2026",
      conf: "primary",
      year: "2026"
    },
    "PIB-2287638": {
      title: "PIB, Ministry of Railways, \"Kavach 4.0 Successfully Commissioned on 2,490 Route Kilometres\", 22.07.2026, relaying a Lok Sabha reply",
      conf: "primary",
      year: "2026"
    },
    "PIB-2298526": {
      title: "PIB, \"India's Infrastructure Transformation: From Connectivity to Capacity\", 12.08.2026",
      conf: "primary",
      year: "2026"
    },
    "RBE-07-2022": {
      title: "Railway Board, RBE No. 07/2022, 13.01.2022, \"Revision of designations of Guard as Train Manager\". Seen only through a summary of a reproduction, not an official copy",
      conf: "secondary",
      year: "2022"
    },
    "IRFCA-NUM": {
      title: "IRFCA, Indian Railways FAQ: Train Numbers. An enthusiast site; undated, read 2026-10-29",
      conf: "secondary",
      year: "undated, read 2026"
    },
    "IRFCA-LOCO": {
      title: "IRFCA, Indian Railways FAQ: Locomotives, classification scheme. Read 2026-10-29.",
      conf: "secondary",
      year: "undated, read 2026"
    },
    "IRIMEE-COACH": {
      title: "IRIMEE RSKR library, \"Coach Code & Rake Link\", training slides by one instructor. Undated, read 2026-10-29",
      conf: "secondary",
      year: "undated, read 2026"
    },
    "IRIMEE-WAG": {
      title: "IRIMEE RSKR library, \"Types of Wagon, their nomenclature, Codal life, Transportation codes, Wagon Numbering System\". No author or date; read 2026-10-29",
      conf: "secondary",
      year: "undated, read 2026"
    },
    "IRIMEE-CODES": {
      title: "IRIMEE RSKR library, \"Mechanical codes - Freight Stock\". Copies IRFCA's wording, question marks included; read 2026-10-29",
      conf: "secondary",
      year: "undated, read 2026"
    },
    "IRIMEE-ACC": {
      title: "IRIMEE RSKR library, \"Types of accident\", summarising the Railway Accident Manual, which was not itself read. No author or date; read 2026-10-29",
      conf: "secondary",
      year: "undated, read 2026"
    },
    // Organisation figures (research.md chapter O). Section 7 (organisation)
    // cites every id below.
    "O-RS-2692": {
      title: "Rajya Sabha unstarred question 2692, 11 Aug 2023. Seen as a search excerpt; the page redirected",
      conf: "secondary",
      year: "2023"
    },
    "O-SCOR-NEWS": {
      title: "ETV Bharat, \"South Coast Railway zone starts operations from Visakhapatnam\", 1 Jun 2026; Indian Infrastructure, \"South Coast Railway commences operations on June 1, 2026\", 3 Jun 2026. Search excerpts",
      conf: "secondary",
      year: "2026"
    },
    "O-PIB-2117830": {
      title: "PIB, \"New Milestone in Locomotive Production \u2026 1,681 Locomotives for the Financial Year 2024-25\". Search excerpt",
      conf: "secondary",
      year: "FY 2024\u201325"
    },
    "O-PIB-2118452": {
      title: "PIB, \"Indian Railways makes 7,134 coaches in last fiscal\". Search excerpt",
      conf: "secondary",
      year: "FY 2024\u201325"
    },
    // The organisation drawing's sources (PLAN-visual.md F9), from research.md's
    // organisation source table. Search excerpts read for the 23 Nov 2026 pass.
    "O-PIB-1597352": {
      title: "PIB, \"Cabinet approves transformational Organisational Restructuring of Indian Railways\" (24.12.2019). Search excerpt; the page returned 403",
      conf: "secondary",
      year: "2019"
    },
    "O-WIKI-ORG": {
      title: "Wikipedia, Indian Railways organisational structure. Search excerpt",
      conf: "secondary",
      year: "undated, read 2026"
    },
    "O-LS-DRM": {
      title: "Lok Sabha answer on DRM posts (eparlib AS125). Search excerpt; date not seen",
      conf: "secondary",
      year: "undated, read 2026"
    },
    "O-DIV-CHARTS": {
      title: "WR Vadodara \"at a glance\" chart; NCR Prayagraj organisation chart; WR Ahmedabad directory (as on 01.04.2024); WCR Jabalpur directory (as on 05.08.2025). Search excerpts",
      conf: "secondary",
      year: "2025"
    },
    "O-WP-RLYBOARD": {
      title: "Wikipedia, \"Railway Board\". Read 2026-12-03; its sentence on zones cites the Indian Railways Year Book, not opened",
      conf: "secondary",
      year: "read 2026"
    },
    "O-CRS-ABOUT": {
      title: "crs.gov.in, About Us. Opened 2026-10-29",
      conf: "primary",
      year: "undated, read 2026"
    },
    // Organisation sources the section 7 prose and tables cite (research.md chapter O, source table).
    "O-PIB-1598076": {
      title: "PIB, Year End Review 2019, Ministry of Railways. Search excerpt",
      conf: "secondary",
      year: "2019"
    },
    "O-PIB-1602407": {
      title: "PIB, \"Formation of a United Indian Railways Management Service\", Feb 2020. Search excerpt",
      conf: "secondary",
      year: "2020"
    },
    "O-GKT-CRB": {
      title: "GK Today, \"Restructuring the Railway Board\". Search excerpt",
      conf: "secondary",
      year: "undated, read 2026"
    },
    "O-FPJ-CRB": {
      title: "Free Press Journal, \"ACC approves one-year extension for Railway Board Chairman & CEO Satish Kumar\", 28 Jul 2026; Elets eGov, July 2026, same news. Search excerpt",
      conf: "secondary",
      year: "2026"
    },
    "O-ELETS-0126": {
      title: "Elets eGov, \"ACC clears five key appointments to Railway Board\", Jan 2026. Search excerpt",
      conf: "secondary",
      year: "2026"
    },
    "O-WEEK-BMA": {
      title: "The Week (PTI), \"Railway Board Member Braj Mohan Agarwal granted voluntary retirement\", 12 Sep 2025. Search excerpt",
      conf: "secondary",
      year: "2025"
    },
    "O-IRMS-8": {
      title: "Wikipedia service articles (IRSSE, IRSME); Engineers Academy and Bharat Notes IRMS explainers. Search excerpt",
      conf: "secondary",
      year: "undated, read 2026"
    },
    "O-IRMS-REC": {
      title: "Free Press Journal, \"IRMS 2023: Recruitment to be done through exams conducted by UPSC\"; MADE EASY, \"IRMS Recruitment via ESE 2025\"; Outlook, ESE 2025 postponement. Search excerpt",
      conf: "secondary",
      year: "2024"
    },
    "O-PU-LIST": {
      title: "SATHEE (IIT Kanpur) railway exam pages, zones and production units. Search excerpt",
      conf: "secondary",
      year: "undated, read 2026"
    },
    "O-RDSO": {
      title: "RDSO website (rdso.indianrailways.gov.in); SAI India, \"Section Function RDSO\", Jan 2021; RDSO tender notices. Search excerpt",
      conf: "secondary",
      year: "2021"
    },
    "O-CAG-PSU": {
      title: "CAG Report No. 5 of 2018 (Railways, year ended March 2017), ch. 1; CAG Report No. 14 of 2017, ch. 6. Search excerpt",
      conf: "secondary",
      year: "2017"
    },
    "O-VI-PSU": {
      title: "Venture Intelligence, \"Govt to sell shares in IRCTC, IRCON, RITES, other rail PSUs\" (FY27 plan). Search excerpt",
      conf: "secondary",
      year: "2026"
    },
    "O-LS-PSU": {
      title: "Lok Sabha answer listing railway PSUs, including KRCL and MRVC (eparlib 38291). Search excerpt; undated",
      conf: "secondary",
      year: "undated, read 2026"
    },
    "O-CRS-JUR": {
      title: "crs.gov.in, Jurisdiction of Circle Offices. Opened 2026-10-29. \"Last Updated On\" is blank",
      conf: "primary",
      year: "undated, read 2026"
    },
    "O-CRS-HIST": {
      title: "crs.gov.in, History. Opened 2026-10-29",
      conf: "primary",
      year: "undated, read 2026"
    },
    "O-WIKI-CRS": {
      title: "Wikipedia, Commission of Railway Safety (\"needs more citations\" banner). Opened 2026-10-29",
      conf: "secondary",
      year: "undated, read 2026"
    },
    "O-PTI-CCRS": {
      title: "The Week (PTI), \"Headquarter of Commission of Railway Safety shifted from Lucknow to New Delhi\", 23 Aug 2024. Search excerpt",
      conf: "secondary",
      year: "2024"
    },
    "O-PIB-200096": {
      title: "PIB, \"Strength of Railway Protection Force\", 11 Mar 2020. Search excerpt",
      conf: "secondary",
      year: "2020"
    },
    "O-LS-3755": {
      title: "Lok Sabha unstarred question 3755, Dec 2024. Search excerpt; page reset the connection twice",
      conf: "secondary",
      year: "2024"
    },
    "O-RPF-HIST": {
      title: "NCR and Konkan Railway, \"History of RPF\" documents. Search excerpt",
      conf: "secondary",
      year: "undated, read 2026"
    },
    "O-RPF-DG": {
      title: "The Week (PTI) and Deccan Herald, \"IPS Sonali Mishra assumes charge as first woman DG of RPF\", 1 Aug 2025; Wikipedia, Sonali Mishra. Search excerpt",
      conf: "secondary",
      year: "2025"
    },
    "O-CAG-DIV": {
      title: "CAG Report No. 19 of 2018, appendix; CAG Report No. 11 of 2013, ch. 1. Search excerpt",
      conf: "secondary",
      year: "2018"
    },
    "RDSO-BS": {
      title: "RDSO, buffer-stop specification RDSO/2016/CG Rev-01 (high capacity dead end energy absorption system for station and yard), broad gauge; PDF created 11.10.2024. Its coach figures are design limits for a buffer stop",
      conf: "primary",
      year: "2024"
    },
    "IRIMEE-LHB": {
      title: "IRIMEE RSKR library, \"LHB Coach Salient Features\", training slides. Read 2026-11-15 for games/cabin and not re-opened",
      conf: "secondary",
      year: "read 2026"
    },
    "OSM-CABIN": {
      title: "OpenStreetMap data in four extraction boxes near Delhi, fetched for games/cabin on 2026-11-15 and 2026-11-18 and counted from its yard files on 2026-11-23. Volunteer-mapped",
      conf: "secondary",
      year: "2026"
    },
    "AG18": {
      title: "Anand and Gupta, \"Productivity of Railway Stations: Case Study - New Delhi Railway Station\", Transport Research Arena 2018, from the station's 2016 berthing chart. Read for games/cabin on 2026-11-15 and not re-opened",
      conf: "secondary",
      year: "2016"
    },
    "WP-NDLS": {
      title: "Wikipedia, \"New Delhi railway station\". Read for games/cabin on 2026-11-15 and not re-opened",
      conf: "secondary",
      year: "read 2026"
    },
    "ITV-NDLS": {
      title: "India TV, on New Delhi station's route relay interlocking, updated 30 Jan 2025. Read for games/cabin on 2026-11-15 and not re-opened",
      conf: "secondary",
      year: "2025"
    },
    "RG-1999": {
      title: "Railway Gazette, \"Delhi resignalled\", 1 Apr 1999. Opened for games/cabin; the rest is behind a paywall",
      conf: "secondary",
      year: "1999"
    },
    "ST-PIB-2017": {
      title: "PIB, Ministry of Railways, \"Minister of Railways directs to re-categorize railway stations taking into account earnings, passenger footfall, strategic importance\", 28 Dec 2017",
      conf: "primary",
      year: "2017"
    },
    "ST-PIB-2018": {
      title: "PIB, Ministry of Railways, \"Categorization of Railway Stations\", Lok Sabha written reply, 21 Mar 2018",
      conf: "primary",
      year: "2018"
    },
    "ST-CAG-2026": {
      title: "CAG Report No. 31 of 2026, compliance audit of passenger amenities and sanitation at non-suburban stations, signed 5 Aug 2026",
      conf: "primary",
      year: "2026"
    },
    "ST-WIKI-CAT": {
      title: "Wikipedia, \"Categorization of Indian Railway stations by commercial importance\", read 2026-11-23",
      conf: "secondary",
      year: "read 2026"
    },
    "ST-IRFCA-STN": {
      title: "IRFCA, \"Railway Stations\" FAQ, a volunteer site, read 2026-11-23",
      conf: "secondary",
      year: "read 2026"
    },
    "ST-IRFCA-JAR": {
      title: "IRFCA, \"Jargon and Technical Terms - I\", a volunteer site, read 2026-11-23",
      conf: "secondary",
      year: "read 2026"
    },
    "ST-RCET": {
      title: "Rohini College of Engineering and Technology, lecture notes \"2.6 Railway Station\" for a railway engineering course, read 2026-11-23",
      conf: "secondary",
      year: "read 2026"
    },
    "ST-SWR-ECOR": {
      title: "East Coast Railway, Station Working Rules of Kirandul, Silakjhori, Ambagaon, Borra Guhalu and Jharmunda, one PDF each; every cover leaves the date of issue blank. Read 2026-12-12",
      conf: "primary",
      year: "undated, read 2026"
    },
    "ST-IRISET-S1": {
      title: "IRISET Secunderabad, \"S-1 Basics of Signal Engineering\", November 2009, quoting GR 1.02 and the Signal Engineering Manual's 2004 correction slip No. 6",
      conf: "primary",
      year: "2009"
    },
    "ST-SEM1-7": {
      title: "Signal Engineering Manual Part I, Chapter VII, Railway Board; a scan of 2019 with no text layer, read by eye",
      conf: "primary",
      year: "scan 2019"
    },
    "ST-SEM2-21": {
      title: "Signal Engineering Manual Part II, Chapter XXI, \"Relay & Electronic Interlocking\", Railway Board, undated web copy",
      conf: "primary",
      year: "undated, read 2026"
    },
    "ST-ICM": {
      title: "Indian Railways Construction Manual, Ministry of Railways, December 2023",
      conf: "primary",
      year: "2023"
    },
    "ST-SS155": {
      title: "RDSO Report SS/155/2019, \"Standardization of the typical circuits for Electronic Interlocking\", version 2.0 of 29.03.2022",
      conf: "primary",
      year: "2022"
    },
    "ST-SPN203": {
      title: "RDSO/SPN/203/2011, \"Specification for Electronic Interlocking for Big Yards\", effective 13.09.2011",
      conf: "primary",
      year: "2011"
    },
    "ST-CAMTECH": {
      title: "IRCAMTECH Gwalior, \"Guidelines on Interface Design of Electronic Interlocking Installation\", December 2022",
      conf: "primary",
      year: "2022"
    },
    "ST-PIB-EI26": {
      title: "PIB, Ministry of Railways, Lok Sabha reply, 23 Jul 2026 (release 2288381)",
      conf: "primary",
      year: "2026"
    },
    "ST-PIB-EI25": {
      title: "PIB, Ministry of Railways, Rajya Sabha reply, 12 Dec 2025 (release 2202873)",
      conf: "primary",
      year: "2025"
    },
    "ST-PIB-EI23": {
      title: "PIB, Ministry of Railways, Lok Sabha reply, 20 Dec 2023 (release 1988781)",
      conf: "primary",
      year: "2023"
    },
    "WP-PKP": {
      title: "Wikipedia, \"Panvel-Karjat-Pune line\" and \"Bhor Ghat\", read 2026-10-29. The 1 in 37 figure carries no citation in the article",
      conf: "secondary",
      year: "read 2026"
    }
  };
})();
