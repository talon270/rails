# research.md — the fact ledger

Written 2026-10-29 for `PLAN-rails.md` risk A1 and slice 2.
Method: line-by-line read of the extracted rule text, with the drawings checked
in the PDF wherever a colour or shape is carried only by an illustration (the
text extraction drops them). Page numbers are **PDF page indexes**, not the
printed folio: `p42` is PDF page 42, printed as page 22.

**The page uses only lines from this file.** Every row is one fact. A row
tagged `secondary` or `UNSOURCED` gets the gold tag on the page.

## Sources

| ID | Document | Status |
|---|---|---|
| `GSR-SR` | *Indian Railways (Open Lines) General Rules (1976) together with the Subsidiary Rules and Appendix of Southern Railway*, reprinted 2018. Cover: correction memos up to No. 02/2023 dated 26.02.2023. 570 PDF pages. | Read. The preface (p2) still says "upto correction Memo No.01/2018"; the body carries 5 memos dated 2023, so the cover date is the one that holds. |
| `GR-DFC` | *General Rules for Dedicated Freight Corridor Railway with Subsidiary Rules*, DFCCIL 2018; notified as G.S.R. 765(E), 10.08.2018. 281 PDF pages. | Read for cross-checks only. It governs the DFC, not IR open lines, and says so itself (p3: "different in many respects from General Rules for Indian (open line, 1976)"). |
| `GSR-ECR` | East Central Railway G&SR | **Not available.** `dl/gsr_ecr.pdf` is an 814-byte "Site Under Construction" HTML page, not a PDF. Nothing below cites it. |
| `IRFCA-LOCO` | IRFCA, *Indian Railways FAQ: Locomotives*, classification scheme. Web page, read 2026-10-29. | Read. An enthusiast site, not an official document: every row citing it is `secondary`. |
| `WP-<class>` | Wikipedia, "Indian locomotive class <class>", infobox and specifications, one article per class (15 read; `WP-WAG-12` also covers the WAG-12B). Read 2026-10-29. | Read. Infobox figures only, not the article prose. Not checked against RDSO or a builder datasheet, so `secondary`. |
| `GSR-WR` | *General Rules for Indian Railways with the Subsidiary Rules of Western Railway*, 2008, "Corrected upto CS no.91". Preface dated January 2007. Correction slips are printed inline where they apply; the latest is CS No. 91 dated 03.08.2023. 544 PDF pages. File `rails/WR5.23.pdf`. | Read 2026-10-29: GR 1.02(23), GR 4.56–4.58, all of Ch VIII, Ch XV through SR 15.17, SR 16.03, GR 16.11. Born-digital text. **The newest GR text of the three new copies:** only this one carries CS No. 90 (02.08.2023), which changed GR 8.05(3), 8.10(2) and 5.16. Read 2026-12-11: GR 1.02(6) to (54) with SR 1.02(52), GR 3.27 to 3.33 with SR 3.31, GR 5.06(1), GR 5.18, and the 16 drawings of GR 8.16, rendered at 110 dpi with crops at up to 400 dpi (C1-02 to C1-16, C3-260 to C3-263, C8-37 to C8-51, ST-207). |
| `GSR-SCR` | *General Rules for Indian Railways with Subsidiary Rules and Special Instructions of South Central Railway*, 2008, "including A. S. No. 16" (latest slip dated 06.07.2015). 497 PDF pages. Cover disclaimer: "This Compilation is for educational reference only. For details refer original correction slips." File `rails/SCR G& SR UPDATED AS16 HR.pdf`. | Read 2026-10-29: GR 1.02(22), GR 8.01–8.11, Ch XV GR 15.09 and SR 15.09, SR 4.50, GR 16.11. Born-digital text. Its GR wording predates CS 90, so where it differs from `GSR-WR` the row says so. Read 2026-12-11: GR 1.02 with SR 1.02.52, GR 5.06(1), GR 5.18, and the GR 8.16 drawings on p213–220, each compared with `GSR-WR`'s. |
| `GSR-CR` | *Indian Railways (Open Lines) General Rules and Subsidiary Rules of the Central Railway*, 2020, diglot (Hindi and English). 973 PDF pages. Every page is watermarked "Digital Copy C.R." File `rails/G&SR 2020 Digital Copy CR.pdf`. | Read 2026-10-29 for cross-checks and CR's own SRs only: SR 4.08-1, SR 4.50-1, GR 8.09–8.10, SR 15.09-1. **The text layer is OCR of a scan**, with errors ("ofa", "dise", "ternmination"). Every number cited from it was checked against the rendered page image, and the source cell says so. Read 2026-12-11: GR 1.02 items (6) to (54) with SR 1.02(52)-1, p46–58, against the page images. |
| `IRPWM-2024` | *Indian Railways Permanent Way Manual 2024*, published by IRICEN, Pune, for the Ministry of Railways (Railway Board). 492 PDF pages, PDF created 25.09.2024. The copy on the Indian Railways domain: `icf.indianrailways.gov.in/uploads/Annexure 6 - Indian Railways Permanent Way Manual.pdf`, linked from ICF's "Codes & Manuals" page. A second copy, corrected up to ACS-16 (532 PDF pages, PDF dated 30.09.2026), is on IRICEN's own Codes & Manuals page (`iricen.gov.in/iricen/IricenHome2.jsp?p=CodeManualNew.jsp`, file `Track_Manuals/IRPWM 2024 Corrected Up To ACS - 16 (30-09-2026).pdf`), which also lists each slip, ACS-1 to ACS-16. | Read 2026-10-29: forewords, abbreviations (43), paras 201–212, 404–408, 416–417, 426, 507, 642–644, 650, 855. Born-digital text, **except p179, which has no text layer**: paras 407 and 408(1)–(2)(a) were read from the rendered page image. Broad gauge only (p7). **Correction slips after the PDF date are not reflected:** a Railway Board slip "ACS No. 07 dated 17.09.2025 to IRPWM-2024" exists (search excerpt; `indianrailways.gov.in` served a "Site Under Construction" page and HTTP 403 for every Railway Board URL tried). **On 2026-12-03 every row citing it was rechecked in the ACS-16 copy (G-24); rows T-42 to T-49 give that copy's page numbers.** Read 2026-12-11 in the ACS-16 copy: the abbreviation TVU (p25), paras 902 and 917(1) (p429, p436), and slip 6 (T-51 to T-53). |
| `IRPWM-2020` | *Indian Railways Permanent Way Manual*, redrafted 2020 edition, 480 PDF pages, file name "NEWIRPWM-UPTO-ACS22". Third-party upload (`chandstudypoint.in`), not an Indian Railways domain. On 2026-12-03 two more copies were read, "Corrected upto ACS-11" (421 PDF pages, `nfrlyconstruction.org`) and "Corrected up to ACS-20" (433 PDF pages, `chandstudypoint.in`), while no 2024 copy could be found. | Cross-check only. Its para 201 says "six groups 'A' to 'E'" while listing four; `IRPWM-2024` corrects this (T-05). Its terminology list and paras 402, 426 and 429 match the 2024 text word for word (T-42 to T-47). Nothing below rests on it alone. |
| `RB-WMM-2015` | *Maintenance Manual for Wagons*, IRCAMTECH/GWL/MECH/WMM/1.0, December 2015, Ministry of Railways (Railway Board); revised by a Board-nominated committee including ED(Wagon)/RDSO. 586 PDF pages, hosted at `rdso.indianrailways.gov.in/works/uploads/File/Revised Wagon Maintenance Manual.pdf`. | Read 2026-10-29: preface, para 102 tables 1.1–1.7 (p14–17), BOXN introduction (p20). The manual itself says the latest axle loads and speeds are in RDSO's instructions, so its figures are **as of 2015**. |
| `RDSO-PUB0002` | RDSO, *Haulage Capacity of Electric Locomotives*, PUB0002 Rev. 0. 66 PDF pages, PDF created 29.06.2016, hosted at `rdso.indianrailways.gov.in/uploads/files/`. | Read 2026-10-29: introduction (p2), index (p3), each class's section heading and table header. The load tables themselves were not transcribed. |
| `ICF-ABOUT` | Integral Coach Factory, "About ICF", `icf.indianrailways.gov.in`, section id 0,294. "Last Reviewed on: 22-11-2025". | Opened 2026-10-29. A production unit describing itself: its records ("highest by any passenger coach manufacturer in the world") are its own claims. |
| `ICF-SHELL` | Integral Coach Factory, Rolling Stock Department (Mechanical) overview, `icf.indianrailways.gov.in`, section id 0,295,329,876. "Last Reviewed on: 16-11-2022". | Opened 2026-10-29. Same caveat as `ICF-ABOUT`. |
| `ICF-OUTTURN` | Integral Coach Factory, "Physical despatch of coaches and EMUs", `icf.gov.in/outturn/` (linked from ICF's outturn page). | Opened 2026-10-29. Gives coach type codes only, with no key to the letters. |
| `PIB-65917` | PIB, Ministry of Railways, "Railways to Switch to 'Five' – Digit System for Numbering all its Passenger Carrying Trains from December 2010", 23.09.2010. | Opened in full 2026-10-29. |
| `PIB-67228` | PIB, Ministry of Railways, "Five Digit Numbering Scheme for Trains to be Effective from 20th December 2010", 18.11.2010. | Opened in full 2026-10-29. |
| `PIB-68597` | PIB, Ministry of Railways, "IRCTC's Website and 139 Rail Sampark Reorient to Five Digits Train Numbers", 20.12.2010. | Opened in full 2026-10-29. |
| `PIB-188609` | PIB, Prime Minister's Office, "India's First Semi High Speed Train, 'Vande Bharat Express' to be flagged off by PM tomorrow", 14.02.2019. | Opened in full 2026-10-29. Issued by the PMO, not the Ministry of Railways. |
| `PIB-VB-2026` | PIB backgrounder, "Vande Bharat Express: Modernising Inter-City Rail Mobility in India", 16.01.2026. 8 PDF pages, `static.pib.gov.in`. | Read in full 2026-10-29. Written before the Vande Bharat Sleeper's announced January 2026 launch. |
| `RBE-07-2022` | Railway Board, RBE No. 07/2022, 13.01.2022, "Revision of designations of Guard as Train Manager". | **Not read from an official copy.** Seen through a fetch-tool summary of the staffnews.in reproduction, which would not quote it verbatim. `secondary`. |
| `IRFCA-NUM` | IRFCA, *Indian Railways FAQ: Train Numbers*. Web page, read 2026-10-29. | Read through a fetch-tool extract that quoted the page. An enthusiast site: `secondary`. |
| `IRIMEE-COACH` | IRIMEE (Jamalpur) RSKR library, "Coach Code & Rake Link", slides by an Instructor/C&W, MSTC Gorakhpur. 23 pages. | Read 2026-10-29. One instructor's training slides, not an issued document: `secondary`. |
| `IRIMEE-WAG` | IRIMEE RSKR library, "Types of Wagon, their nomenclature, Codal life, Transportation codes, Wagon Numbering System". 60 pages, no author or date. | Read 2026-10-29 for wagon code letters only. Training slides: `secondary`. |
| `IRIMEE-CODES` | IRIMEE RSKR library, "Mechanical codes – Freight Stock". 14 pages. | Read 2026-10-29. **Copies IRFCA's wording, question marks included** ("X : (also?) High sided"). `secondary`, and no stronger than IRFCA. |
| `IRIMEE-ACC` | IRIMEE RSKR library, "Types of accident". 6 pages, no author or date. | Read 2026-10-29. Summarises the Railway Accident Manual, which was not itself read. `secondary`. |
| `WP-PKP` | Wikipedia, "Panvel–Karjat–Pune line", and "Bhor Ghat". Read 2026-10-29 through a fetch-tool extract. | `secondary`. The 1 in 37 figure carries no citation in the article; "Bhor Ghat" gives no gradient at all. |
| `WP-LOCOS` | Wikipedia, "Locomotives of India", revision 1386439589 of 18 Nov 2026: one classification table, six class tables, steam lists. | Read 2026-11-23 from the raw wikitext and the rendered page, for chapter L-C. `secondary`; the article carries a "needs more citations" banner. |
| `RDSO-BS` | RDSO, *Schedule of technical requirements for supply, installation and commissioning of high capacity dead end energy absorption system for station/yard*, Specification No. RDSO/2016/CG Rev-01, broad gauge, 16 PDF pages; PDF created 11.10.2024; file name "Final draft spec(1).pdf". | Read 2026-11-23 (pages 5 and 6: the passenger-train limits, the design-case matrix and the coach-type list); first read for games/cabin on 2026-11-15. A buffer-stop specification: its coach figures are design limits, not a coach drawing. |
| `IRIMEE-LHB` | IRIMEE (Jamalpur) RSKR library, "LHB Coach Salient Features", 98 slides. | Read 2026-11-15 by a games/cabin research agent, "major features" slide only; **not re-opened here**. Training slides: `secondary`. |
| `WP-LENGTHS` | Wikipedia infoboxes of the WAP-7, WAG-9, WAP-5 and WAP-4, dimensions only. | Read 2026-11-15 by a games/cabin research agent (traffic-pool.md P-205, P-206); not re-opened here. `secondary`. |
| `OSM-CABIN` | OpenStreetMap data inside four extraction boxes, fetched for games/cabin by its `fetch-osm.sh` on 2026-11-15 (NDLS) and 2026-11-18 (HUK, NUR, DEE), and turned into yard files by its `cabin-osm` extractor. | Counted by me on 2026-11-23 from the yard files in `games/cabin/data/`. OSM is volunteer-mapped: `secondary`. |
| `AG18` | Anand, Rohit and Gupta, Sanjay, "Productivity of Railway Stations: Case Study - New Delhi Railway Station", 7th Transport Research Arena, Vienna, April 2018. Its train data comes from NDLS's platform berthing chart of 2016. | Read 2026-11-15 by a games/cabin research agent (cabin `research/traffic-volume.md`); **not re-opened here**. `secondary`. |
| `WP-NDLS` | Wikipedia, "New Delhi railway station". | Read 2026-11-15 by a games/cabin research agent; not re-opened here. `secondary`. |
| `ITV-NDLS` | India TV, article on New Delhi station's route relay interlocking and a Guinness record, updated 30 Jan 2025. | Read 2026-11-15 by a games/cabin agent whose findings were copied by hand (cabin `research/signalling-search.md`); not re-opened. `secondary`. |
| `RG-1999` | Railway Gazette, "Delhi resignalled", 1 Apr 1999. | Opened for games/cabin on 2026-11-15; the rest is behind a paywall. `UNCONFIRMED`. |
| `RDSO-KAVACH-SRS` | RDSO, Signal & Telecom Directorate, *System Requirement Specification of KAVACH (The Indian Railway ATP)*, RDSO/SPN/196/2020 Version 4.0, Amendment 3, "Effective from 07.06.2024". 69 PDF pages, created 24.06.2024. `rdso.indianrailways.gov.in` answered HTTP 403 on 2026-12-12; the same path opened on `oldrdso.indianrailways.gov.in`. Kept in `sources/kavach/`. | Read 2026-12-12: pages 1–27 (scope, parts, the Loco Pilot's panel, the Brake Interface Unit), 42–49 (the functions) and 54–56 (failures). Chapter 10's clauses did not extract. Not read: chapters 4, 17, 18 and 21 onward, every annexure. A specification says what Kavach must do, not what fitted units do. PIB dates Version 4.0's specification 16.07.2024, after this amendment (KV-54). |
| `SCR-KAVACH-TM` | *Training Module on Kavach System for Traffic Staff*, CoE/Kavach/2024/008 Issue 2.0, digitally signed 26.12.2024; every page's header reads "3778523/2024/O/o ADRM/O/SC/SCR". 25 PDF pages, hosted by South East Central Railway; `secr.indianrailways.gov.in` served an 814-byte placeholder, `oldsecr.indianrailways.gov.in` the PDF. Kept in `sources/kavach/`. | Read in full 2026-12-12, except five drawings that are images. One division's training material, written to RDSO's Version 4.0 specification; rows citing it say "the module". |
| `PIB-KAVACH-2026` | PIB, "On Safer Tracks: How Kavach and AI Are Strengthening Railway Safety in India", 06.02.2026. 11 PDF pages, `static.pib.gov.in`. Kept in `sources/kavach/`. | Read 2026-12-12: the key takeaways (p1) and the Kavach pages (p5–p7). The Ministry's own figures. |
| `PIB-2221011` | PIB, Ministry of Railways, "Indian Railways Speeds Up Kavach 4.0 Safety Rollout with 472 km Commissioned Across Three Sections", 30.01.2026. | Opened in full 2026-12-12. |
| `PIB-2245720` | PIB, Ministry of Railways, "Railway Minister Reviews Progress of Kavach Implementation", 26.03.2026. | Opened in full 2026-12-12. |
| `PIB-2287638` | PIB, Ministry of Railways, "Kavach 4.0 Successfully Commissioned on 2,490 Route Kilometres Covering High-Density Delhi–Mumbai and Delhi–Howrah Routes", 22.07.2026: the Minister's written reply to a question in Lok Sabha. | Opened in full 2026-12-12 with curl; Obscura returned an empty page. The Lok Sabha's own copy (`eparlib.sansad.in`) timed out. |
| `PIB-2298526` | PIB, "India's Infrastructure Transformation: From Connectivity to Capacity", 12.08.2026. | Opened 2026-12-12; one Kavach sentence. The latest Kavach figure found; three searches found no later release. |

**How to read a source cell.** `GSR-SR GR 3.07(6) p42` is a General Rule,
binding on every IR open line. `GSR-SR SR 3.07(i) p43` is a Southern Railway
Subsidiary Rule, binding on Southern Railway only; other zones write their own
SRs and may differ. Claims from an SR say "On SR" in the claim itself.

**Confidence.** `primary` — read in one of the documents above, rule text or
its official drawing. `secondary` — from anything else. `UNSOURCED` — not
found in any source read; listed so it is not silently invented later.

---

## Chapter III — Signals (`GSR-SR`)

### III-A · General provisions (GR 3.01–3.04)

| ID | Claim | Source | Conf |
|---|---|---|---|
| C3-01 | "Aspect" is the appearance of a fixed signal (arm position or light colour) as seen by the Loco Pilot approaching it; "indication" is the meaning that aspect conveys. | GSR-SR SR 3.01(i)(a)(b) p35 | primary |
| C3-02 | "In rear of" a signal is the line leading up to it; "in advance of" is the line beyond it, which a Stop signal protects. | GSR-SR SR 3.01(i)(c)(d) p35 | primary |
| C3-03 | The four kinds of signal that control train movement are fixed, hand, detonating and flare signals. | GSR-SR GR 3.02 p35 | primary |
| C3-04 | A fixed signal is "on" at its most restrictive aspect and "off" at any other prescribed aspect. | GSR-SR SR 3.02(i) p35 | primary |
| C3-05 | Night signals are also used by day in tunnels and in thick, foggy or tempestuous weather. | GSR-SR GR 3.03 p35 | primary |
| C3-06 | Fixed signals stand immediately to the left of, or above, the line they refer to, unless special instructions say otherwise. | GSR-SR GR 3.04(1) p35–36 | primary |
| C3-07 | Semaphore arms sit on the left of the post as seen by the approaching Loco Pilot. | GSR-SR GR 3.04(2) p36 | primary |
| C3-08 | A semaphore arm is painted the colour of its "on" light, with a white bar on the face toward trains, and white with a black bar on the back; bars run parallel to the arm's end. | GSR-SR GR 3.04(3)(a) p36 | primary |
| C3-09 | A yellow arm carries a black bar, not a white one, on the face toward trains. | GSR-SR GR 3.04(3)(b) p36 | primary |
| C3-10 | A calling-on arm is white with a red bar on the face toward trains, and white with a black bar on the back. | GSR-SR GR 3.04(3)(c) p36 | primary |

### III-B · Fixed signals described (GR 3.05–3.24)

**Semaphore geometry and day/night.**

| ID | Claim | Source | Conf |
|---|---|---|---|
| C3-11 | A semaphore shows its aspect by arm position by day and by light(s) by night; colour-light and position-light signals show the same lights day and night. | GSR-SR GR 3.05(2)(3) p36 | primary |
| C3-12 | Semaphore arms work in the lower quadrant in two-aspect signalling and the upper quadrant in manually operated multiple-aspect signalling. | GSR-SR GR 3.05(4) p36 | primary |
| C3-13 | "Off" is the arm 45°–60° below horizontal for two-aspect lower-quadrant signals, and 45° or 90° above horizontal for multiple-aspect upper-quadrant signals. | GSR-SR GR 3.05(5) p36 | primary |
| C3-14 | The G&SR illustrations are not to scale; for semaphores they show the day aspect as the arm and the night aspect as the light(s) to the right. | GSR-SR GR 3.05 Note p36 | primary |

**Warner (GR 3.06).**

| ID | Claim | Source | Conf |
|---|---|---|---|
| C3-15 | A semaphore Warner has a fish-tailed arm. | GSR-SR GR 3.06(1) p37 | primary |
| C3-16 | A Warner warns the Loco Pilot of the condition of the block section ahead, or that a Stop signal is approaching. | GSR-SR GR 3.06(2) p37 | primary |
| C3-17 | A Warner stands either on its own post with a fixed green light 1.5–2 m above it at night, or below the First or Last Stop signal on the same post. | GSR-SR GR 3.06(3) p37 | primary |
| C3-18 | Below a Stop signal, the Stop signal's light replaces the Warner's fixed green, and the Warner is mechanically prevented from going "off" while the Stop signal above is "on". | GSR-SR GR 3.06(4) p37 | primary |
| C3-19 | Warner on its own post: "on" = Proceed with caution (be prepared to stop at the next Stop signal); "off" = Proceed. | GSR-SR GR 3.06(5)(a) p37 | primary |
| C3-20 | Warner below a Stop signal: Stop dead / Proceed with caution / Proceed, as the combined head. | GSR-SR GR 3.06(5)(b) p38 | primary |
| C3-21 | A Warner's "Proceed" aspect, when it works with the First Stop signal, means the block section ahead is clear. | GSR-SR GR 3.06 Note p40 | primary |
| C3-22 | A standalone Warner sits an adequate distance in rear of the Stop signal it pre-warns; for a Warner applying to a Gate Stop signal, the gap from that Gate Stop signal to the next station's First Stop signal must be at least 1200 m before it may show Proceed. | GSR-SR GR 3.06(7) p40 | primary |
| C3-23 | An unworked Warner is secured at "on" and may not be coupled or duplicated for directing purposes. | GSR-SR GR 3.06(8) p40 | primary |

**Distant and Inner Distant (GR 3.07).**

| ID | Claim | Source | Conf |
|---|---|---|---|
| C3-24 | A semaphore Distant has a fish-tailed arm. | GSR-SR GR 3.07(1) p40 | primary |
| C3-25 | The lower-quadrant semaphore Distant (Caution / Proceed) exists only in Modified Lower Quadrant signalling. | GSR-SR GR 3.07(2) Note p41 | primary |
| C3-26 | On SR, Modified Lower Quadrant signalling is not in force. | GSR-SR SR N.B. to GR 3.07(2) p41 | primary |
| C3-27 | Colour-light Distant, multiple-aspect: "on" = Caution, single yellow — proceed and be prepared to stop at the next Stop signal. | GSR-SR GR 3.07(4) p42 (drawing + table) | primary |
| C3-28 | Colour-light Distant "off", Attention, double yellow — proceed prepared to pass the next signal at the speed set by special instructions; the train is being received on the main line to stop at the Starter, or on a loop line to stop at the Starter or run through the loop. | GSR-SR GR 3.07(4) p42 (drawing + table) | primary |
| C3-29 | Colour-light Distant "off", Proceed, green — the block section ahead is clear and the train is to run through the station on the main line. | GSR-SR GR 3.07(4) p42 (drawing + table) | primary |
| C3-30 | The Distant's Caution / Attention / Proceed indications above date from Correction Memo No. 1/2015 of 29.06.2015. | GSR-SR GR 3.07(3)(4) p41–42 | primary |
| C3-31 | The upper-quadrant semaphore Distant has the same three aspects; at night its Attention aspect shows two yellow lights 1.5 m apart. | GSR-SR GR 3.07(3) Note p41 | primary |
| C3-32 | The standalone colour-light Distant is drawn as a three-lamp head (yellow, green, yellow, top to bottom) with the "P" marker below, and no red lamp. A combined Distant (C3-34) does show red. | GSR-SR GR 3.07(4) p42 (drawing) | primary |
| C3-33 | Where two Distants are provided, the outer one is the Distant and the inner one the Inner Distant; the Distant may then show only Attention or Proceed. | GSR-SR GR 3.07(6) p42 | primary |
| C3-34 | Under special instructions a colour-light Distant may be combined with the rear station's Last Stop signal, an IB signal, or an LC Stop signal; it must then stay at Stop until Line Clear is obtained (first two cases) or the gates are closed and locked (LC case). | GSR-SR GR 3.07(7) p42 | primary |
| C3-35 | The combined-Distant rule in C3-34 was amended by C.Memo 02/2021 of 10.04.2021, citing Railway Board letter 2020/Safety(A&R)/19/12 of 10.03.2021. | GSR-SR GR 3.07(7) p42 | primary |
| C3-36 | On SR, the Distant is fixed 2000 m in rear of the First Stop signal or Gate Stop signal. | GSR-SR SR 3.07(i) p43 | primary |
| C3-37 | On SR, the 2015 change to Distant aspects applies only to single-Distant territory under Absolute Block; Distant and Inner Distant aspects in double-Distant territory, and Distants before Gate Stop and IB signals, are unchanged. | GSR-SR SR 3.07(ii) p43 | primary |
| C3-38 | On SR, Distant and Inner Distant signals carry "D" and "ID" prefixed to the signal number. | GSR-SR SR 3.07 footer note p43 | primary |
| C3-39 | On SR, Gate-cum-Distant: R = gate open to road; Y = gate closed, stop at Home; YY = gate closed, stop at main or loop Starter or run through the loop; G = gate closed, run through on the main line. | GSR-SR SR 3.07(iii)(1) p43 | primary |
| C3-40 | On SR, IB-cum-Distant: R = block section ahead not clear; Y = stop at the Home of the station ahead; YY = stop at main/loop Starter or run through loop; G = section clear, run through on main. | GSR-SR SR 3.07(iii)(2) p43 | primary |
| C3-41 | On SR, Last Stop-cum-Distant of an LC gate: R = no Line Clear; Y = Line Clear but gate open to road; G = Line Clear and gate closed. | GSR-SR SR 3.07(iii)(3) p43 | primary |
| C3-42 | On SR, Last Stop-cum-Distant of an IB signal: R = section not clear for an adequate distance beyond the IB; Y = clear that far, stop at the IB; G = run through the IB. | GSR-SR SR 3.07(iii)(4) p43–44 | primary |

**Stop signals (GR 3.08) and the speeds they imply.**

| ID | Claim | Source | Conf |
|---|---|---|---|
| C3-43 | A semaphore Stop signal has a square-ended arm. | GSR-SR GR 3.08(1) p44 | primary |
| C3-44 | Two-aspect Stop signal (semaphore or colour light): Stop (stop dead) / Proceed. | GSR-SR GR 3.08(2)(4)(a) p44–45 | primary |
| C3-45 | Multiple-aspect upper-quadrant semaphore and three-aspect colour-light Stop signal: Stop / Caution (proceed, be prepared to stop at the next Stop signal) / Proceed. | GSR-SR GR 3.08(3)(4)(b) p44–45 | primary |
| C3-46 | Four-aspect colour-light Stop signal: red = Stop; single yellow = Caution; double yellow = Attention (proceed, prepared to pass the next signal at the speed set by special instructions); green = Proceed. | GSR-SR GR 3.08(4)(c) p46 (drawing + table) | primary |
| C3-47 | In the four-aspect head as drawn, top to bottom the lamps are yellow, green, yellow, red; Attention lights the top and third lamps, Caution the third only. | GSR-SR GR 3.08(4)(c) p46 (drawing) | primary |
| C3-48 | Colour-light Stop signals in two- and three-aspect territory show the same aspects as the semaphore's night lights. | GSR-SR GR 3.08 Note p46 | primary |
| C3-49 | On SR, Home at double yellow for a reception on either main or loop: be prepared to stop at the Starter or berthing place; 15 km/h over facing points, or higher if special instructions allow. | GSR-SR SR 3.08(i) p47 | primary |
| C3-50 | On SR, Home at green with a point indicator: run through on the main line only, 75 km/h. | GSR-SR SR 3.08(i) p48 | primary |
| C3-51 | On SR, Home at double yellow for the loop: stop at the loop Starter or run through the loop, 15 km/h over facing points or higher under special instructions. | GSR-SR SR 3.08(i) p48 | primary |
| C3-52 | On SR, Home at double yellow for the main line: stop at the main Starter or berthing place, not exceeding 50 km/h over facing points. | GSR-SR SR 3.08(i) p49 | primary |
| C3-53 | On SR, Home at green: block section ahead clear, run through on the main line at the maximum permitted speed. | GSR-SR SR 3.08(i) p49 | primary |
| C3-54 | On SR, a Loco Pilot passing a Home at Caution for the main line must be ready to stop at the main Starter or berthing place, at no more than 50 km/h over facing points (or from the BSLB/SLB). | GSR-SR SR 3.08(iii) p50 | primary |
| C3-55 | On SR, no signal combination permits exceeding the Working Time Table maximum or an engineering restriction. | GSR-SR SR 3.08(ii) p50 | primary |

**Approach and departure Stop signals (GR 3.09–3.12).**

| ID | Claim | Source | Conf |
|---|---|---|---|
| C3-56 | Stop signals for approaching trains are of three kinds: Outer, Home and Routing. | GSR-SR GR 3.09(1) p51 | primary |
| C3-57 | The Outer, where provided, is the station's First Stop signal, an adequate distance outside the point up to which the line may be obstructed after Line Clear is given to the station in rear. | GSR-SR GR 3.09(2) p51 | primary |
| C3-58 | The Home is the First Stop signal where there is no Outer and the second where there is one; it stands outside all connections on its line. | GSR-SR GR 3.09(3) p51 | primary |
| C3-59 | A Routing signal shows which of two or more diverging routes is set when the Home is badly placed to do so. | GSR-SR GR 3.09(4) p51 | primary |
| C3-60 | Stop signals for departing trains are of two kinds: Starter and Advanced Starter. | GSR-SR GR 3.10(1) p51 | primary |
| C3-61 | With one starting signal, the Starter is the Last Stop signal; with more than one, the outermost — the Advanced Starter — is the Last Stop signal. | GSR-SR GR 3.10(2)(3) p51 | primary |
| C3-62 | The Last Stop signal marks the limit no train may pass without the authority to proceed for the system of working, and stands outside all connections unless special instructions allow otherwise. | GSR-SR GR 3.10(4) p51 | primary |
| C3-63 | Where an Advanced Starter exists, the Starter protects the first facing points or fouling mark of connections to another running line. | GSR-SR GR 3.10(5) p51 | primary |
| C3-64 | On SR, departure signals go "off" from the outermost inward: Advanced Starter first, then the Starter behind it. | GSR-SR SR 3.10(i) p52 | primary |
| C3-65 | On SR, at stations with no departure signal, or no separate Starter or Gate signal per line, stopping trains get a starting permit on Form T.310 in addition to the authority to proceed. | GSR-SR SR 3.10(iii) p52 | primary |
| C3-66 | An Intermediate Block Stop signal is the Home signal at an Intermediate Block Post. | GSR-SR GR 3.11 p52 | primary |
| C3-67 | Stop signals in Automatic Block territory are colour lights, of four kinds: Automatic, Semi-Automatic, Modified Semi-Automatic and Manual. | GSR-SR GR 3.12(1) p52–53 | primary |
| C3-68 | An Automatic Stop signal is controlled by trains passing into, through and out of the automatic section, not by an operator. | GSR-SR GR 3.12(1)(a) p53 | primary |
| C3-69 | A Semi-Automatic Stop signal works as automatic while its "A" marker is lit; with the "A" extinguished it is a Manual Stop signal that goes "on" automatically when the section ahead is occupied and "off" only when operated with the sections ahead clear. | GSR-SR GR 3.12(1)(b) p53 | primary |
| C3-70 | A Modified Semi-Automatic Stop signal is a mid-section Automatic signal converted under special instructions; with "A" extinguished it clears automatically or manually as required (C.Memo 2/2011). | GSR-SR GR 3.12(1)(b)(a) p53 | primary |
| C3-71 | Colour-light signals in Automatic Block territory are three- or four-aspect. | GSR-SR GR 3.12(2) p53 | primary |

**Subsidiary signals: calling-on, shunt, co-acting, repeating (GR 3.13–3.16).**

| ID | Claim | Source | Conf |
|---|---|---|---|
| C3-72 | A Calling-on signal is a subsidiary signal with no independent "on" aspect: a short square-ended arm or a miniature colour light with a "C" marker. | GSR-SR GR 3.13(1) p53 | primary |
| C3-73 | It is fixed below a Stop signal governing approach; under special instructions below any other Stop signal except the Last Stop signal. | GSR-SR GR 3.13(2) p54 | primary |
| C3-74 | Taken "off", it calls the Loco Pilot to draw ahead with caution after stopping, though the Stop signal above stays "on", ready to stop short of any obstruction. | GSR-SR GR 3.13(3) p54 | primary |
| C3-75 | A Calling-on signal shows no light when "on". | GSR-SR GR 3.13(4) p54 | primary |
| C3-76 | The open-line GR text does not name the calling-on lamp colour; its drawing shows a pale miniature lamp lit below the red. | GSR-SR GR 3.13(6) p56 (drawing) | primary |
| C3-77 | The DFC rulebook specifies the calling-on as "a miniature yellow light provided with a 'C' marker". | GR-DFC GR 28(1) p54 | primary |
| C3-78 | A Shunt signal is a subsidiary signal: a white disc with a red bar, or a position-light signal; under special instructions, a miniature semaphore arm. | GSR-SR GR 3.14(1) p56 | primary |
| C3-79 | A Shunt signal may stand on its own post or below any Stop signal except the First Stop signal. | GSR-SR GR 3.14(3) p56 | primary |
| C3-80 | Several Shunt signals on one post: the top one applies to the extreme left-hand line, the next to the next line, and so on. | GSR-SR GR 3.14(4) p56 | primary |
| C3-81 | A Shunt signal "off" authorises drawing ahead with caution for shunting even with the Stop signal above at "on"; below a Stop signal it shows no light when "on". | GSR-SR GR 3.14(5)(6) p56–57 | primary |
| C3-82 | Where no Shunt signals exist, hand signals may be used for shunting. | GSR-SR GR 3.14(7) p57 | primary |
| C3-83 | Every Shunt signal type has two aspects: Stop (stop dead) and Proceed slow (proceed with caution for shunting). | GSR-SR GR 3.14(8)–(10) p57–59 | primary |
| C3-84 | Position-light Shunt: two white lights, horizontal for "on", inclined for "off"; the lit pair in the drawing runs from upper left to lower right. | GSR-SR GR 3.14(9) p58 (drawing) | primary |
| C3-85 | Co-acting signals duplicate a main signal lower on the post where the post height or an overbridge would hide the main arm or light; one of the two is always visible. | GSR-SR GR 3.15 p59 | primary |
| C3-86 | A Repeating signal, in rear of a fixed signal, repeats its aspect; it carries an "R" marker and is a banner, a square-ended arm, or a colour light. | GSR-SR GR 3.16(1)(2) p59 | primary |
| C3-87 | Repeating signal aspects are only "signal ON" and "signal OFF", repeating the signal ahead. | GSR-SR GR 3.16(3)–(5) p60–61 | primary |
| C3-88 | For unwarned signals, the Repeating signal sits far enough back for the train to stop at the Stop signal. | GSR-SR GR 3.16 Note p61 | primary |
| C3-89 | On SR, the banner repeater is a black-fringed yellow banner on an illuminated background: horizontal = signal ahead "on"; 45°–60° = signal ahead "off". It has no stop aspect and is numbered as its signal with suffix "R". | GSR-SR SR 3.16(i) p61 | primary |

**Markers and signs (GR 3.17).**

| ID | Claim | Source | Conf |
|---|---|---|---|
| C3-90 | Automatic Stop signal marker: letter "A" in black on a white circular disc. | GSR-SR GR 3.17(1) p62 (table) | primary |
| C3-91 | Semi-Automatic Stop signal marker: white illuminated "A" on black, lit when working as automatic, extinguished when working as manual. | GSR-SR GR 3.17(1) p62 (table) | primary |
| C3-92 | Colour-light Distant or Warner on a post by itself: "P" in black on a white circular disc. | GSR-SR GR 3.17(1) p62 (table) | primary |
| C3-93 | The "P" marker is dispensed with where a colour-light Distant is combined with a Last Stop signal under GR 3.07(7). | GSR-SR GR 3.17 Note p62 | primary |
| C3-94 | Intermediate Block Stop signal marker: "IB" in black on a white circular disc. | GSR-SR GR 3.17(1) p62 (table) | primary |
| C3-95 | Calling-on signal marker: "C" in black on a white circular disc. | GSR-SR GR 3.17(1) p62 (table) | primary |
| C3-96 | Repeating signal marker: "R" in black on white in semaphore territory; white illuminated "R" on black in colour-light territory. | GSR-SR GR 3.17(1) p62 (table) | primary |
| C3-97 | Gate Stop signal marker: "G" in black on a yellow circular disc. | GSR-SR GR 3.17(1) p63 (table) | primary |
| C3-98 | Gate Stop signal in Automatic Block territory: the yellow "G" disc plus a white illuminated "A" on black, lit only when the gates are closed and locked against road traffic. | GSR-SR GR 3.17(1) p63 (table + note) | primary |
| C3-99 | Arm sign: one black ring on a semaphore arm marks an approach Stop signal for goods running lines only. | GSR-SR GR 3.17(2) p63 (table) | primary |
| C3-100 | Arm sign: letter "D" in black on a semaphore arm marks an approach Stop signal for a dock platform. | GSR-SR GR 3.17(2) p63 (table) | primary |
| C3-101 | Other markers or signs need Railway Board approval. | GSR-SR GR 3.17(3) p63 | primary |
| C3-102 | A signal out of use carries two crossed bars, each at least 1 m long and 10 cm wide; a semaphore or disc out of use is fixed at "on", and no out-of-use signal is lit. | GSR-SR GR 3.18 p63 | primary |

**Junctions, route indicators, posts, repeaters, back-lights (GR 3.19–3.24).**

| ID | Claim | Source | Conf |
|---|---|---|---|
| C3-103 | Where lines diverge, signals go on a bracket post or an approved route indicator replaces separate signals, unless special instructions permit otherwise. | GSR-SR GR 3.19 p64 | primary |
| C3-104 | Exception: up to 75 km/h with manually operated multiple-aspect signals, a single-arm Home may serve, with point indicators on the facing points. | GSR-SR GR 3.19 proviso p64 | primary |
| C3-105 | On SR, route indicators show a route only when the signal is "off"; types are directional, non-directional, and LED-matrix-with-directional. | GSR-SR SR 3.19(i) p64 | primary |
| C3-106 | On SR, a directional route indicator shows a row of white lights to the left or right; it shows nothing for the straight route. A route shown with the signal not "off" counts as a failed signal. | GSR-SR SR 3.19(ii) p64 | primary |
| C3-107 | On SR, non-directional indicators are stencil (lit stencilled letter or number), multi-lamp (miniature lamps forming a letter or number) or projector type; no route or a wrong route with the signal "off" counts as a failed signal. | GSR-SR SR 3.19(iii) p64 | primary |
| C3-108 | On SR, LED-matrix and multi-lamp combined indicators are used in multiple-aspect colour-light territory with more than 3 lines on one or both sides of the main; they show the road number plus the directional row for a turnout, and nothing for the main/straight. | GSR-SR SR 3.19(iv)(v) p64 | primary |
| C3-109 | Where lines converge, signals go on separate posts, or a bracket, bridge or gantry if numerous. | GSR-SR GR 3.20 p65 | primary |
| C3-110 | On a bracket, bridge or gantry, each signal sits as nearly as possible over its line, the main-line signal highest, and left-to-right order matching the lines. | GSR-SR GR 3.21 p65 | primary |
| C3-111 | Only one signal per direction per post, except calling-on, shunt, co-acting and Warner, or under special instructions; then the top signal applies to the extreme left diverging line. Two Homes on one post: top = main line. | GSR-SR GR 3.22 p65 | primary |
| C3-112 | A signal whose arm and light can't be seen from where it is worked must be repeated there by an electric repeater. | GSR-SR GR 3.23 p65 | primary |
| C3-113 | A semaphore or disc signal whose light can't be seen from where it is worked has a back-light: a small white light when "on", none otherwise. | GSR-SR GR 3.24(1)(2) p67 | primary |
| C3-114 | On SR, no Line Clear may be given unless the back-light is clearly visible or defective-signal action has begun. | GSR-SR SR 3.24(i) p67 | primary |

### III-C · Equipment of signals (GR 3.25–3.35)

| ID | Claim | Source | Conf |
|---|---|---|---|
| C3-115 | Every station has the prescribed fixed signals, except on One Train Only sections and at stations exempted by approved special instructions. | GSR-SR GR 3.25 p67 | primary |
| C3-116 | No fixed signal may come into use until the Commissioner of Railway Safety has passed it. | GSR-SR GR 3.26 p67 | primary |
| C3-117 | On SR, every new or resited signal is passed by a Sighting Committee of the Transportation, Loco and Signal Inspectors before use. | GSR-SR SR 3.26(i)(ii) p68 | primary |
| C3-118 | On SR, a change in signalling at a station or section brings a Caution Order for 90 days (C.M. 4/2020). | GSR-SR SR 3.26(iii) p68 | primary |
| C3-119 | Minimum signals per direction, manually operated multiple-aspect: class B station — Distant, Home, Starter; class C — Distant, Home. The rule names classes B and C only. | GSR-SR GR 3.27 p68; GSR-WR GR 3.27 p64 says the same | primary |
| C3-120 | Modified lower quadrant needs a special order of the Railway Board; minimum per direction at class B — Distant, Home, Warner below the main Home, Starter; class C — Distant, Home. The rule names classes B and C only. | GSR-SR GR 3.28 p68–69; GSR-WR GR 3.28 p64 says the same | primary |
| C3-121 | Minimum signals per direction, two-aspect: class A — Warner, Home, Starter; class B single line — Outer, Home; class B double line — Outer, Home, Starter; class C — Warner, Home. | GSR-SR GR 3.29 p69; GSR-WR GR 3.29 p64–65 says the same | primary |
| C3-122 | Two-aspect class B stations also get a Warner if trains run through without stopping above 50 km/h. | GSR-SR GR 3.29(b) p69; GSR-WR GR 3.29(b) p65 says the same | primary |
| C3-123 | At a class D station a train is stopped as special instructions authorise; GR 3.31 prescribes no fixed signals for it. | GSR-SR GR 3.31 p69; GSR-WR GR 3.31 p65 says the same | primary |
| C3-124 | On SR, Station Warning Boards stand 1200 m (BG) or 1000 m (MG) short of flag and halt stations, to warn crews in fog. A text search of `GSR-WR` finds no Station Warning Board; WR's SR 3.31 provides an ENGINE STOP board and a HALT indicator board at class D stations (C3-261, C3-262). | GSR-SR SR 3.31(ii) p69; GSR-WR SR 3.31 p65–66 | primary |
| C3-260 | On WR, the Loco Pilot of a train with a scheduled halt at a class D station stops it as scheduled in the Working Time Table. | GSR-WR SR 3.31(1) p65 (SR 3.31(1)–(4) added by CS No. 32, 10.02.2014) | primary |
| C3-261 | On WR, an ENGINE STOP board stands 15 m ahead of the point on the platform where the train must stop for passengers to detrain and entrain. The board is 5 × 1 feet, lettered "ENGINE STOP" in black on a yellow background, on a 2 m high pole. | GSR-WR SR 3.31(2) p65 | primary |
| C3-262 | On WR, an Indicator Board stands on the approach end in rear of the class D station, 1000 m from the ENGINE STOP board, to indicate to the Loco Pilot of a train with a scheduled halt there. It is a white square board of 600 mm sides, bearing the word "HALT" in black on the bottom portion and a black dot in the centre of the upper portion, on a post painted in 300 mm bands of white and black, 2 m from rail level to the bottom of the board. The rule's diagram gives the dot a 200 mm diameter, the upper portion 450 mm and the lower 150 mm, and the letters 100 mm high and 400 mm long, but does not draw the word. | GSR-WR SR 3.31(3) p65 (text and diagram) | primary |
| C3-263 | On WR, the Loco Pilot of a train with a scheduled halt at a class D station starts it on the Guard's hand signal. | GSR-WR SR 3.31(4) p66 | primary |
| C3-125 | Shunting Limit Board: lettered "Shunting Limit" on the side facing the station, with a lamp showing white both ways at night; it marks how far shunting may go. | GSR-SR GR 3.32(1) p70; GSR-WR GR 3.32(1) p66 says the same | primary |
| C3-126 | The SLB or Advanced Starter on a single-line class B station must be at least 400 m (two-aspect) or 180 m (multiple-aspect or MLQ) from the opposing First Stop signal. | GSR-SR GR 3.32(1) p70; GSR-WR GR 3.32(1) p66 says the same | primary |
| C3-127 | Block Section Limit Board: lettered "Block Section Limit" on the side facing the station, white lamp both ways at night, at least 180 m in advance of the Home. It is provided at a double-line class B station worked on the Absolute Block System, "equipped with multiple-aspect or modified lower quadrant signalling and where there are no points or the outermost points at the approaching end are trailing"; it protects the fouling mark of the outermost trailing points, if any, and its location marks the limit of the block section at such stations. | GSR-SR GR 3.32(2) p70; GSR-WR GR 3.32(2) p66 | primary |
| C3-128 | Where traffic is light and slow, one Stop signal per direction may suffice; on very light traffic all signals may be dispensed with under approved special instructions. | GSR-SR GR 3.33(b)(c) p70–71; GSR-WR GR 3.33(b)(c) p66 says the same | primary |
| C3-129 | Multiple-aspect stations with through speed not above 50 km/h may have only a Distant and a Home per direction under approved special instructions. | GSR-SR GR 3.33 proviso p71; GSR-WR GR 3.33 proviso p66 says the same | primary |
| C3-130 | Every LC gate closing across the line has signals at an adequate distance showing Stop both ways while the gates are open to road traffic, unless interlocked with station signals or exempted. | GSR-SR GR 3.34(1) p71 | primary |
| C3-131 | A Gate Stop signal carries a "G" marker unless special instructions prohibit it. | GSR-SR GR 3.34(2) p71 | primary |
| C3-132 | On SR, the "G" marker is omitted at Gate Stop signals for rail-cum-road bridges, where a bridge lies between signal and gate, and on Gate Stop signals protecting points. | GSR-SR SR 3.34(ii) p71 | primary |

### III-D · Working of signals and points (GR 3.36–3.51)

| ID | Claim | Source | Conf |
|---|---|---|---|
| C3-133 | Every fixed signal fails safe: if any part of its connections fails, it stays at or returns to its most restrictive aspect. | GSR-SR GR 3.36(1) p72 | primary |
| C3-134 | A signal taken "off" is not replaced until the whole train has passed it, except to avert an accident, or under the 2015 procedure for replacing a departure Starter/Advanced Starter after advising the Loco Pilot by secured communication or written memo. | GSR-SR GR 3.36(2) p72 | primary |
| C3-135 | "Secured means of communication" for GR 3.36: GSM-R mobile train radio, TETRA, and trunking radio (MPT-1327) with CTCSS VHF (C.Memo 03/2015). | GSR-SR GR 3.36 Note p72 | primary |
| C3-136 | No fixed signal within station limits goes "off" without the Station Master's permission. | GSR-SR GR 3.36(3) p72 | primary |
| C3-137 | Fixed signals normally show their most restrictive aspect — except automatic signals. | GSR-SR GR 3.37(1) p73 | primary |
| C3-138 | An Automatic Stop signal normally shows Proceed; if the signal ahead is manual, it may normally show Caution or Attention. | GSR-SR GR 3.37(2) p73 | primary |
| C3-139 | Before signals go "off": facing points set and locked, trailing points set, and the line clear of obstruction. | GSR-SR GR 3.38(1) p74 | primary |
| C3-140 | On SR, the terminal-yard Stop Board is rectangular, painted yellow with "STOP" in black, with reflective material for night. | GSR-SR SR 3.38(iii)(c) p75 | primary |
| C3-141 | Facing points that are neither interlocked nor key-locked are locked for a train by clamp or through bolt with padlock; locking the lever alone is not enough. | GSR-SR GR 3.39 p78 | primary |
| C3-142 | Home signal: a train must first be stopped outside it unless the line is clear for an adequate distance beyond the Starter (double line) or beyond the trailing points or stopping place (single line). This "adequate distance" is the overlap. | GSR-SR GR 3.40(1) p78 | primary |
| C3-143 | The adequate distance beyond the Home is never less than 180 m with two-aspect signals, or 120 m with multiple-aspect or MLQ signals, except under approved special instructions. | GSR-SR GR 3.40(3) p78 | primary |
| C3-144 | Once the train has stopped outside the Home, it may be taken "off" if the line is clear up to the Starter (double) or trailing points (single). | GSR-SR GR 3.40(2) p78 | primary |
| C3-145 | An approved sand hump, or a derailing switch under special instructions, substitutes for the adequate distance. | GSR-SR GR 3.40(4) p78 | primary |
| C3-146 | Outer signal: not "off" until the train has stopped, unless the line is clear up to the Starter (double) or an adequate distance beyond the first facing points (single). | GSR-SR GR 3.41(1) p80 | primary |
| C3-147 | On SR, the Outer goes "off" only after the Home, and back "on" before it; a Loco Pilot seeing the Outer "off" with the Home "on" treats both as defective and stops at the Outer. | GSR-SR SR 3.41(i) p80 | primary |
| C3-148 | The Last Stop signal (and on double line the IB signal) is not taken "off" without Line Clear from the block station in advance. | GSR-SR GR 3.42 p80 | primary |
| C3-149 | On a station-controlled single-line IB section, direction of traffic must be established before Line Clear and before the IB signal goes "off" (C.M. 1/2019). | GSR-SR GR 3.42(2)(b) p80 | primary |
| C3-150 | A Warner is never taken "off" for a train booked to stop, or one being stopped out of course. | GSR-SR GR 3.43 p80 | primary |
| C3-151 | A Gate Stop signal goes "off" only with the LC free of obstruction and the gates closed and locked against road traffic. | GSR-SR GR 3.44 p80 | primary |
| C3-152 | A Calling-on signal goes "off" only after the train has stopped at the Stop signal above it. | GSR-SR GR 3.45 p81 | primary |
| C3-153 | The Outer, Home and Last Stop signal are never taken "off" for shunting; where Advanced Starters exist, Starters may be. | GSR-SR GR 3.46 p81 | primary |
| C3-154 | With two or more trains approaching at once, signals are taken "off" for one only, unless the interlocking or layout makes otherwise safe under special instructions. | GSR-SR GR 3.47 p81 | primary |
| C3-155 | Colour-light and position-light signals stay lit day and night; other signal, indicator, SLB, BSLB and Stop Board lamps are lit sunset to sunrise. | GSR-SR GR 3.49(1)(2) p82 | primary |
| C3-156 | A lamp-lighter finding a semaphore's red roundel broken, cracked or missing must not light it; the signal is then treated as defective. | GSR-SR GR 3.49(5) p83 | primary |
| C3-157 | On SR, Trap Indicators show a red target by day and red light by night both ways when the trap is set against the line; the disc's knife edge by day and a green light by night when set for the movement. | GSR-SR SR 3.49(iii)(a) p83 | primary |
| C3-158 | On SR, Point Indicators show a white target by day and white light by night both ways for the straight; the disc's knife edge by day and green light by night for the turnout. | GSR-SR SR 3.49(iii)(b)(1) p83 | primary |
| C3-159 | On SR, the Shunting Permitted Indicator is not a Stop signal: disc type shows a black disc with a yellow cross by day and a yellow cross light at night; light type shows a yellow cross light day and night. When shunting is not permitted it shows the knife edge or no light. | GSR-SR SR 3.49(iv) p84 | primary |
| C3-160 | Traps, slip sidings and catch sidings are kept set against the line they isolate. | GSR-SR GR 3.50 p84 | primary |
| C3-161 | On SR, traps are a scotch block, Haye's derail, single-switch trap point, or derailing switch (points leading to a short dead end). | GSR-SR SR 3.50(i)(a) p85 | primary |
| C3-162 | On SR, slip sidings stop vehicles escaping from the station to the main line; catch (and Kopcke) sidings catch runaways from the adjacent station or block section. Shunting and stabling on either is prohibited. | GSR-SR SR 3.50(i)(b) p85 | primary |
| C3-163 | On SR, a catch siding is due where a 1 in 80 falls toward the station, and a slip siding where a 1 in 100 falls away, within 50 m beyond the outermost points (C.M. 04/2022). | GSR-SR SR 3.50(ii) p86 | primary |
| C3-164 | Points normally lie set for the straight unless special instructions authorise otherwise. | GSR-SR GR 3.51(1) p86 | primary |
| C3-165 | On SR, a train that trails through wrongly set points stops at once; backing over trailed points is prohibited. | GSR-SR SR 3.51(iv) p87 | primary |

### III-E · Hand signals (GR 3.52–3.58)

| ID | Claim | Source | Conf |
|---|---|---|---|
| C3-166 | Hand signals are a flag (or, in emergency only, the hand) by day and a light by night. | GSR-SR GR 3.52(1)(2) p88–89 | primary |
| C3-167 | At night hand signals use red or green light, static or flashing (C.Memo 2/2008); a white light waved violently is a Stop signal only when no red light is available. | GSR-SR GR 3.52(3)(4) p89 | primary |
| C3-168 | On SR, hand lamps are uniform: held with the front facing away, the green slide is on the left and the red on the right. | GSR-SR SR 3.52(i) p89 | primary |
| C3-169 | Stop (stop dead): by day a red flag, or both arms raised with hands above the head; by night a red light, or a white light waved violently horizontally across the body. | GSR-SR GR 3.53 p89–90 | primary |
| C3-170 | Proceed: by day a green flag held, or one arm held steadily; by night a green light held steadily. | GSR-SR GR 3.54 p90–91 | primary |
| C3-171 | On SR, "All Ready": a green flag (or light) waved smartly three times overhead side to side, a pause, then twice vertically up and down. | GSR-SR SR 3.54(i) p91 | primary |
| C3-172 | Proceed with caution: a green flag or one arm (by night a green light) waved vertically up and down; given slower and slower to reduce speed further, ending in the Stop signal if a stop is wanted. | GSR-SR GR 3.55 p91–92 | primary |
| C3-173 | Shunting — move away from the person signalling: green flag or one arm (green light at night) moved slowly up and down. | GSR-SR GR 3.56(a) p92–93 | primary |
| C3-174 | Shunting — move towards the person signalling: green flag or one arm (green light at night) moved side to side across the body. | GSR-SR GR 3.56(b) p93–94 | primary |
| C3-175 | The two shunting signals are given slower and slower until the Stop signal, if a stop is wanted. | GSR-SR GR 3.56 Note p94 | primary |
| C3-176 | Shunting — move slowly for coupling: by day a green and a red flag held above the head, or both hands raised and moved toward and away from each other; by night a green light held above the head and moved by twisting the wrist. | GSR-SR GR 3.56(c) p94–95 | primary |
| C3-177 | A banner flag is a temporary fixed danger signal: red cloth on a post at each end, stretched across the line. | GSR-SR GR 3.57 p95 | primary |
| C3-178 | On SR, banner flags are at least 150 cm × 45 cm on poles at least 1.5 m high, and are not used at night. | GSR-SR SR 3.57(i)(vi) p95–96 | primary |
| C3-179 | The requisite hand-signal kit is a red and a green flag by day, and a lamp showing red, green and white by night. | GSR-SR GR 3.58(3) p96 | primary |

### III-F · Detonating signals (GR 3.59–3.64)

| ID | Claim | Source | Conf |
|---|---|---|---|
| C3-180 | Detonators (fog signals) clip to the rail and explode with a loud report when a wheel passes, to attract the Loco Pilot's attention. | GSR-SR GR 3.59 p97 | primary |
| C3-181 | A detonator is placed label up and fixed by bending its clasps round the railhead; on mixed gauge, on the common rail or one rail of each gauge. | GSR-SR GR 3.60 p97 | primary |
| C3-182 | In fog, two detonators about 10 m apart are placed at least 270 m outside the signal concerned, to tell the Loco Pilot where it is. | GSR-SR GR 3.61(1) p97 | primary |
| C3-183 | The Station Master must do this when he cannot see the visibility test object at 180 m or more. | GSR-SR GR 3.61(2)(a) p97 | primary |
| C3-184 | On SR, the visibility test post is black-and-white banded, lit at night, 180 m from the centre of the Station Master's office; fog-signal posts stand 270 m in rear of the First Stop signal. | GSR-SR SR 3.61(i)(c)(d) p98 | primary |
| C3-185 | On SR, staff withdraw beyond a 45 m safety radius before a detonator is exploded, preferably to the rear of the wheel. | GSR-SR SR 3.61(i)(g) p98 | primary |
| C3-186 | On SR, fog detonators are not needed where a reliable Fog Safe Device is on the loco, where double Distants give pre-warning, in Automatic territory, at Gate signals and departure signals, among others. | GSR-SR SR 3.61(i)(h)(i) p98 | primary |
| C3-187 | Protecting an obstruction: walk out showing Stop; one detonator at 400 m, three detonators about 10 m apart at 800 m. | GSR-SR GR 3.62(1) p101 | primary |
| C3-188 | On broad gauge those distances are 600 m and 1200 m; on SR's MG and NG sections, 500 m and 1000 m. | GSR-SR GR 3.62(1) proviso + Note (i) p101 | primary |
| C3-189 | If recalled before the obstruction clears, the railway servant leaves the three detonators down and picks up the single one on the way back. | GSR-SR GR 3.62(2) p101 | primary |
| C3-190 | On SR, a train obstructing Automatic territory is protected under GR 9.10, not GR 3.62. | GSR-SR SR 3.62(i) p101 | primary |
| C3-191 | On SR, Guards, Loco Pilots, Station Masters, gatemen, keymen, patrolmen and others carry a case of 10 detonators on duty. | GSR-SR SR 3.64(i)(a) p102 | primary |
| C3-192 | On SR, detonators made from 2010 have a 5-year shelf life, extendable by annual tests to 8 years at most (C.Memo 1/2012). | GSR-SR SR 3.64(iv)(c) Note 2 p103 | primary |

### III-G · Warning signals, formerly flare signals (GR 3.65–3.67)

| ID | Claim | Source | Conf |
|---|---|---|---|
| C3-193 | Part G, once "Flare Signals", was retitled "Signals to warn incoming train of danger ahead" by C.Memo 1/2010 of 23.02.2010. | GSR-SR Part G heading p110 | primary |
| C3-194 | As amended, the signal to warn an incoming train of an obstruction is a red flashing hand-signal lamp at night or a red flag by day. The amended GR text does not mention fusees. | GSR-SR GR 3.65 p110 | primary |
| C3-195 | It is used while the railway servant goes out to place detonators. | GSR-SR GR 3.66 p110 | primary |
| C3-196 | On SR, a Loco Pilot seeing a red flashing light stops immediately and acts as GR 3.78(4)(5) require (C.Memo 3/2021). | GSR-SR SR 3.66(i)(2) p110 | primary |
| C3-197 | Guards, Loco Pilots, patrolmen and gatemen on double/multiple-line, ghat, suburban or Automatic Block territory are supplied with the warning signal. | GSR-SR GR 3.67(1)(c) p111 | primary |

### III-H · Defective signals and the Loco Pilot's duties (GR 3.68–3.85)

| ID | Claim | Source | Conf |
|---|---|---|---|
| C3-198 | A Station Master who learns a signal is defective puts it "on", posts staff with hand signals and detonators at its foot, follows GR 3.69/3.70 to pass trains, and reports it to the maintainer and Control. | GSR-SR GR 3.68(1) p112–113 | primary |
| C3-199 | A defective Outer, Home or Routing signal may be passed at "on" by one of four authorities: a Proceed hand signal at its foot (if the driver was warned at the station in rear), a written authority delivered at its foot, the Calling-on signal, or the signal-post telephone under special instructions. | GSR-SR GR 3.69(3) p117–118 | primary |
| C3-200 | When the Home is defective, the Outer is also deemed out of order. | GSR-SR GR 3.69(4) p118 | primary |
| C3-201 | On SR, in multiple-aspect territory a defective Home makes the Distant defective too (C.M. 1/2019). | GSR-SR SR 3.69(3) p118 | primary |
| C3-202 | A defective Starter is passed on a written authority handed over at the station, plus hand signals or the Calling-on; a defective Advanced Starter on the written authority alone, unless it protects points. The train must stop at the station to receive it. | GSR-SR GR 3.70(1)–(3) p122–123 | primary |
| C3-203 | A standalone Warner or a Distant stuck "off": Stop hand signal at its foot, lights out at night, and the train is stopped then hand-signalled past; trains are warned by Caution Order at the station in rear. | GSR-SR GR 3.71(1)(a) + Note p124–125 | primary |
| C3-204 | Whenever a Stop signal at a Warner-equipped station is defective, the Warner for that line is kept "on" until it is fixed. | GSR-SR GR 3.72 p125 | primary |
| C3-205 | Gate Stop signal at "on": sound the prescribed whistle and stop in rear of it. With a "G" marker, wait 1 minute by day or 2 minutes by night, then draw up cautiously to the LC and pass on the gateman's hand signal, or stop short and be hand-signalled across. | GSR-SR GR 3.73(1)(2) p125 | primary |
| C3-206 | Without a "G" marker, the Loco Pilot proceeds only under special instructions. | GSR-SR GR 3.73(3) p125 | primary |
| C3-207 | On SR, the driver sounds one long continuous whistle stopping at a "G" Gate Stop signal; with no gateman showing hand signals, he stops 30 m short of the LC. | GSR-SR SR 3.73(i) p125 | primary |
| C3-208 | No signal where one is normally shown, a light out, a white light instead of a colour, a misleading or imperfect aspect, or more than one aspect: the Loco Pilot treats the signal as at its most restrictive aspect. | GSR-SR GR 3.74(1) p126 | primary |
| C3-209 | Exception: at night, an unlit semaphore Stop signal for approaching trains whose day aspect is clearly "off" — stop, then proceed cautiously at restricted speed to the station and report it. | GSR-SR GR 3.74(1) proviso p126 | primary |
| C3-210 | A dark or imperfect colour-light signal with a "P" marker: stop, confirm the "P" marker, then proceed prepared to stop at the next Stop signal. The "P" marker is what makes a dark signal passable without written authority. | GSR-SR GR 3.74(2) p127 | primary |
| C3-211 | On SR, a flickering or bobbing signal is treated as most restrictive; if it holds steady for 60 seconds, obey the steady aspect, otherwise treat it as defective. An Automatic signal showing two aspects at once is obeyed at its most restrictive. | GSR-SR SR 3.74(i) p127 | primary |
| C3-212 | IB Stop signal at "on": stop and call the block station in rear on the signal-post telephone. | GSR-SR GR 3.75(1) p127 | primary |
| C3-213 | With no working telephone, wait 5 minutes, then pass at "on" prepared to stop short of any obstruction: at most 15 km/h with a good view ahead, otherwise at most 8 km/h; report at the block station ahead. | GSR-SR GR 3.75(3) p127 | primary |
| C3-214 | A Station Master who knows the IB signal is defective treats the whole section to the next block station as one block section and issues a written authority to pass it without stopping. | GSR-SR GR 3.75(4) p127 | primary |
| C3-215 | On SR, after passing an IB signal at "on", the driver stays cautious up to the foot of the next station's First Stop signal, even if it shows "off". | GSR-SR SR 3.75(ii) p128 | primary |
| C3-216 | The Loco Pilot obeys every signal whether or not he knows its cause, but never trusts signals entirely. | GSR-SR GR 3.78(1) p130 | primary |
| C3-217 | After exploding a detonator: whistle intermittently, slow so as to stop short of any obstruction; after 1.5 km with no further detonator, resume authorised speed and report at the next station. | GSR-SR GR 3.78(2) p130 | primary |
| C3-218 | A warning signal of an obstruction (other than detonators): stop at once; if no further detail appears, wait 1 minute by day or 2 by night, then proceed cautiously to the next block station. | GSR-SR GR 3.78(4)(5) p130 | primary |
| C3-219 | On SR, the Passenger Warning Board stands at least 1000 m in rear of the First Stop, IB or outlying Gate Stop signal; it is omitted where a permissive Warner or Distant already stands 1000 m or more out. | GSR-SR SR 3.78(iii)(a) p131 | primary |
| C3-220 | On SR, the Goods Warning Board stands at least 1400 m in rear of the same signals on all BG sections, with approved reflective sheeting; it is omitted where an Inner Distant exists. | GSR-SR SR 3.78(iii)(b) + Note p132 | primary |
| C3-221 | On SR, a driver with no signal indication by his Warning Board controls speed as if the Stop signal ahead is "on", and speeds up only once an indication shows it is "off". | GSR-SR SR 3.78(iii)(c) p132 | primary |
| C3-222 | On SR, in fog the driver runs at a speed he can stop short of any obstruction, never above 60 km/h; in Automatic territory at most 60 km/h past a green, 30 km/h past a double yellow, and further restricted past a yellow (C.Memo 1/2011). | GSR-SR SR 3.78(iv) p132 | primary |
| C3-223 | The Loco Pilot is guided by the Stop signal above a Calling-on: stop at it if "on"; if the Calling-on is "off", draw ahead with caution after stopping. | GSR-SR GR 3.79 p132 | primary |
| C3-224 | On SR, in colour-light territory a board reads "Loco Pilots to pull up to signal number ___ if the same is at 'ON'", so trains close up to a signal with a Calling-on. | GSR-SR SR 3.79(i) p132 | primary |
| C3-225 | An Outer, Home or Routing signal "on" or defective is passed only on one of the authorities in C3-199, and never above 15 km/h. | GSR-SR GR 3.80 p132–133 | primary |
| C3-226 | On SR, a reception signal passed at danger without authority (or flying back in the train's face) brings a Restarting Memo, a 15 km/h restart, and an Accident Message (C.M. 4/2017). | GSR-SR SR 3.80(i)(ii) p133 | primary |
| C3-227 | A departure Stop signal "on" or defective is passed only after the train has stopped at that station and been authorised. | GSR-SR GR 3.81(1) p133 | primary |
| C3-228 | The Loco Pilot and Assistant Loco Pilot identify each signal as soon as it is visible and call its aspect out to each other; this does not relieve the Loco Pilot of responsibility. | GSR-SR GR 3.83 p136 | primary |
| C3-229 | With two or more engines, the leading Loco Pilot observes signals; the others take signals from him. | GSR-SR GR 3.84 p136 | primary |
| C3-230 | A Loco Pilot or Guard who sees a signal obscured by trees or burning dimly reports it at the next stopping station. | GSR-SR GR 3.85 p136 | primary |
| C3-231 | GR 3.14(8)(a)'s figure, two-aspect territory: the disc stands left of the post, its red bar pivoted by the post. "On": bar horizontal, red light. "Off": the bar's free end drops (about 35° in the figure), green light. | GSR-WR GR 3.14(8)(a) p54 (drawing) | primary |
| C3-232 | GR 3.14(8)(b)'s figure, multiple-aspect territory: "on" as in C3-231; "off": the bar's free end rises (about 30°), yellow light. | GSR-WR GR 3.14(8)(b) p55 (drawing) | primary |
| C3-233 | GR 3.16(3)'s figure: the banner repeater is a black-edged yellow band across a round white background, on a post with the "R" marker below. The band is horizontal at "on" and runs top left to bottom right at "off". | GSR-WR GR 3.16(3) p57 (drawing) | primary |
| C3-234 | GR 3.17(2)'s figure puts the black ring and the letter "D" at the outer end of a square-ended stop arm, over its white band. | GSR-WR GR 3.17(2) p61 (drawing) | primary |
| C3-235 | GR 3.18(1)'s figure shows the two crossed bars over a semaphore arm, a colour-light head, a disc signal and a route indicator. The bars are drawn in outline, so their colour is not shown. | GSR-WR GR 3.18(1) p62 (drawing) | primary |
| C3-236 | GR 3.10(1) names two kinds of departure Stop signal, Starter and Advanced Starter; under GR 3.10(3), where a train is guided by more than one starting signal, the outermost is the Advanced Starter. | GSR-WR GR 3.10(1)(3) p50 | primary |
| C3-237 | On CR, for a run-through train the Station Master takes off the Advanced Starter first, then the Intermediate Starter (if any) or Starter, then the Inner Home (if any) or Home. | GSR-CR SR 3.36-4(c) p152 | primary |
| C3-238 | On CR, the Starter and the Intermediate Starter (if provided) are departure signals inter-related with the Advanced Starter: when signals of such a group are defective, one written authority may cover passing all of them. | GSR-CR SR 3.68-3(b) p226 | primary |
| C3-239 | On WR and SCR, in fog at stations without track circuiting, no train is advanced beyond the Starter, or beyond the Intermediate Starter where one exists, up to the Advanced Starter. | GSR-WR SR 3.61(19) p113; GSR-SCR SR 3.61.8 p101 | primary |
| C3-240 | WR's form for passing defective signals at "on" (T/369-(3b)) lists the Intermediate Starter with the Outer, Home, Routing, Starter and Advanced Starter, at not more than 15 km/h. | GSR-WR Ch III Annexure-D p144 | primary |

**The rulebooks' drawings, read 2026-12-04 (`GSR-CR`, `GSR-SCR`, `GSR-WR`).** Page numbers are PDF page indexes. Each page image was looked at, not only its text layer, because the CR copy is a scan.

| ID | Claim | Source | Conf |
|---|---|---|---|
| C3-241 | GR 3.06(6)(a)'s figure, colour-light Warner on a post by itself: a one-lamp head lit green at the top of the post, below it a two-lamp head, green over red, and a "P" marker below that. "On" lights the fixed green and the lower red: Proceed with caution. "Off" lights the fixed green and the upper green: Proceed. | GSR-CR GR 3.06(6)(a) p84 (drawing); GSR-WR p42 draws the same | primary |
| C3-242 | GR 3.06(6)(b)'s figure, colour-light Warner below a Stop signal: two two-lamp heads on one post, each green over red. Red over red is Stop; green over red, Proceed with caution; green over green, Proceed. | GSR-CR GR 3.06(6)(b) p86 (drawing); GSR-WR p43 draws the same | primary |
| C3-243 | GR 3.16(5)'s figure, colour-light Repeating signal: a two-lamp head, green over yellow, with the illuminated "R" marker below. "On" lights the yellow (the signal it repeats is "on"); "off" lights the green (it is "off"). | GSR-CR GR 3.16(5) p124 (drawing); GSR-WR p56 draws the same | primary |
| C3-244 | GR 3.16(4)'s figure, semaphore-arm Repeating signal in two-aspect territory: a yellow square-ended arm with a black band near its end, the "R" marker on the post below. "On": arm horizontal, yellow light. "Off": arm lowered, green light. | GSR-CR GR 3.16(4) p122 (drawing) | primary |
| C3-245 | On CR, SR 3.16-1: a three-lamp colour-light Repeating signal, yellow, green, yellow top to bottom, with the lit "R" marker. The lower yellow alone: the signal it repeats is "on". Both yellows: it shows one yellow, one yellow with a route indicator, or double yellow. Green: it shows green. The rule applies once the aspect circuits on a section are changed, notified by a caution order for 30 days. | GSR-CR SR 3.16-1 + Note p124 (drawing + table) | primary |
| C3-246 | On CR (SR 3.17-1) and WR (SR 3.17), a Gate Stop signal that is a Semi-Automatic Stop signal and also protects points carries a white illuminated "A" and a white illuminated "AG", each on black. "A" is lit only when the gates are closed and locked and the points correctly set and locked; "AG" only when the gates are open or have failed but the points are set and locked; neither when the points are not set and locked. | GSR-CR SR 3.17-1 p132 (drawing); GSR-WR SR 3.17 p61 | primary |
| C3-247 | On CR, SR 3.08-1: a junction-type route indicator in multiple-aspect territory has five white lights in each arm. Indicator blank, main signal red, yellow, double yellow or green: no diversion. Three to five lights of the left arm lit with the main signal yellow: left-hand diversion; the right arm likewise. A yellow with at least 3 of the 5 lights lit counts as the signal correctly taken "off". | GSR-CR SR 3.08-1 p102 (drawing) | primary |
| C3-248 | GR 3.24: a semaphore or disc signal whose light cannot be seen from where it is worked has a back-light, to show whether the light is burning. The back-light shows a small white light when "on" and no light at all in any other position. Any fixed light used with a semaphore signal shows a back-light. None is needed where other arrangements at the working place show whether the lights burn. | GSR-CR GR 3.24(1)-(4) p136 | primary |
| C3-249 | No copy read draws a head for the Gate-cum-Distant, IB-cum-Distant or either Last Stop-cum-Distant: CR pages 78-137, SCR pages 37-76 and WR pages 41-62 were looked at on 2026-12-04. SCR lists their aspects in text only, matching C3-39 to C3-42. | GSR-SCR SR 3.07.1(4) p46 | primary |
| C3-250 | On SCR, single-Distant territory (SR 3.07.1 table): (1) Distant Y, Home R: stop at the Home. (2) Distant YY, Home Y, main Starter R: stop at the main-line Starter. (3) Distant YY, Home Y with route indicator, loop Starter R: stop at the loop Starter. (4) Distant YY, Home Y with route indicator, loop Starter Y, Advanced Starter G: run through via the loop. (5) Distant, Home, main Starter and Advanced Starter all G: run through on the main line. | GSR-SCR SR 3.07.1 p45 (table) | primary |
| C3-251 | On SCR, Double-Distant territory (SR 3.07.1(2) table): (1) Distant YY, Inner Distant Y, Home R: stop at the Home. (2) Distant G, Inner Distant YY, Home Y, main Starter R: stop at the main-line Starter. (3) all G through the Advanced Starter: run through. (4) Distant YY, Inner Distant YY, Home Y with route indicator, loop Starter R: stop at the loop Starter. (5) the same, loop Starter Y and Advanced Starter G: run through via the loop. The Distant stands generally 2 km from the Stop signal, and double-Distant sections have no warning board. | GSR-SCR SR 3.07.1(2) p45 (table) | primary |
| C3-252 | On CR, SR 3.07-1's Double Distant chart (Distant, Inner Distant, Home): G, G, G for a train running through on the main line; G, YY, Y for one received on the main line; YY, YY, Y with route indicator for one received on the loop; YY, Y, R for one stopped at the Home. All four agree with SCR's table (C3-251). | GSR-CR SR 3.07-1 p94 (table) | primary |
| C3-253 | On SCR (SR 3.78.1), the Signal Warning Board stands at least 1400 m in rear of a station's First Stop signal or a Gate Stop signal, normally left of its line, except where a second Distant exists. Its drawing: a yellow circle between two horizontal yellow bands on a black board, on a post banded yellow and black. A driver with no signal indication by it controls speed as if the Stop signal is "on". | GSR-SCR SR 3.78.1 p117 (drawing) | primary |
| C3-254 | On CR (SR 3.26-5), on single-Distant territory a warning board for goods trains stands 1400 m in rear of the first Stop signal, "a circle between two parallel lines and painted Yellow on a black board". | GSR-CR SR 3.26-5 + Note p140 | primary |
| C3-255 | On CR (SR 3.26-6), where trains run above 120 km/h, except in Automatic territory, a high-speed approach warning board stands 1800 m in rear of the first Stop or gate signal: a circular disc 0.6 m across, black diagonal bands on yellow, 2.1 m above rail level, with a track magnet beside it. If the Loco Pilot does not acknowledge the warning within 5 seconds, the brakes bring the train down to 100 km/h. | GSR-CR SR 3.26-6 p140 | primary |
| C3-256 | On CR (SR 3.26-4), at class D halts and flag stations, ENGINE STOP boards stand 15 m from each platform end on single line, and 15 m from the end where the engine stops on double line, to show where the engine stops: 5 ft by 1 ft, "ENGINE STOP" in black on yellow, over a 7 ft pole. | GSR-CR SR 3.26-4 p140 | primary |
| C3-257 | On SCR (SR 3.35.1(2)), an "S" marker indicator shows the Loco Pilot the position of the facing points at an outlying siding. Its drawing: a yellow disc 0.904 m across with a black "S" 0.304 m high, on a post banded black and white in 0.304 m bands up from rail level. | GSR-SCR SR 3.35.1(2) p76 (drawing) | primary |
| C3-258 | On CR (SR 3.07-1), the Distant of a Double Distant pair is identified by alternate luminous yellow and black bands painted on its post, with the "P" marker. Its figure: a three-lamp head, yellow, green, yellow top to bottom; "on" lights both yellows (Attention), "off" lights the green (Proceed). | GSR-CR SR 3.07-1 p94 (drawing) | primary |
| C3-259 | GR 3.08(4)(a) and (b)'s figures: the two-aspect colour-light Stop signal is a two-lamp head, green over red; the three-aspect one is a three-lamp head, green, yellow, red top to bottom. Each aspect lights one lamp: red Stop, yellow Caution, green Proceed. | GSR-CR GR 3.08(4) p98, p100 (drawing); GSR-WR p48 draws the same | primary |

---

## Chapter IX — The Automatic Block System (`GSR-SR`)

### IX-A · Double line (GR 9.01–9.02)

| ID | Claim | Source | Conf |
|---|---|---|---|
| C9-01 | Automatic Block on double line needs continuous track circuits or axle counters. | GSR-SR GR 9.01(1)(a) p304 | primary |
| C9-02 | The line between two block stations may be divided into automatic block signalling sections, each running from one Stop signal to the next, with entry governed by the first. | GSR-SR GR 9.01(1)(b) p304 | primary |
| C9-03 | An automatic signal may not show "off" unless the line is clear up to the next Stop signal and for an adequate distance beyond it; it goes "on" automatically as soon as the train passes it. | GSR-SR GR 9.01(1)(c) p304 | primary |
| C9-04 | That adequate distance (the overlap) is at least 120 m on double line, unless approved special instructions say otherwise. | GSR-SR GR 9.01(2) p304 | primary |
| C9-05 | On SR, each automatic signal is controlled by the track circuit up to the next signal plus the overlap track circuit, which is never under 120 m; a train on the controlling track circuit holds the signal at red. | GSR-SR SR 9.01(i) p305 | primary |
| C9-06 | Under special instructions, one Automatic signal per direction between two stations may be a Modified Semi-Automatic signal, controlled by the Station Master ahead and interlocked with that station's signals (C.Memo 2/2011). | GSR-SR GR 9.01(3)(a)(b) p304 | primary |
| C9-07 | In fog or bad visibility the mid-section Modified Semi-Automatic may be worked with its "A" extinguished, which also extinguishes the "A" of the rear station's Advanced Starter and the next station's Home. | GSR-SR GR 9.01(3)(d) p304 | primary |
| C9-08 | A Modified Semi-Automatic at "on" with "A" extinguished: stop and contact the Station Master ahead; if he can't be reached, wait 5 minutes, then pass at no more than 10 km/h to the next signal, prepared to stop short of any obstruction, and report it. | GSR-SR GR 9.01(4) p305 | primary |
| C9-09 | An Automatic Stop signal with an "A" marker at "on": stop in rear, wait 1 minute by day or 2 by night; if still "on", sound the code whistle, exchange signals with the Guard, then proceed with great caution as far as the line is clear toward the next Stop signal. | GSR-SR GR 9.02(1) p306 | primary |
| C9-10 | While stopped there, the Guard shows a Stop hand signal to the rear. | GSR-SR GR 9.02(2) p306 | primary |
| C9-11 | If curvature, fog, rain, dust, propelling or anything else hides the line ahead, the speed past it must never exceed 10 km/h; the Loco Pilot may call the Guard to the cab to keep look-out. | GSR-SR GR 9.02(3)(4) p306 | primary |
| C9-12 | After passing an Automatic signal at "on", the Loco Pilot stays cautious until the next Stop signal and acts on its indication only after reaching it, even if it shows "off". | GSR-SR GR 9.02(5) p306 | primary |
| C9-13 | On SR, the speed after passing an Automatic signal at "on" is at most 15 km/h even in good visibility. | GSR-SR SR 9.02(i)(a) p306 | primary |
| C9-14 | On SR, a train following through on an Automatic at "on" keeps at least 150 m or two clear OHE spans behind the train or obstruction ahead (75 m or one span for an EMU); in dense fog, at most 10 km/h, keeping the tail lamp ahead in view (C.Memo 1/2011). | GSR-SR SR 9.02(ii) p307 | primary |

### IX-B · Single line (GR 9.03–9.08)

| ID | Claim | Source | Conf |
|---|---|---|---|
| C9-15 | Single-line Automatic Block also needs continuous track circuits or axle counters, plus an established direction of traffic. | GSR-SR GR 9.03(1)(a)(b) p307 | primary |
| C9-16 | Direction of traffic is established only after Line Clear is obtained from the station ahead, and a train is started only after it is established. | GSR-SR GR 9.03(1)(b)(c) p307 | primary |
| C9-17 | Line Clear is impossible unless the line is clear up to the First Stop signal of the receiving station and an adequate distance beyond it. | GSR-SR GR 9.03(1)(d) p307 | primary |
| C9-18 | Every Stop signal against the established direction of traffic stays at "on". | GSR-SR GR 9.03(1)(g) p308 | primary |
| C9-19 | The single-line adequate distance in GR 9.03 is at least 180 m. | GSR-SR GR 9.03(2) p308 | primary |
| C9-20 | Minimum signals per direction on single-line Automatic Block: a manual Home and Starter at each station, plus an Automatic signal in rear of the Home (which special instructions may dispense with). | GSR-SR GR 9.04 p309 | primary |
| C9-21 | Single-line Home: not "off" unless clear to the Starter and at least 120 m beyond. Last Stop signal: not "off" without direction of traffic and the line clear to the next Automatic signal, or 180 m beyond a Manual one. | GSR-SR GR 9.06 p310 | primary |
| C9-22 | Single-line Automatic at "on": stop and wait 1 or 2 minutes; then, if a telephone is at the signal, get permission from the Station Master ahead or CTC operator; with no working telephone, whistle, exchange signals with the Guard, and proceed with great caution. | GSR-SR GR 9.07(1)–(3) p312 | primary |
| C9-23 | On SR, an EMU motorman passing an Automatic at "on" gives a two-pause-two bell signal to the Guard; three rings call the Guard to the cab. | GSR-SR SR 9.07(i)(b) p313 | primary |
| C9-24 | Without CTC, the Station Master runs trains at and between stations; with CTC, the CTC operator runs the whole section, and may hand a station to its Station Master in emergency. | GSR-SR GR 9.08 p314 | primary |

### IX-C · Both lines (GR 9.09–9.16)

| ID | Claim | Source | Conf |
|---|---|---|---|
| C9-25 | A train stopped in an automatic section: the Guard at once shows Stop to the rear and checks the tail lamp. If it can't proceed, it is protected with one detonator at 90 m and two detonators 10 m apart at not less than 180 m. | GSR-SR GR 9.10 p315 | primary |
| C9-26 | A Loco Pilot who passed an Automatic at "on" reports it at the next reporting station; on SR that is the next stopping station. | GSR-SR GR 9.11 + SR 9.11(i) p315 | primary |
| C9-27 | A prolonged failure of automatic signalling means working station to station under special instructions. | GSR-SR GR 9.12 p315 | primary |
| C9-28 | With authority Form T/B 912: 25 km/h on straight with clear view, 10 km/h with view impaired, 15 km/h over facing points. | GSR-SR GR 9.12 Note p315 | primary |
| C9-29 | On SR, with all signals failed and no communication, trains enter the affected section at least 15 minutes apart unless special instructions set less. | GSR-SR SR 9.12(ii)(5) p317 | primary |
| C9-30 | Trains in Automatic territory run only in the established direction; moving against it needs special instructions ensuring the line behind is clear to the station in rear. | GSR-SR GR 9.13 p331 | primary |
| C9-31 | A Semi-Automatic working as automatic is passed at "on" under GR 9.02/9.07; working as manual and defective, only under Ch III part H. | GSR-SR GR 9.14(1)(2) p333 | primary |
| C9-32 | On SR, Semi-Automatic signals are switched by a king lever or knob: reversed locks the points and runs the signal as automatic with the "A" lit; normal returns it to manual with the "A" out. | GSR-SR SR 9.14(i)(c) p334 | primary |
| C9-33 | Gate Stop signal at "on" in Automatic territory: with "A" lit, follow GR 9.02/9.07; with "A" out, whistle, stop, wait 1 or 2 minutes, draw up to the LC, and cross on the gateman's (or else the Assistant Loco Pilot's) hand signal. | GSR-SR GR 9.15 p334–335 | primary |
| C9-34 | On SR, that whistle is one long continuous whistle, and the stop is 30 m short of the LC when no gateman is signalling. | GSR-SR GR 9.15 Note p335 | primary |
| C9-35 | On SR, gate-controlled Semi-Automatic signals carry the yellow "G" disc plus the "A" marker light, and the gate control can't release until the gates are closed and locked. | GSR-SR SR 9.15(i) p335 | primary |

### IX-D · Rule table for the simulator (GR 9.16 diagrams)

**This is the test oracle the plan names.** Read from the two diagrams on
p336–337. The page is printed rotated: the train runs upward, and each column is
one moment. Signals are numbered 1 (rearmost) to 5 in the train's direction.
The diagrams are "not drawn to scale" (GR 9.16) and show no overlap, so they fix
the **order** of aspects, not distances or timing.

| ID | Claim | Source | Conf |
|---|---|---|---|
| C9-36 | Three-aspect, train in rear of signal 1: all five signals green. | GSR-SR GR 9.16 p336 (diagram) | primary |
| C9-37 | Three-aspect, train past signal *n*: signal *n* red, *n−1* yellow, *n−2* and further back green. Behind the train the sequence is R → Y → G. | GSR-SR GR 9.16 p336 (diagram) | primary |
| C9-38 | Four-aspect, train in rear of signal 1: all five signals green. | GSR-SR GR 9.16 p337 (diagram) | primary |
| C9-39 | Four-aspect, train past signal *n*: signal *n* red, *n−1* single yellow, *n−2* double yellow, *n−3* and further back green. Behind the train the sequence is R → Y → YY → G. | GSR-SR GR 9.16 p337 (diagram) | primary |
| C9-40 | The diagrams show a signal turning red as soon as the train has passed it, consistent with C9-03. | GSR-SR GR 9.16 p336–337 + GR 9.01(1)(c)(ii) | primary |
| C9-41 | The four-aspect head in the diagram has the same lamp order as GR 3.08's drawing (C3-47): double yellow lights the top and third lamps. | GSR-SR GR 9.16 p337 vs GR 3.08 p46 | primary |
| C9-42 | The DFC rulebook carries the same pair of diagrams, three- and four-aspect ("automatic change of sequence of aspects behind the train"). Its drawings were not checked. | GR-DFC GR 27 p53 (text) | primary |

---

## Chapter IV — Train lights, signal exchange, whistle and bell codes (`GSR-SR`)

**Scope note.** The hand signals proper (flag and lamp) are GR 3.52–3.58, in
Ch III part E above. Ch IV holds the rest of what a crew signals with: lamps on
the train, the "All Right" exchange, and the whistle and bell codes.

### IV-A · Headlights, marker lights, tail lamps (GR 4.14–4.17)

| ID | Claim | Source | Conf |
|---|---|---|---|
| C4-01 | No train may run at night, in fog, or in long tunnels unless the engine carries an electric headlight and two white marker lights (oil or electric). The reprint misprints "approved" as "unapproved" here. | GSR-SR GR 4.14(1) p156 | primary |
| C4-02 | An engine shunting in stations and yards shows two red marker lights front and rear, at night or in poor visibility. | GSR-SR GR 4.14(2) p157 | primary |
| C4-03 | The headlight is dimmed when standing at a station and when meeting a train on an adjacent double or multiple track. | GSR-SR GR 4.14(3) p157 | primary |
| C4-04 | If the headlight fails, or the engine runs tender-first in emergency, the two white marker lights show in the direction of travel and speed is limited by special instructions. | GSR-SR GR 4.14(4) p157 | primary |
| C4-05 | With a defective headlight at night or in fog on a section with reflective engineering signals (BG and MG), the speed limit is the severest TSR in the block section or 40 km/h, whichever is lower. | GSR-SR GR 4.14(5) p157 | primary |
| C4-06 | Outside station limits at night or in poor visibility, a train needs at least one red tail light, plus two side lights showing red to the rear and white toward the engine; side lights may be dispensed with on goods trains and EMUs. | GSR-SR GR 4.15(1)(a) p158 | primary |
| C4-07 | A light engine carries at least one red tail light; coupled light engines carry it on the rear engine. | GSR-SR GR 4.15(1)(b)(c) p158 | primary |
| C4-08 | The last vehicle shows the train is complete: by day a tail board or an (unlit) red tail lamp; by night or in poor daytime visibility a red tail lamp showing a flashing red light (C.Memo 1/2010). | GSR-SR GR 4.16(1) p159 | primary |
| C4-09 | In emergency only, under special instructions, a red flag may stand in for the tail board or unlit tail lamp. | GSR-SR GR 4.16(3) p159 | primary |
| C4-10 | On SR, the day tail board is a signal-red disc lettered "LV" in white, on all trains except EMUs; EMUs carry a turnover board with a red cross on white. | GSR-SR SR 4.16(i) p159 | primary |
| C4-11 | On SR, train sets "like Vande Bharat" use the rear cab's built-in red marker lights as the tail lamp, day and night; if that fails, an LED flashing tri-colour hand lamp (C.M. 2/2023). | GSR-SR SR 4.16(i) p159 | primary |
| C4-12 | A Station Master who sees a train pass without a tail board or lamp has the station ahead stop it and check it is complete, and withholds closing the block section until told it is. | GSR-SR GR 4.17(2) p160 | primary |
| C4-13 | Where block-proving axle counters or continuous track circuits prove the section clear and the train complete, the train is still stopped ahead, but the block section need not be held. | GSR-SR GR 4.17(3) p160 | primary |

### IV-B · Signal exchange, held trains, the Guard's alarm (GR 4.42–4.45)

| ID | Claim | Source | Conf |
|---|---|---|---|
| C4-14 | The Loco Pilot and Guard exchange signals with each other as special instructions prescribe. | GSR-SR GR 4.42(1) p182 | primary |
| C4-15 | Running through a station, crew look out for and acknowledge the station staff's "All Right" signal; if anything is wrong, staff show Stop and the crew stop at once. | GSR-SR GR 4.42(2) p182 | primary |
| C4-16 | On SR, "All Right" is a green flag held out horizontally by day, or a green light waved horizontally by night, exchanged on both sides of the train. | GSR-SR SR 4.42(i) p183 | primary |
| C4-17 | On SR, crew acknowledge "All Right" by repeating it, and the Loco Pilot also gives a long whistle. | GSR-SR SR 4.42(ii)(e) p183 | primary |
| C4-18 | On SR, train sets "like Vande Bharat" switch on a side "signal exchange light" at both cabs when passing a station (C.M. 2/2023). | GSR-SR SR 4.42(ii) Note 2 p183 | primary |
| C4-19 | On SR, a train whose crew fail to exchange "All Right" is stopped at the next block station and treated as a runaway until checked. | GSR-SR SR 4.42(iii)(a) p184 | primary |
| C4-20 | Held at the First Stop signal for 5 minutes without apparent cause: the Loco Pilot whistles to warn the Guard and sends the Brakesman or Assistant Loco Pilot to the Station Master, showing Stop toward the station. After 15 minutes (or less under special instructions) the Guard goes back to protect the rear. | GSR-SR GR 4.44(1) p187 | primary |
| C4-21 | On SR, on stopping at the First Stop signal the Loco Pilot gives one long continuous whistle; after 5 minutes, two long two short to warn the Guard. | GSR-SR SR 4.44(i) p187 | primary |
| C4-22 | A Guard with no communication to the engine attracts the Loco Pilot by applying his hand brake sharply and releasing it suddenly, and turning the side lamps to show red toward the engine. | GSR-SR GR 4.45(2) p188 | primary |

### IV-C · Whistle codes (GR 4.50, SR 4.50(i))

**The GR only says the code is set by special instructions** (GR 4.50(2));
the table below is Southern Railway's. Read from the drawing (p191–193), since
the text extraction drops the long-blast dashes. `o` = short, `—` = long.

| ID | Claim | Source | Conf |
|---|---|---|---|
| C4-23 | The engine whistle is sounded before putting the engine in motion, when entering a tunnel, and as special instructions prescribe; the code itself is set by special instructions. | GSR-SR GR 4.50 p191 | primary |
| C4-24 | On SR, `o`: leading engine ready to start, or the banker acknowledging; engine ready to leave or go to the loco yard; on the run, assistance not required or banker acknowledging it has stopped. | GSR-SR SR 4.50(i) no. 1 p191 | primary |
| C4-25 | On SR, `o o`: call for the Guard's signal; signals not exchanged by the Guard or by station staff. | GSR-SR SR 4.50(i) no. 2 p191 | primary |
| C4-26 | On SR, `— o`: Guard to release brakes; before starting from a station or mid-section; main line clear after backing into a siding. | GSR-SR SR 4.50(i) no. 3 p192 | primary |
| C4-27 | On SR, `o o o`: Guard to apply brakes; train out of control, Guard to assist. | GSR-SR SR 4.50(i) no. 4 p192 | primary |
| C4-28 | On SR, `o o o o`: train cannot proceed (accident, failure, obstruction); protect the train in rear. | GSR-SR SR 4.50(i) no. 5 p192 | primary |
| C4-29 | On SR, `— — o o`: call the Guard to the engine. | GSR-SR SR 4.50(i) no. 6 p192 | primary |
| C4-30 | On SR, `o — o`: token not received or missed; wrong authority to proceed; passing a Stop signal at "on" on proper authority. | GSR-SR SR 4.50(i) no. 7 p192 | primary |
| C4-31 | On SR, `—`: vacuum recreated on a ghat, remove sprags; passing an Automatic signal at "on"; passing an IB signal at "on" with its telephone out of order; on the run, acknowledging the Guard's signal. | GSR-SR SR 4.50(i) no. 8 p192 | primary |
| C4-32 | On SR, `————` continuous: approaching a tunnel, curve, cutting, poor visibility or accident site; recalling the man protecting the rear; material train ready; running through a station; approaching a Stop signal at "on" or with signals obscured; detained at a Stop signal. | GSR-SR SR 4.50(i) no. 9 p192 | primary |
| C4-33 | On SR, `— o — o`: train parting; train arriving incomplete. | GSR-SR SR 4.50(i) no. 10 p192 | primary |
| C4-34 | On SR, `o o —`: alarm chain pulled; insufficient vacuum in engine; Guard applies vacuum brake. | GSR-SR SR 4.50(i) no. 11 p192 | primary |
| C4-35 | On SR, `— —`: raise pantograph; `— o —`: lower pantograph. Each is acknowledged by the other engine. | GSR-SR SR 4.50(i) nos. 12–13 p193 | primary |
| C4-36 | On SR, `— o o`: signal arm lowered but light out; arm not fully "off"; defective signal. | GSR-SR SR 4.50(i) no. 14 p193 | primary |
| C4-37 | On SR, `— — —`: fouling mark not cleared. | GSR-SR SR 4.50(i) no. 15 p193 | primary |
| C4-38 | On SR, short blasts sounded frequently: apprehension of danger; danger warning to an approaching train whose path is fouled; working single line during total communication failure or temporary single-line working; moving in the wrong direction or against the established direction in Automatic territory. | GSR-SR SR 4.50(i) no. 16 p193 | primary |
| C4-39 | On SR, long blasts sounded intermittently: approaching a level crossing. | GSR-SR SR 4.50(i) no. 17 p193 | primary |
| C4-40 | On SR, whistle boards are yellow with black lettering, "W/L" or "W". | GSR-SR SR 4.50(ii)(2) p194 (drawing) | primary |
| C4-41 | On SR, "W/L" boards stand on the approach to every unmanned LC, and to manned LCs without a clear view; drivers sound intermittent long whistles from the board until past the crossing. | GSR-SR SR 4.50(ii)(3)(i) p194 | primary |
| C4-42 | On SR, "W" boards stand in rear of curves, cuttings and tunnels that block the view; drivers whistle continuously from the board until the track ahead is in view. | GSR-SR SR 4.50(ii)(3)(ii) p194 | primary |

### IV-D · Bell codes, EMU/MEMU/DEMU (GR 4.51, SR 4.51(i))

`O` = one ring. Each code is acknowledged by repeating it.

| ID | Claim | Source | Conf |
|---|---|---|---|
| C4-43 | Where bell communication exists between Loco Pilot and Guard, the code is set by special instructions. | GSR-SR GR 4.51 p194 | primary |
| C4-44 | On SR: `O` stop train; `OO` start train; `OOO` Guard required by Loco Pilot; `OOOO` protect the train in rear. | GSR-SR SR 4.51(i) nos. 1–4 p195 | primary |
| C4-45 | On SR: `O pause O` speed restriction over, resume speed; `OO pause OO` passing an Automatic signal at "on"; `OOO pause OOO` motorman not to exceed the prescribed speed. | GSR-SR SR 4.51(i) nos. 5–7 p195 | primary |
| C4-46 | On SR, if the bell fails, the same code is sounded on the horn, together with the matching hand signal. | GSR-SR SR 4.51(ii) p195 | primary |

---

## Chapter XVII — Working of trains on electrified sections (`GSR-SR`)

### XVII-A · Definitions and power blocks (GR 17.01–17.02)

| ID | Claim | Source | Conf |
|---|---|---|---|
| C17-01 | Every train-working rule applies on electrified sections too, except where Ch XVII says otherwise. | GSR-SR GR 17.01 p455 | primary |
| C17-02 | A neutral section is a short insulated, dead stretch of overhead equipment separating areas fed by adjacent sub-stations or feeding posts. | GSR-SR GR 17.02(3) p455 | primary |
| C17-03 | A Power Block blocks a section to electric traffic only; it is usually done by switching off power to that section. | GSR-SR GR 17.02(4) + Note 4 p455 | primary |
| C17-04 | A feeding post is where incoming feeders from the grid sub-station terminate; a supply control post (or switching station) is the switchgear assembly controlling OHE supply, including feeding posts and sectioning and paralleling posts. | GSR-SR GR 17.02(2)(5) + Note 5 p455 | primary |
| C17-05 | The Traction Power Controller (TPC) controls power on the traction distribution system; the Traction Loco Controller (TLC) books electric locos and crews. | GSR-SR GR 17.02(7) + Notes 6–7 p455 | primary |
| C17-06 | A tower wagon is a self-propelled vehicle for maintaining and repairing OHE. | GSR-SR GR 17.02(6) p455 | primary |
| C17-07 | On SR, a Caution Board (fig 1, 90 × 60 cm, "CAUTION UNWIRED TURNOUTS") stands at the first OHE mast past the take-off of an unwired track; electric crews stop short if wrongly signalled onto it. | GSR-SR SR 17.02(i) p456 + fig 1 p476 | primary |
| C17-08 | On SR, the electric-traction-limit board (fig 2, 90 × 60 cm, "ELECTRIC ENGINE STOP") stands ahead of the entry to unwired track; electric stock enters only on written authority with pantographs lowered and locked. | GSR-SR SR 17.02(ii) p456 + fig 2 p476 | primary |
| C17-09 | On SR, during an OHE supply failure, emergency feed may be arranged, with Caution Orders telling drivers the mast numbers at which to lower and raise pantographs. | GSR-SR SR 17.02(iii) p456 | primary |
| C17-10 | On SR, a programmed Power Block is requested TPC → Controller on Form ETR.1 and granted to the OHE official on ETR.2; steam and diesel trains may still run through on a Caution Order. | GSR-SR SR 17.02(iv) p457 | primary |

### XVII-B · Inspection, permit-to-work, safety distance (GR 17.03–17.06)

| ID | Claim | Source | Conf |
|---|---|---|---|
| C17-11 | On SR, OHE is foot-patrolled: the whole suburban section daily, non-suburban twice a week. | GSR-SR SR 17.03(i) p461 | primary |
| C17-12 | Work near electrical equipment by anyone other than the competent railway servant needs a written permit-to-work, issued with the TPC's knowledge. | GSR-SR GR 17.04 p462 | primary |
| C17-13 | On SR, no work within 2 m of live OHE parts without a permit-to-work on Form ETR-3; anyone working near 25 kV AC live equipment keeps himself and his tools more than 2 m away. | GSR-SR SR 17.04(i) p462 + SR 17.06(iv) p464 | primary |
| C17-14 | On SR, the OHE is 25 kV AC. | GSR-SR SR 17.04(i), 17.06(iv) p462–464 | primary |
| C17-15 | All electrical equipment is treated as live and dangerous at all times unless specially made dead; caution notices are fixed at vulnerable places. | GSR-SR GR 17.05(1) p462–463 | primary |
| C17-16 | Nobody climbs onto loco, tender, carriage or wagon roofs under OHE unless it is dead and earthed. | GSR-SR GR 17.05(2) p463 | primary |
| C17-17 | On SR, every OHE mast carries a painted horizontal black line at rail level and the track-centre-to-mast distance; track may not drift more than 30 mm in setting distance or 20 mm in level from those marks. | GSR-SR SR 17.06(i) p463 | primary |

### XVII-C · Neutral sections and their boards (GR 17.07)

| ID | Claim | Source | Conf |
|---|---|---|---|
| C17-18 | Unless special instructions allow otherwise, the Loco Pilot coasts through a neutral section with power switched off; boards tell him where to switch off and on. | GSR-SR GR 17.07 p464 | primary |
| C17-19 | The DFC rule differs: the Loco Pilot coasts through with power off and the pantograph lowered. | GR-DFC GR 268(a) p245 | primary |
| C17-20 | On SR, warning boards stand 500 m (fig 4) and 250 m (fig 5) ahead of the neutral section. | GSR-SR SR 17.07(i) p464 | primary |
| C17-21 | Figs 4 and 5 are drawn as 45 × 75 cm upright boards with a diamond outline and the distance ("500M" / "250M") in a box at the centre. | GSR-SR fig 4–5 p476 (drawing) | primary |
| C17-22 | On SR, boards per figs 6 and 7 mark where power is switched OFF and ON, and no Loco Pilot passes between them with power on. | GSR-SR SR 17.07(i) p464 | primary |
| C17-23 | Fig 6 (40 × 80 cm) shows two vertical bars with a horizontal bar in the gap between them; fig 7 (40 × 80 cm) shows three vertical bars in an unbroken line. The text lists "figures 6 and 7" against "OFF and ON" in that order without saying "respectively", so fig 6 = OFF and fig 7 = ON is a reading of the word order. | GSR-SR SR 17.07(i) p464 + fig 6–7 p476 (drawing) | primary |
| C17-24 | On SR, approach a neutral section at no less than 30 km/h, so the train coasts across without stalling. | GSR-SR SR 17.07(i) p464 | primary |
| C17-25 | On SR, the Assistant Loco Pilot calls out every permanent display board and the Loco Pilot repeats it, as they do for signal aspects. | GSR-SR SR 17.07(i) p464 | primary |
| C17-26 | On SR, a temporary neutral section (needed for speed restrictions under 30 km/h within 1 km of a neutral section, or for emergency feed) has the same 500 m / 250 m warning boards, then boards per figs 8 and 9 where pantographs are lowered and raised. | GSR-SR SR 17.07(ii) p464–465 | primary |
| C17-27 | Fig 8 is "LOWER PANTO" and fig 9 "RAISE PANTO", each 61 × 43 cm with a pantograph symbol and a down or up arrow. | GSR-SR fig 8–9 p476 (drawing) | primary |
| C17-28 | On SR, temporary-neutral-section warning boards are provided only if the arrangement lasts more than 24 hours; drivers get Caution Orders naming where to lower and raise. | GSR-SR SR 17.07(ii) p465 | primary |

### XVII-D · Tower wagons and OHE breakdowns (GR 17.08–17.09)

| ID | Claim | Source | Conf |
|---|---|---|---|
| C17-29 | On SR, tower wagons are treated as light engines; maximum 40 km/h for a 4-wheeler and 100 km/h for an 8-wheeler BG tower wagon, subject to sectional limits. | GSR-SR SR 17.08(i) p466 | primary |
| C17-30 | On SR, when the TPC isolates a faulty OHE section, the first train on the adjacent line gets a Caution Order for 20 km/h by day and 10 km/h by night, with a sharp look-out. | GSR-SR SR 17.09(vi) p474 | primary |
| C17-31 | On SR, a train held over 3 minutes in section for "no tension" is checked end to end by the Assistant Loco Pilot and Guard, then protected under GR 6.03, or GR 9.10 in Automatic territory. | GSR-SR SR 17.09(vii)(1)(ii) p474–475 | primary |

## Stations — section 4 (`ST-*`)

Written 2026-11-23 for `PLAN-coverage.md` slice B1. The station classes come
from the three rulebooks in this folder, read as text by me: `GSR-WR` pages 32
and 33, `GSR-SCR` page 30, `GSR-CR` page 62. GR 1.03 reads the same in all
three; the Subsidiary Rules under it differ, and each row says whose it is.
`GSR-SR` is not in this folder, so Southern Railway's SR 1.03 was not read.

The worked examples (ST-70 onward) and the New Delhi profile (ST-80 onward)
come from `games/cabin`'s research of 2026-11-15 to 2026-11-19. The OSM counts
I made myself from cabin's yard files; every other row there was read by a
cabin research agent and **not re-opened here**, so each keeps cabin's tag at
best and its source title says so.

### ST-A · Classes of station (GR 1.03 and the zones' SR 1.03)

| ID | Claim | Source | Conf |
|---|---|---|---|
| ST-01 | For the rules, stations are divided into two categories: block stations and non-block stations. | GSR-WR GR 1.03(1) p32; same text GSR-SCR p30, GSR-CR p62 | primary |
| ST-02 | Block stations are those at which the Loco Pilot must obtain an authority to proceed, under the system of working, to enter the block section; under the Absolute Block System they are of three classes. | GSR-WR GR 1.03(2) p33; same text GSR-SCR p30, GSR-CR p62 | primary |
| ST-03 | Class A: Line Clear may not be given for a train unless the line on which it is to be received is clear for at least 400 m beyond the Home signal, or up to the Starter. | GSR-WR GR 1.03(2) p33; same text GSR-SCR p30, GSR-CR p62 | primary |
| ST-04 | Class B: Line Clear may be given for a train before the line has been cleared for its reception within the station section. | GSR-WR GR 1.03(2) p33; same text GSR-SCR p30, GSR-CR p62 | primary |
| ST-05 | Class C: block huts, where Line Clear may not be given unless the whole of the last preceding train has passed complete at least 400 m beyond the Home signal and is continuing its journey. Class C includes an Intermediate Block Post. | GSR-WR GR 1.03(2) p33; same text GSR-SCR p30, GSR-CR p62 | primary |
| ST-06 | Non-block stations, or class D stations, are stopping places between two consecutive block stations that do not form the boundary of any block section. | GSR-WR GR 1.03(3) p33; same text GSR-SCR p30, GSR-CR p62 | primary |
| ST-07 | On WR, class D stations are of two types: those with a siding called a key siding, known as "DK" stations, and those with no siding, called flag stations. | GSR-WR SR 1.03(1) p33 | primary |
| ST-08 | On WR, a Special class station is any station not worked under A, B, C or D class conditions. | GSR-WR SR 1.03(2) p33 | primary |
| ST-09 | On SCR, Special class is any *block* station that cannot be worked under class A, B or C conditions. | GSR-SCR SR 1.03(2) p30 | primary |
| ST-10 | On SCR, a station's class must be stated in the working rules of that station and in the Working Time Table. | GSR-SCR SR 1.03(1) p30 | primary |
| ST-11 | On CR, any station that cannot be worked under A, B, C or D class conditions is Special class, and the working rules of a Special class station must have the approval of the Commissioner of Railway Safety. | GSR-CR SR 1.03-1 p62 | primary |
| ST-12 | GR 1.03 names no class of station but A, B and C, the three classes of block station under the Absolute Block System, and D, the non-block station. In both copies read, Special class appears only in the Subsidiary Rule printed after it (read 2026-12-11). | GSR-WR GR 1.03(1)–(3) p32–33, SR 1.03(2) p33; GSR-SCR GR 1.03 and SR 1.03(2) p30 | primary |
| ST-207 | Every station is provided with Station Working Rules applicable to it, issued under special instructions, in addition to the General Rules for Indian Railways and the railway's Subsidiary Rules. | GSR-WR GR 5.06(1) p229; same text GSR-SCR p167 | primary |
| ST-208 | Kirandul (KRDL), Waltair Division: "Class of Station : Class ‘B’"; "a class ‘B’ terminal station with MACL signaling system" on a single line; "Standard I" interlocking "with isolation", worked from "1 end cabin at east end with 72 levers"; trains worked under the Absolute Block System. | ST-SWR-ECOR KRDL p5 (§2, §2.1), p10 (§4.1), p12, p22 (Appendix B §1.1) | primary |
| ST-209 | Silakjhori (SZY), Waltair Division: "Class of station ‘B’ CLASS"; "DOUBLE LINE"; Multiple Aspect Colour Light Signals; "Standard II (R)" interlocking, a central electronic interlocking worked from a VDU; Absolute Block with double-line lock block instruments. | ST-SWR-ECOR SZY p5 (§2, §2.1), p8, p9 (§4), p28 (Appendix B §1) | primary |
| ST-210 | Ambagaon (AGB), Waltair Division: "Class of station ‘B’ class"; Multiple Aspects Color Light Signal; "Standard II R", an electronic interlocking worked from a VDU; Absolute Block. The document disagrees with itself in three places: §2.1(d) on p5 reads "Double Line between AGB-AGZ & AGB-KPRR" and the table on p9 "Double Line", while the axle-counter paragraphs on p55 and p62 call the section between AGB and KPRR single line; p5 gives the route as ‘E’ Special (§2) and as "D" (§2.1 h); and it places the station at km 281.429 (§2) and km 271.410 (§2.1 i). A web search summary that called Ambagaon a class D station had read the route letter as the class. | ST-SWR-ECOR AGB p5 (§2, §2.1), p9, p55, p62 | primary |
| ST-211 | Borra Guhalu (BGHU), Waltair Division: "Class of station ‘B’ class"; "Single line"; Multiple Aspect Colour Light Signals; "Standard-II (R) with Electronic Interlocking"; a single-line token-less block instrument. | ST-SWR-ECOR BGHU p1 (§2, §2.1), p3, p5 (§4), p37 (Appendix B) | primary |
| ST-212 | Jharmunda, Sambalpur Division: "Class of station : ‘B’ class"; a three-line station on the Balangir Jn.–Khurda Road Jn. section, broad gauge, not electrified; "Standard-II Electronic Interlocking" with multiple-aspect colour-light signals; Absolute Block. Its general-location block has no single or double line field, and its Line Clear rules head the sections towards Boudh and Purunapani "For Single line Section". The document prints no station code. | ST-SWR-ECOR JHARMUNDA p4 (§2, §2.1), p7 (§4.1), p17 | primary |

### ST-W · The words the classes use (GR 1.02)

Read 2026-12-11 in `GSR-WR` p28–32 and compared word for word with `GSR-SCR`
p24–29 and `GSR-CR` p46–58; the CR pages were checked against their page images.
`GSR-SCR` numbers WR's items (20) to (37) one lower, because it defines Loco
Pilot at (37), not (19); `GSR-CR` numbers them as WR does. Among the items in
the rows below, the one difference in wording is CS No. 55 (C1-04, C1-05).
C1-01, the fouling mark, is in XV-E.

| ID | Claim | Source | Conf |
|---|---|---|---|
| C1-02 | "Authority to proceed" means the authority given to the Loco Pilot of a train, under the system of working, to enter the block section with his train. | GSR-WR GR 1.02(6) p28; same text GSR-SCR p24, GSR-CR p46 | primary |
| C1-03 | "Block section" means that portion of the running line between two block stations on to which no running train may enter until Line Clear has been received from the block station at the other end of the block section. | GSR-WR GR 1.02(10) p28; same text GSR-SCR p25, GSR-CR p48 | primary |
| C1-04 | An Intermediate Block Post is "a class 'C' station on a single line or double line or multiple line, remotely controlled from the block station in rear". WR's wording is from CS No. 55 (04.01.2019); `GSR-SCR`, corrected only to 06.07.2015, says "a class 'C' station on a double line" only. | GSR-WR GR 1.02(31) p30; same text GSR-CR GR 1.02(31) p52; GSR-SCR GR 1.02(30) p26 (double line only) | primary |
| C1-05 | Intermediate Block Signalling is an arrangement of signalling on single, double or multiple line in which a long block section is split into two portions, each a separate block section, by providing an Intermediate Block Post. As in C1-04, `GSR-SCR` says "on double line" only. | GSR-WR GR 1.02(32) p30 (CS No. 55); same text GSR-CR GR 1.02(32) p52; GSR-SCR GR 1.02(31) p26 (double line only) | primary |
| C1-06 | The last Stop signal is "the fixed Stop signal of a station controlling the entry of trains into the next block section". | GSR-WR GR 1.02(34) p30; same text GSR-SCR GR 1.02(33) p27, GSR-CR p52 | primary |
| C1-07 | Line Clear is the permission given from a block station to a block station in rear for a train to leave the latter and approach the former; or the permission obtained by a block station from a block station in advance for a train to leave the former and proceed towards the latter. | GSR-WR GR 1.02(37) p30; same text GSR-SCR GR 1.02(36) p27, GSR-CR p52 | primary |
| C1-08 | Station limits are the portion of a railway which is under the control of a Station Master and is situated between the outermost signals of the station, or as may be specified by special instructions. | GSR-WR GR 1.02(52) p31; same text GSR-SCR p28, GSR-CR p56 | primary |
| C1-09 | On WR, on a double line section the station limits lie between the outermost signals on each line separately. CR's SR 1.02(52)-1 reads: "On double line, station limits will be separate for each direction." | GSR-WR SR 1.02(52) p31; GSR-CR SR 1.02(52)-1 p56 | primary |
| C1-10 | On SCR, the station limits at a class D station are the portion of the railway that lies within the ends of the platform. | GSR-SCR SR 1.02.52 p28 | primary |
| C1-11 | GR 1.02(54) defines the station section as "that section of station limits" described in two clauses, both at a class B station: (1) one provided with two-aspect signals, (2) one provided with manually operated multiple-aspect or modified lower-quadrant signals. It names no other class. | GSR-WR GR 1.02(54) p31–32; same text GSR-SCR p29, GSR-CR p56, p58 | primary |
| C1-12 | Station section, class B, two-aspect signals, double line: between the Home signal and the last Stop signal of the station, in either direction. | GSR-WR GR 1.02(54)(1)(a) p32; same text GSR-SCR p29, GSR-CR p56 | primary |
| C1-13 | Station section, class B, two-aspect signals, single line: between the Shunting Limit Boards or Advanced Starters, if any; between the Home signals if there are no Shunting Limit Boards or Advanced Starters; between the outermost facing points if there are no Home signals, Shunting Limit Boards or Advanced Starters. | GSR-WR GR 1.02(54)(1)(b) p32; same text GSR-SCR p29, GSR-CR p56 | primary |
| C1-14 | Station section, class B, manually operated multiple-aspect or modified lower-quadrant signals, double line: between the outermost facing points and the last Stop signal of the station in either direction, or between the Block Section Limit Board, where provided, and the last Stop signal in either direction. | GSR-WR GR 1.02(54)(2)(a) p32; same text GSR-SCR p29, GSR-CR p58 | primary |
| C1-15 | Station section, class B, manually operated multiple-aspect or modified lower-quadrant signals, single line: between the Shunting Limit Boards or Advanced Starters, if any; between the outermost facing points if there are no Shunting Limit Boards or Advanced Starters. | GSR-WR GR 1.02(54)(2)(b) p32; same text GSR-SCR p29, GSR-CR p58 | primary |
| C1-16 | GR 5.18(2) uses the term without naming a class: sub-rule (1), which bars drawing a train waiting for an authority to proceed out up to an Advanced Starter unless a track circuit or axle counter between the Starter and the Advanced Starter shows it there, "shall not apply in case of shunting of a train within a station section itself". | GSR-WR GR 5.18(2) p235; same text GSR-SCR p172 | primary |

### ST-G · Four stations near Delhi, smallest to largest (`OSM-CABIN`)

Counted by me on 2026-11-23 from cabin's yard files (`grep -c '^point '` and
`'^platform '`), which `cabin-osm` built from OpenStreetMap extracts. A
"point" here is a place where the track graph branches, after cabin promoted
yard and siding ways to running track where a platform needed it: at NDLS 29
such ways, at HUK 2. It is not a count from a signalling plan, and OSM is
volunteer-mapped, so every row is `secondary`.

| ID | Claim | Source | Conf |
|---|---|---|---|
| ST-70 | Holambi Kalan (HUK): 2 platforms and 6 points in cabin's extract of 2026-11-18. | OSM-CABIN huk.yard | secondary |
| ST-71 | Narela (NUR): 2 platforms and 10 points in cabin's extract of 2026-11-18. | OSM-CABIN nur.yard | secondary |
| ST-72 | Delhi Sarai Rohilla (DEE): 5 platforms and 44 points in cabin's extract of 2026-11-18. The extraction box is wide and catches lines that are not the terminal's own, and a sixth, unnumbered platform 300 m away was dropped as not DEE's. | OSM-CABIN dee.yard; cabin README | secondary |
| ST-73 | New Delhi (NDLS): 16 platform tracks and 148 points in cabin's extract of 2026-11-15. | OSM-CABIN ndls.yard | secondary |
| ST-74 | Sahibabad Junction was meant as the junction example, but its proposed box held no platform and nothing named Sahibabad, so no count exists for it. | OSM-CABIN, cabin research/stations.md | UNSOURCED |
| ST-75 | No source read gives the GR class or the commercial category of HUK, NUR, DEE or NDLS. | — | UNSOURCED |

### ST-N · New Delhi, as cabin found it

| ID | Claim | Source | Conf |
|---|---|---|---|
| ST-80 | New Delhi has 16 platforms; platform 1 is on the Paharganj side and platform 16 on the Ajmeri Gate side. The station once had 12. | WP-NDLS; AG18 §4.2 p4 | secondary |
| ST-81 | 351 trains are operated from NDLS in the 2016 timetable: 106 originating, 106 terminating, 139 passing. At most 275 run on any one day; that day's three parts, 87, 87 and 103, add to 277, not 275, and the paper's hourly chart sums to 275. | AG18 §5.2.1 p5 (cabin V-01 to V-03) | secondary |
| ST-82 | Platforms 1–4 serve north-bound trains, 5–11 passing trains, and 12–16 east- and south-bound trains (2016–18). | AG18 §7.1 p9 (cabin V-39) | secondary |
| ST-83 | Platform 5 is the busiest, at an average 23 trains a day, then platform 3 at 22 (2016, from the berthing chart). | AG18 §5.2.1 p5 (cabin V-40) | secondary |
| ST-84 | A news report of January 2025 says NDLS's route relay interlocking has 11,000 relays and handles up to 1,122 signalled movements. | ITV-NDLS (cabin S-04) | secondary |
| ST-85 | A 1999 trade article gives a Delhi interlocking of 1,122 routes, 28 running lines, 238 signals and 188 point sets, but names Old Delhi junction, not NDLS. The same 1,122 is attached to two stations by two sources. | RG-1999 (cabin S-05), against ITV-NDLS | UNCONFIRMED |
| ST-86 | No public source found gives the position of any real NDLS signal, a track diagram, a route table, or which track serves which platform. | cabin research/signalling-search.md S-06 | UNSOURCED |

### ST-R · Categories, names, interlocking and the panel (rows ST-101 to ST-206)

Read 2026-11-23 for `PLAN-coverage.md` slice B1 by a sonnet research agent;
merged by me with its row ids moved up by 100 (its ST-01 is ST-101 here),
because ST-01 to ST-86 above were already taken. Its `ST-DFC-GR` is this
ledger's `GR-DFC`. It re-read cabin's six panel claims (ST-187 to ST-201):
five were found at source, and the 2023 train-detection chapter would not
open, so cabin's three colour quotes from it are `UNSOURCED` here (ST-190).

Read 2026-11-23. Method: PDFs downloaded with curl and read with pdftotext; web pages read with `obscura fetch --dump text`; the SEM Part I Chapter VII PDF is a scanned image with no text layer, so its pages were rendered to PNG and read by eye (no OCR). Refused or unreadable: the whole `indianrailways.gov.in` domain (including `/railwayboard/` and the zonal subdomains `cr.`, `ecr.`, `ncr.`, `ser.`) returned a "Site Under Construction" page for every document tried, including the IR 2023 Chapter 17 PDF (retried once with `--stealth`, same page); `eparlib.nic.in` did not resolve and `eparlib.sansad.in` timed out, so no Lok Sabha / Rajya Sabha PDF was opened (the PIB print of the 21 March 2018 Lok Sabha reply was opened instead); a pib.gov.in page (PRID 2287638) timed out; the piyushgoyal.in mirror of the PIB release returned "Page not found". `rb.indianrailways.gov.in` served the files it hosts.

#### Sources

| ID | Document | Status |
|---|---|---|
| `ST-PIB-2017` | "Minister of Railways directs to re-categorize railway stations taking into account earnings, passenger footfall, strategic importance", PIB, Ministry of Railways, posted 28 Dec 2017, Release ID 1514446. https://pib.gov.in/PressReleasePage.aspx?PRID=1514446 | read in full |
| `ST-PIB-2018` | "Categorization of Railway Stations", PIB, Ministry of Railways, 21 Mar 2018 17:32 IST, written reply in Lok Sabha by MoS Shri Rajen Gohain. https://www.pib.gov.in/newsite/PrintRelease.aspx?relid=177784&reg=48&lang=2 | read in full |
| `ST-CAG-2026` | CAG Report No. 31 of 2026 (Compliance Audit, Railways), "Passenger amenities and sanitation at non-suburban railway stations in Indian Railways", signed 2026-08-05, "Laid in Lok Sabha/Rajya Sabha on ____" (date blank in the copy read). https://cag.gov.in/webroot/uploads/download_audit_report/2026/31-of-2026_English-06a7d64c80a81c8.50673742.pdf | read the cited sections (Executive Summary, Ch. I incl. footnotes 1, 2, 12, Table 1.1, Ch. II 2.1 timeline, footnote 107, norms paragraphs) |
| `ST-WIKI-CAT` | "Categorization of Indian Railway stations by commercial importance", Wikipedia, revision oldid 1335599573. https://en.wikipedia.org/wiki/Categorization_of_Indian_Railway_stations_by_commercial_importance | read in full |
| `ST-BS-2017` | "Railways revise station categories to improve services", IANS in Business Standard, 28 Dec 2017. https://www.business-standard.com/article/news-ians/railways-revise-station-categories-to-improve-services-117122800506_1.html | read in full |
| `ST-OI-2017` | "Govt sets criterias for re-categorising railway stations", Oneindia, 30 Dec 2017. https://www.oneindia.com/india/govt-sets-criterias-for-re-categorising-railway-stations-2611168.html | read in full |
| `ST-IRFCA-STN` | "Railway Stations" FAQ, Indian Railways Fan Club Association (volunteer-run, not an IR document). https://www.irfca.org/faq/faq-station.html | read in full |
| `ST-IRFCA-JAR` | "Jargon and Technical Terms - I", Indian Railways Fan Club Association (volunteer-run, not an IR document). https://irfca.org/faq/faq-jargon.html | read in full |
| `ST-RCET` | "2.6 Railway Station", lecture notes for CE8702 Railways, Airports, Docks and Harbour Engineering, Rohini College of Engineering & Technology (study notes). https://www.rcet.org.in/uploads/academics/rohini_75308459648.pdf | read in full (5 pages) |
| `ST-IRISET-S1` | "S-1 Basics of Signal Engineering", IRISET Secunderabad, issued November 2009, Version A2 (hosted at cse.iitkgp.ac.in). Quotes GR 1.02 and SEM Part I (1988) with Addendum and Corrigendum Slip No. 6 (RB letter 2003/SIG/SEM/3 dated 19.05.2004). https://cse.iitkgp.ac.in/~chitta/CRR/sigDocs/S1-basics.pdf | read the cited chapters (1.4, 2, 14, 15) |
| `ST-SEM1-7` | Signal Engineering Manual Part I, Chapter VII "Requirements of Signalling", Railway Board (code manual; scan dated 2019-05-10, printed pages 27-61, edition year not printed on the pages read). https://rb.indianrailways.gov.in/uploads/codesmanual/SEM-I/Sem_1_chap-VII.pdf | read the cited pages by eye from page images (PDF pages 12, 15-17, 22-25, 32-33, 35); no text layer |
| `ST-SEM2-21` | Signal Engineering Manual Part II, Chapter XXI "Relay & Electronic Interlocking", Railway Board (HTML copy; no date on the page; Part B Electronic Interlocking is blank: "Section left blank"). https://rb.indianrailways.gov.in/uploads/codesmanual/SEM-II/SignalEngineering%20ManualIICh21_data.htm | read in full |
| `ST-ICM` | Indian Railways Construction Manual, Ministry of Railways, December 2023. https://www.iricen.gov.in/iricen/Works_Manuals/Indian%20Railways%20Construction%20Manual.pdf | read the cited sections (406(7), 1605) |
| `ST-SS155` | RDSO Report No. SS/155/2019, "Standardization of the typical circuits for Electronic Interlocking", Version 2.0 dated 29.03.2022 (174 pages). https://www.iricen.gov.in/iricen/other_manual/ircm_ref_docs/1625.pdf | read the cited sections (General notes, Ch. 2 VDU Operation, 6.2, 12-4) |
| `ST-SPN203` | RDSO/SPN/203/2011 Version 1, "Specification for Electronic Interlocking for Big Yards", effective 13/09/2011 (24 pages). https://www.iricen.gov.in/iricen/other_manual/ircm_ref_docs/1609.pdf | read the cited sections (1.0, 8.5) |
| `ST-CAMTECH` | CAMTECH/S&T/2022-23/ID-EI/1.0, "Guidelines on Interface Design of Electronic Interlocking Installation", IRCAMTECH Gwalior, December 2022. https://rb.indianrailways.gov.in/public/ourOrganization/public/pdf/Guidelines%20on%20Interface%20design%20of%20EI%20installation_December%202022_ed62a2e2_1762857618697.pdf | read the cited sections (1.1, operator console, glossary) |
| `ST-PIB-EI26` | PIB Release ID 2288381, Ministry of Railways, posted 23 Jul 2026, Lok Sabha reply. https://www.pib.gov.in/PressReleasePage.aspx?PRID=2288381&reg=1&lang=1 | read the cited paragraph |
| `ST-PIB-EI25` | PIB Release ID 2202873, Ministry of Railways, posted 12 Dec 2025, Rajya Sabha reply. https://www.pib.gov.in/PressReleasePage.aspx?PRID=2202873&reg=48&lang=2 | read the cited paragraph and table |
| `ST-PIB-EI23` | PIB Release ID 1988781, Ministry of Railways, posted 20 Dec 2023, Lok Sabha written reply. https://www.pib.gov.in/PressReleasePage.aspx?PRID=1988781&reg=48&lang=2 | read the cited paragraph |
| `ST-CH17` | IR 2023 Chapter 17 "Train Detection - Track Circuits & Axle Counters", Railway Board Signal Directorate. https://indianrailways.gov.in/railwayboard/uploads/directorate/signal/2023/17-Train%20Detection%20-%20Track%20Circuits%20%26%20Axle%20Counters.pdf | did not open ("Site Under Construction" HTML page, 1,040 bytes; same with `--stealth`) |
| `ST-LS-4325` | Lok Sabha Unstarred Question 4325, 21.03.2018, https://eparlib.nic.in/bitstream/123456789/769983/1/AU4325.pdf | did not open (DNS failure on eparlib.nic.in; the PIB print of the same reply is ST-PIB-2018); search excerpt only |
| `ST-ZONAL-CAT` | Zonal railway PDFs on station categories: `cr.indianrailways.gov.in/cris//uploads/files/1726117410760-CATEGORISATION OF STATIONS.pdf`, `ecr.indianrailways.gov.in/uploads/files/1728373996310-Category of stations.pdf`, `ecr.indianrailways.gov.in/uploads/files/1741264166128-stations over DDU division.pdf`, `ncr.indianrailways.gov.in/uploads/files/1747996376423-Commercial.pdf` | did not open ("Site Under Construction" HTML); search excerpt only |
| `ST-HALT-MC` | Railway Board "Policy Guidelines on Halt Stations" master circular (Para 9.0), https://indianrailways.gov.in/railwayboard/uploads/directorate/traffic_comm/18_06_2025%20Para%209_0%20of%20Halt%20-%20Master%20Circular.pdf | did not open ("Site Under Construction", also with `--stealth`) |
| `ST-COMM1` | Indian Railways Commercial Manual Vol. I, Chapter 1, https://indianrailways.gov.in/railwayboard/uploads/codesmanual/CommManual-I/ComercialManualCh1_data.htm | did not open ("Site Under Construction") |
| `ST-SEM1-OTHER` | SEM Part I chapters I, II, III, V, VIII, IX, X at `rb.indianrailways.gov.in/uploads/codesmanual/SEM-I/Sem_1_chap-<n>.pdf` | did not open (served the Railway Board "Lifeline to the Nation" HTML page, 57,262 bytes, not a PDF). Chapter IV opened but is budget estimates; Chapter VI opened as a 6-page scan and was not read |
| `ST-SEM2-17` | SEM Part II chapters 1-10 and 17-18 at `rb.indianrailways.gov.in/uploads/codesmanual/SEM-II/SignalEngineering ManualIICh<n>_data.htm` | did not open (same HTML page); chapters 11-16 and 19-20 opened but are not about track detection and were not used |
| `ST-ARCHIVE` | An archive.org copy of the Chapter 17 PDF | not tried: the fetch was blocked by the tool permission system and was not retried |
| `ST-SWR-ECOR` | Station Working Rules of five East Coast Railway stations, one PDF each, fetched 2026-12-12 from `oldeastcoastrail.indianrailways.gov.in/uploads/files/` (the `eastcoastrail.` host served a "Site Under Construction" page, HTTP 404, for the same file names): Kirandul, `1719289286683-KRDL_FULL_SWR_20042024.pdf`, 35 pages, Waltair Division, no. WTF/5/SWR/KRDL; Silakjhori, `1719289522811-SZY_FULL_SWR_12032024.pdf`, 57 pages; Ambagaon, `1719289016866-AGB_FULL_SWR_26042024.pdf`, 71 pages; Borra Guhalu, `1719289069628-BGHU%20SWR.pdf`, 65 pages; Jharmunda, `1740642050728-SWR%20of%20JHARMUNDA.pdf`, 58 pages, Sambalpur Division. Every cover leaves "Date of Issue" and "Date brought in force" blank, and no correction slip is listed; the dates in the file names and the PDF metadata (2024; 2025 for Jharmunda) are not the documents' own. Copies in `sources/swr/` (git-ignored), with each file's sha256 in `sources/swr/NOTES.md`. | read 2026-12-12 with `pdftotext -layout`: each cover, the station description and general location (§2, §2.1), signalling and interlocking (§4) and Appendix B; Kirandul's p5 also as a rendered page. Every quote in ST-208 to ST-212 was rechecked against the text layer the same day. PDF page numbers, not printed folios |

#### Q1. Commercial categorisation of stations (NSG, SG, HG; A1 to F before 2017)

| ID | Claim | Source | Conf |
|---|---|---|---|
| ST-101 | The earlier criteria "was based on the annual passenger earnings only"; stations "were categorised into 7 categories which A-1, A, B, C, D, E and F". | ST-PIB-2017, para 3 | primary |
| ST-102 | The revised criteria "include footfalls at the station"; stations are grouped "non-suburban (NS), suburban (S) and Halt (H)", graded "NSG1-6, SG1-3 and HG1-3". | ST-PIB-2017, para 3 | primary |
| ST-103 | "As per the new criteria the number of footfalls has also been given equal weightage"; Kalyan, Panvel, Tambaram and Thane "have qualified into the higher category". | ST-PIB-2017, para 4 | primary |
| ST-104 | NSG-1: earnings "More than 500 Crore"; outward passengers "More than 20 Million". | ST-PIB-2017, table; ST-PIB-2018, table | primary |
| ST-105 | NSG-2: earnings "More than 100 crore, less than or equal to 500 Crore"; outward passengers "More than 10 Million, less than or equal to 20 Million". (The 2017 release prints "100 to 500 Crore" and "10 to 20 Million".) | ST-PIB-2018, table; ST-PIB-2017, table | primary |
| ST-106 | NSG-3: earnings "More than 20 Crore, less than or equal to 100 Crore"; outward passengers "More than 05 Million, less than or equal to 10 Million". | ST-PIB-2018, table | primary |
| ST-107 | NSG-4: earnings "More than 10 Crore, less than or equal to 20 Crore"; outward passengers "More than 02 Million, less than or equal to 05 Million". | ST-PIB-2018, table | primary |
| ST-108 | NSG-5: earnings "More than 01 Crore, less than or equal to 10 Crore"; outward passengers "More than 01 Million, less than or equal to 02 Million". | ST-PIB-2018, table | primary |
| ST-109 | NSG-6: earnings "less than or equal to 01 Crore"; outward passengers "less than or equal to 01 Million". | ST-PIB-2018, table | primary |
| ST-110 | SG-1: earnings "More than 25 Crore"; outward passengers "More than 30 Million". | ST-PIB-2018, table; ST-PIB-2017, table | primary |
| ST-111 | SG-2: earnings "More than 10 Crore, less than or equal to 25 Crore"; outward passengers "More than 10 Million, less than or equal to 30 Million". | ST-PIB-2018, table | primary |
| ST-112 | SG-3: earnings "less than or equal to 10 Crore"; outward passengers "less than or equal to 10 Million". | ST-PIB-2018, table | primary |
| ST-113 | HG-1: earnings "More than 50 lakh"; outward passengers "More than 03 lakh". | ST-PIB-2018, table; ST-PIB-2017, table | primary |
| ST-114 | HG-2: earnings "More than 05 lakh, less than or equal to 50 lakh"; outward passengers "More than 01 lakh, less than or equal to 03 lakh". | ST-PIB-2018, table | primary |
| ST-115 | HG-3: earnings "less than or equal to 05 lakh"; outward passengers "less than or equal to 01 lakh". | ST-PIB-2018, table | primary |
| ST-116 | The PIB 2018 table headings read "Criteria of Proposed Earnings" and "Criteria of Proposed outward Passengers handled@"; the word "Proposed" is in the issued text and the "@" has no footnote in the print read. | ST-PIB-2018, table headings | primary |
| ST-117 | "Criteria for categorisation of stations have been revised w.e.f. November, 2017." | ST-PIB-2018, para 1 | primary |
| ST-118 | The 28 Dec 2017 release announces the change; it says "This categorization of stations has been done for the period 2017-18 to 2022-23." | ST-PIB-2017, last paragraphs | primary |
| ST-119 | Group totals in the 2017 release: Non-Suburban 5976, Suburban 484, Halts 2153, "Total Number of stations (I+II+III) 8613". The release gives no count for any single grade (NSG-1 to HG-3). | ST-PIB-2017, table totals | primary |
| ST-120 | 5976 + 484 + 2153 = 8613. | ST-PIB-2017, computed | derived |
| ST-121 | Non-suburban stations as on 31.3.2023, by grade: NSG-1 22; NSG-2 79; NSG-3 240; NSG-4 337; NSG-5 1025; NSG-6 4205; total 5908. | ST-CAG-2026, Table 1.1 ("Source: Data of Commercial Department of Zonal Railways") | primary |
| ST-122 | 22 + 79 + 240 + 337 + 1025 + 4205 = 5908, matching the CAG total. The 2017 release gave 5976 non-suburban stations, 68 more than 5908; the dates differ (2017 against 31.3.2023) and no document read gives the reason. | ST-CAG-2026 Table 1.1 and ST-PIB-2017, computed | derived |
| ST-123 | Grade counts for SG-1 to SG-3 and HG-1 to HG-3: UNSOURCED. Looked in: PIB 2017 and 2018 releases (totals only), the CAG report (non-suburban only), the Wikipedia article (no counts); the zonal PDFs and Lok Sabha AU4325 did not open. | ST-PIB-2017, ST-PIB-2018, ST-CAG-2026, ST-WIKI-CAT | UNSOURCED |
| ST-124 | "General Managers shall have powers to categorize a station as NSG-4 category if it is a place of Tourist importance and/or is an important junction station." | ST-PIB-2017, last para of the criteria section | primary |
| ST-125 | Amenities "at all the stations irrespective of their category": foot over bridge, high level platform, trolley path for movement of wheel chair. | ST-PIB-2017, amenities paragraph | primary |
| ST-126 | Seats required per platform: 150 (NSG-1 and 2), 125 (NSG-3), 100 (NSG-4), 50 (NSG-5), 10 (NSG-6). | ST-CAG-2026, Ch. II norms ("As per norms, 150 seats ...") | primary |
| ST-127 | Railway Board instructions of April 2018 set Minimum Essential, Recommended and Desirable Amenities for NSG-1 to NSG-6; Minimum Essential Amenities were to be ensured at all stations by 31 August 2018. | ST-CAG-2026, 2.1 | primary |
| ST-128 | Pre-2017 categories as classified by RB on 11/9/2012: A1, non-suburban, earnings "more than Rs 60 crore"; A, "Rs 8 crore and upto Rs 60 crore"; B, "between Rs 4 crore to Rs 8 crore"; D, "between Rs 60 lakhs and Rs 4 crore"; E, "less than Rs 60 lakhs". | ST-CAG-2026, footnote 107 | primary |
| ST-129 | The CAG timeline lists: 1952 basic and additional amenities; 1995 stations categorised "A to F" on earnings; 2003 amenity levels (minimum, recommended, desirable) and quinquennial review of categorisation; 2007 "Introduction of 'A1' category"; 2012 scope of Minimum Essential Amenities expanded; 2018 stations "recategorised as NSG 1 to 6 based on earnings and footfall". The column assignment of the 2003 items is from the chart layout in the text extraction and could be misread. | ST-CAG-2026, 2.1 chart | primary |
| ST-130 | C: "All suburban stations"; F: "Halts"; B also covers "Stations of tourist importance or an important junction station (to be decided by General Manager)". No issued document read gives C and F criteria. | ST-WIKI-CAT, "Previous (1995-2017)" table | secondary |
| ST-131 | Wikipedia history: the 1995 scheme had A to E; in 1999 "a sixth category namely F was introduced to cover all halt stations" and all suburban stations went under C; criteria revised again in 2003; in 2007 A1 was introduced "for annual earnings of more than Rs 50 crore". | ST-WIKI-CAT, History | secondary |
| ST-132 | Pre-2017 scale given by IRFCA: category A "over Rs 60 million", B "between Rs 30 million and 60 million", C "any suburban station not falling into the B category", D "between Rs 10 million and 30 million", E lower, F halts. No A1. | ST-IRFCA-STN, "Commercial classification" | secondary |
| ST-133 | Railway Board letter number and date of the 2017 categorisation: UNSOURCED. Looked in: both PIB releases (no letter number), the CAG report (cites RB letters of 14 March 2016, 9 April 2018, 12 February 2020 and 25 November 2022 for passenger-amenity guidelines, not the categorisation letter), Wikipedia, BS and Oneindia. A search-result snippet of a compliance note mentions an RB letter dated 10.09.2024, file "2022/TG-IV/10/PA/Station Catg.", revising the NSG 1-4 and SG 1-2 lists; I did not open that document. | ST-PIB-2017, ST-PIB-2018, ST-CAG-2026, ST-WIKI-CAT | UNSOURCED |
| ST-134 | The press of 28 Dec 2017 repeats the PIB figures: NSG-1 "Rs 500 crore and handling more than 20 million passengers"; NSG-2 "Rs 100 crore to Rs 500 crore" and "10 to 20 million"; 5,976 / 484 / 2,153 / 8,613. | ST-BS-2017; ST-OI-2017 | secondary |
| ST-135 | The CAG report states NSG-1 to NSG-6 in a footnote with "and/or": e.g. NSG-1 "Earnings > Rs 500 crore and/or footfall > 20 million"; "based on passenger earnings and/or outward passengers handled at the station". | ST-CAG-2026, Ch. I footnote 2 | primary |
| ST-136 | The same CAG report prints the bands with "and" in another footnote: NSG-1 "Earnings > Rs 500 crore and outward passengers >20 million". | ST-CAG-2026, Ch. I footnote 12 | primary |

#### Q2. Station name suffixes and kinds of stopping place

| ID | Claim | Source | Conf |
|---|---|---|---|
| ST-137 | General Rules 1.02: "STATION means any place on a line of Railway at which traffic is dealt with, or at which an authority to proceed is given under the system of working." | ST-IRISET-S1, 2.50 (quoting GR 1.02) | primary |
| ST-138 | GR classification: stations are "block stations and non-block stations"; block stations are "those at which the Driver must obtain an authority to proceed under the system of working to enter the block section", and under Absolute Block consist of "three classes viz. 'A', 'B', 'C'". | ST-IRISET-S1, 2.60 | primary |
| ST-139 | A "terminal station" means "station or yard or part of the yard, specially declared so by the authorised officer, where normally no train runs through and trains originate or terminate or continue its onward journey after change of crew or locomotive or issue of caution order". Scope: the DFC railway's General Rules, not the IR General Rules 1976. | GR-DFC, 1.02 (94) | primary |
| ST-140 | Junction: "A meeting point of two or more routes"; also used for a station where the gauge changes (Kalka). | ST-IRFCA-JAR, "Junction" | secondary |
| ST-141 | Junction: "the meeting point of three or more lines emerging from different directions". | ST-RCET, "Junction stations" | secondary |
| ST-142 | Terminal station: "The station at which a railway line or one of its branches terminates ... The reception line terminates in a dead end". | ST-RCET, "Terminal station" | secondary |
| ST-143 | Long-distance trains often end at an outlying station rather than the "main" station of a city (examples given: Hazrat Nizamuddin, Lokmanya Tilak Terminus, Bandra Terminus, Manduadih). | ST-IRFCA-STN, "Miscellaneous" | secondary |
| ST-144 | Flag station (IRFCA): a Class D station, one "which does not form the boundary of a block section but which does form a stopping place for trains"; "Also known as a non-block station or flag station". | ST-IRFCA-STN, "Station Classes" | secondary |
| ST-145 | Flag station (RCET): "provided with a station building and staff"; "has arrangements for dealing with traffic but none for controlling the movement of the trains". | ST-RCET, "Flag station" and "Wayside or crossing station" | secondary |
| ST-146 | Crossing (wayside) station: "has arrangements for controlling the movement of trains on block sections"; conceived for single-line sections "to facilitate the crossing of trains going in opposite directions". | ST-RCET, "Wayside or crossing station" | secondary |
| ST-147 | Halt (RCET): "the simplest station where trains can stop"; "usually has only a rail level platform with a name board at either end"; "no yard or station building or staff"; booking "by travelling ticket examiners or booking clerks". | ST-RCET, "Halt" | secondary |
| ST-148 | In the commercial scheme the halt group is HG-1 to HG-3 (see ST-113 to ST-115); 2153 halts in 2017-18 (ST-119). | ST-PIB-2017 | primary |
| ST-149 | Departmental halt against contractor-operated halt: UNSOURCED as an issued definition. Looked in: ST-RCET, ST-IRFCA-STN, ST-IRISET-S1, ST-ICM (no match). Not opened: the Railway Board halt master circular (ST-HALT-MC), Commercial Manual Ch. 1 (ST-COMM1), Lok Sabha Starred Q442 and Commercial Circular CC 26/2005 (search excerpts say railways appoint contractual agents on commission at low-traffic halts; excerpt only, so unconfirmed). | ST-HALT-MC, ST-COMM1 | UNSOURCED |
| ST-150 | "Road" suffix: "the nearest railhead for that particular town. The road to that town originates at this station, you still need to travel a while by road to get to that town" (examples: Kodaikanal Road, Khurda Road, Nasik Road). | ST-IRFCA-STN, "Why are so many railway stations named (something) Road" | secondary |
| ST-151 | Station-code letters: "A 'C' sometimes stands for Cantonment; a 'J' for Junction"; examples AGC = Agra Cantonment, DEC = Delhi Cantt. The page does not define "Cantt" as a name suffix. | ST-IRFCA-STN, station codes | secondary |
| ST-152 | "Central", "City" and "Cantt" as name suffixes: UNSOURCED in any issued document. Looked in: ST-IRFCA-STN, ST-IRISET-S1, GR-DFC, ST-CAG-2026 (names only). Travel-blog excerpts from search results (travelkhana, erail, zeenews) say Cantt means a station near a military establishment and Central a main city hub; excerpts only, not opened. | none | UNSOURCED |

#### Q3. Standards of interlocking, non-interlocked stations, PI, RRI, EI

| ID | Claim | Source | Conf |
|---|---|---|---|
| ST-153 | "Four standards of interlocking are actually prescribed" and "were amended / revised". | ST-IRISET-S1, 15.1 (p. 82) | primary |
| ST-154 | Previous standards, speeds up to km/h: un-interlocked 15; Standard I 50; Standard II 75; Standard III "Unrestricted speed"; Standard IV "-". | ST-IRISET-S1, 15.1 table (p. 82) | primary |
| ST-155 | Revised standards, speeds up to km/h: Standard I 50; Standard II 110; Standard III 140; Standard IV 160. | ST-IRISET-S1, 15.1 table (p. 82) and 15.4 table (p. 87) | primary |
| ST-156 | The revised standards come from SEM Part I (1988 edition) Addendum and Corrigendum Slip No. 6, RB letter No. 2003/SIG/SEM/3 dated 19.05.2004, Chapter VII Para 7.131 Section M, and "hold good for all new & existing installations". | ST-IRISET-S1, 15.4 (p. 87) | primary |
| ST-157 | Revised table, isolation: Standards I-IV all "Y"; Standard I carries a note: "Speed not exceeding 50 kmph, if permitted all shunting to be stopped, no vehicle unattached to an engine or not properly secured may be kept standing on a connected line which is not isolated." | ST-IRISET-S1, 15.4 table (p. 87) | primary |
| ST-158 | Revised table, point operation: Std I "Mech"; Std II and III "Mech/Elec"; Std IV "Elec". Lock detection: Std I "N"; Std II, III, IV "Y". | ST-IRISET-S1, 15.4 table (p. 87) | primary |
| ST-159 | Revised table, interlocking: Std I "Key/Mech"; Std II and III "Mech/Elec/Electronic"; Std IV "Elec/Electronic". Track circuiting: Std I "N"; Std II "Run thro lines / All RLs"; Std III and IV "All Running Lines". | ST-IRISET-S1, 15.4 table (p. 87) | primary |
| ST-160 | Revised table, block working: Std I "Token"; Std II "Token / SGE"; Std III and IV "SGE / TC" (marked #). Double distant: Std I "N", Std II "Y**" (only where goods trains have a braking distance over 1 km), Std III and IV "Y". Preventing SPAD: Std IV "Y (Desirable)", others "N". | ST-IRISET-S1, 15.4 table (p. 87) | primary |
| ST-161 | "For standard IV ... relay OR electronics interlocking is compulsory. Standard III and standard IV are applicable on double line only. Starter signals are compulsory in Standard III." | ST-IRISET-S1, 15.5 (p. 88) | primary |
| ST-162 | "The main difference between standards II and I is that isolation and lock detection is not required in Standard I." (The revised table above shows isolation "Y*" for Standard I; see Conflicts.) | ST-IRISET-S1, 15.5 (p. 88) | primary |
| ST-163 | Large stations "where main line isolation is not provided because all trains stop, but which may comply with Std.III requirements in all other respects should be classified Standard I". | ST-IRISET-S1, 15.5 (p. 88) | primary |
| ST-164 | Un-interlocked: 15 km/h in the previous scheme (ST-154). Minimum equipment for an un-interlocked station: points "may be worked locally", locked by "Bolt & Cotter ... padlocked or clamp"; switch detection and lock detection "Not required"; isolation of main line "Not required". | ST-IRISET-S1, 15.2 table (p. 83) | primary |
| ST-165 | Scanned SEM Part I Ch. VII, para 7.131 (Section M, "Standards of Signalling and Interlocking") in the copy at rb.indianrailways.gov.in: "Broad Gauge lines on Indian Railways and Metre Gauge lines have been classified into five categories in terms of Paragraphs 210 and 211 of the Engineering Code." Categories A to E, with the BG speed bands read by eye as: A above 130 up to 160 km/h; B above 100 up to 130; C suburban section; D above 50 up to 100; E 50 and below. This is the text before Slip No. 6 replaced it. | ST-SEM1-7, printed p. 49 (PDF p. 23), read by eye | primary |
| ST-166 | SEM Part I Ch. VII 7.82, essentials of interlocking: "(i) It shall not be possible to take 'OFF' a running signal, unless all points including isolation are correctly set, all facing points are locked and all interlocked level crossing gates are closed and locked against public road for the line on which the train will travel including the overlap." | ST-SEM1-7, 7.82 (printed p. 42, PDF p. 16), read by eye | primary |
| ST-167 | SEM Part I Ch. VII 7.82 (ii): "After the signal has been taken 'OFF' it shall not be possible to move any points or lock on the route, including overlap and isolation, nor to release any interlocked gates until the signal is replaced to the 'ON' position." (iii): not possible to take "OFF" at the same time any two fixed signals which can lead to conflicting movements. | ST-SEM1-7, 7.82 (printed p. 42), read by eye | primary |
| ST-168 | "The relay interlocking installations can be of: i) Route setting type by entry/exit. ii) Non-route setting type i.e. Route is set with individual operation of points." | ST-SEM2-21, 21.1.1 | primary |
| ST-169 | In a route-setting system "each route shall be controlled either by means of two push buttons - one at the entrance and the other at the exit of the route or by means of one switch at the entrance and one push button at the exit". | ST-SEM2-21, 21.2.6 | primary |
| ST-170 | "All new installations shall preferably be of route setting type interlocking." | ST-SEM2-21, 21.4.1(h) | primary |
| ST-171 | "With Route Relay Interlocking, a complete route can be set by one operation and suitably safeguarded against conflicting moves." | ST-IRISET-S1, 1.3 Interlocking | primary |
| ST-172 | The names panel interlocking (PI) and route relay interlocking (RRI) map to non-route-setting and route-setting relay interlocking respectively. SEM Part II 21.1.1 gives the two types without the PI/RRI labels, and CAMTECH names "PI & RRI" without defining them. The mapping rests on a search excerpt of unofficial notes only. | none opened | UNCONFIRMED |
| ST-173 | PI = "Panel Interlocking" and RRI = "Route Relay Interlocking" appear in the CAMTECH glossary; CAMTECH calls EI "the alternative to the conventional Relay Interlocking system (PI & RRI)". | ST-CAMTECH, glossary and 1.1 | primary |
| ST-174 | EI is "a microprocessor based interlocking equipment to read the inputs from the signalling gears in the yard and process commands from the operational console in a fail-safe manner as per selection table and generate required output for controlling field gears". | ST-CAMTECH, 1.1 | primary |
| ST-175 | "Unlike PI/RRI the interlocking among various signalling gears like signals, points, track circuits etc. is achieved through application software"; relays remain on Indian Railways for the field interface (TPRs, ECRs, NWKR/RWKR as inputs; HRs, DRs, WNR/WRR, CHLR as outputs). | ST-CAMTECH, 1.1 | primary |
| ST-176 | EI software has two parts: the Executive software ("Principles of Interlocking", universal for all stations) and the Application software ("Table of Control" of the yard, station specific). | ST-CAMTECH, 1.1 | primary |
| ST-177 | EI parts: VDU/Operator PC, Central Interlocking Unit, Object Controller, Maintenance Terminal and Data logger; the command goes from the VDU to the CIU, which does the interlocking and fail-safety, then to the object controller. | ST-SPN203, 1.3 | primary |
| ST-178 | RDSO/SPN/203/2011 EI is "normally provided at big stations having more than 200 routes"; it "may also be provided at stations with lesser routes but having more number of signaling input/output functions". | ST-SPN203, 1.1 | primary |
| ST-179 | RDSO standard circuits are "proposed to be used for way side station with maximum of 100 routes. This will cover more than 95% of stations on Indian railways." | ST-SS155, General notes, item 3 (p. 9 of 174) | primary |
| ST-180 | Construction Manual 1605: provision of EI in all works follows RB letter "No. 2003//Sig/G/5 dated 28.04.2016" (number as printed); centralised or distributed EI by RB letter No. 2021/Sig/25-Conf/5/SSC dated 26.02.21; "All EI shall be provided with a dual VDU"; two RDSO EI specifications, SPN/192/2019 Ver 2.0 and SPN/203/2011 Ver 1.0 ("Only applicable for Big yards"). | ST-ICM, 1605 (1), (3), (5) | primary |
| ST-181 | "Electrical/Electronic Interlocking Systems with centralized operation points and signals in place of old mechanical signalling have been provided at 6671 stations as on 30.06.2026, out of which Electronic Interlocking have been provided at 3954 stations." | ST-PIB-EI26, signalling paragraph | primary |
| ST-182 | Electrical/Electronic interlocking "provided at 6,656 stations up to 31.10.2025". | ST-PIB-EI25, reply text | primary |
| ST-183 | Same wording: "6,498 stations upto 31.10.2023". | ST-PIB-EI23, reply text | primary |
| ST-184 | PIB table "Technological Improvements", "Electronic Interlocking (Stations)": 837 stations in 2004-05 to 2013-14 and 3,691 stations in 2014-15 to 2024-25, "More than 4 times". | ST-PIB-EI25, table | primary |
| ST-185 | 837 + 3,691 = 4,528, which is more than the 3,954 EI stations at 30.06.2026 (ST-181). See Conflicts. | ST-PIB-EI25 and ST-PIB-EI26, computed | derived |
| ST-186 | Counts for 6,623 (28.02.2025), 6,589 (30.06.2024), 6,608 (31.10.2024), 6,660 and 6,665 (31 December, year not stated): seen in search excerpts or press only, no opened document. | search excerpts | UNCONFIRMED |

#### Q4. Re-read of the six claims

| ID | Claim | Source | Conf |
|---|---|---|---|
| ST-187 | SEM Part I Ch. VII 7.172.2 (i) FOUND. Quote: "(i) The position of points and aspects of Signals, condition of routes, as required ; Whenever the actual position of Points or the aspect displayed by the controlled signal or the condition of route is out of correspondence with the position of relevant relays in the Control Office, the corresponding point, signal or route indication on the indication panel shall, preferably, be flashing." The claim's words match; the source adds "as required". | ST-SEM1-7, 7.172.2 (i), printed p. 58 (PDF p. 32), read by eye | primary |
| ST-188 | SEM Part I Ch. VII 7.172.2 (iv) FOUND. Quote: "(iv) White indication to indicate that the route has been set and locked. The route indication shall be normally not lit and shall be lit when the route has been set and locked. When the route is occupied by a train, the relevant route indication on the track circuit concerned shall cease to be lit." | ST-SEM1-7, 7.172.2 (iv), printed p. 58 (PDF p. 32), read by eye | primary |
| ST-189 | Scope warning for ST-187 and ST-188: 7.172 is headed "Centralised Traffic Control machine", and 7.172.2 says "The machine shall be provided with track diagram on the indication panel". It governs the CTC control-office panel, not a station-master panel. The adjacent 7.172.2 (iii) says red track lights "shall normally not be lit and shall be lit when the track is occupied". | ST-SEM1-7, 7.172, 7.172.2 (iii), printed p. 58 | primary |
| ST-190 | IR 2023 Chapter 17 §17.2.6(a)(i): "document did not open". The URL returned an HTML page titled "Site Under Construction" ("We're Working on Something Exciting!"), 1,040 bytes, with and without `--stealth`. The quotes "no light when the line is unoccupied", "shows Yellow/White, if unoccupied" and "RED ... irrespective of the route being set or not" are not found in any document I opened. | ST-CH17 | UNSOURCED |
| ST-191 | RDSO SS/155/2019: calling-on is set with a signal button and a route button. FOUND. 6.2: "Calling on Route initiation command given. Signal button (C17GNR) and route button (01AUNR)." The VDU table lists "Calling On signal operation C15GN_P + 03UN_P". | ST-SS155, 6.2 and Ch. 2 button table | primary |
| ST-192 | SS/155 calling-on OFF yellow FOUND with a caveat. 12-4: "Calling On signal is controlled to OFF (YELLOW) aspect if the following conditions are satisfied". This is the signal's controlled aspect and its conditions (approach track occupied, 60 s delay, route locked), not a statement of what the VDU draws. | ST-SS155, 12-4 | primary |
| ST-193 | SS/155 VDU operations through drop-down menus FOUND. Ch. 2, VDU Operation (e): "Operation of Signalling system shall be through drop down menus." General notes item 5: "All operation through VDU shall be by drop down menu." | ST-SS155, General notes 5 and Ch. 2 (e) | primary |
| ST-194 | SS/155 system and communication status shown FOUND. Ch. 2 (d): VDU shows "System Information - OEM Name/logo, Active system (A/B), Communication between VDU & EI, Communication of EI with remote interlocking and OC"; also general data, signalling information (SM key, signal, track, point, slots, gate) and alarms. (b): with no EI communication "the static layout in cyan/grey ... colour shall be displayed without any active bits". | ST-SS155, Ch. 2 (b), (d) | primary |
| ST-195 | SS/155 general note 1: "All EI shall be provided with Dual VDU and therefore no provision in standardised logic has been kept for CCIP working." | ST-SS155, General notes 1 | primary |
| ST-196 | RDSO/SPN/203/2011 §8.5.3 FOUND: "It shall be possible to display the complete yard layout including the section on the monitor. It shall also have facility for displaying a portion of the yard or section in an enlarged mode, if required." | ST-SPN203, 8.5.3 | primary |
| ST-197 | SPN/203 §8.5.1 (i) FOUND: "If it is not possible to accommodate station interlocking in one screen then it shall be possible for VDU computer to get connected with multiple screens. In case of multiple screens, it shall be possible to select a route if entrance point is in one screen whereas, exit point is in another screen." Also 1.4: "VDU PC shall have provision for connecting multiple screens/VDUs". | ST-SPN203, 8.5.1 (i), 1.4 | primary |
| ST-198 | SPN/203 §8.5.4: "The current position/ status of various field equipment and track circuits shall be displayed on the VDU screen/monitor using different colors/symbols." §8.5.1 (iv): "Operation of signal gear shall not be possible simultaneously through both VDUs." | ST-SPN203, 8.5.4, 8.5.1 (iv) | primary |
| ST-199 | Construction Manual 406(7) FOUND. "A panel diagram is required for developing and manufacturing an operating panel or VDU kept in the station master room"; it "shall indicate" (list "least, but not limited, to be shown"): track layout "as per the approved signaling interlocking plan with a symbol for the direction of traffic for each line"; "Nomenclature of each line/siding"; track section numbers with "route set-clear/set-occupied or occupied lit indications in different colour"; "Main/calling-on/shunt signal numbers with timer, locked indication, & each aspect's indications"; point numbers with "'Normal' & 'Reverse' indication slits, locking indications"; signal route-initiation and overlap timers; block instrument status; crank handle key-in/out; "status of active/standby VDU"; "Link status, health status, OC/CIU status, CRC/Checksum"; date/time. Cites IRSEM para 8.1.8 (v). | ST-ICM, 406(7) | primary |
| ST-200 | CAMTECH FOUND. Operator console: "VDU, Visual Display Unit is used as operator console"; "In general VDU is arranged with a dual redundancy". CCIP: "A control terminal with VDU in lieu of or in addition to conventional CCIP is provided as per requirement." | ST-CAMTECH, operator console I and II (pp. 5-6) | primary |
| ST-201 | Relay-interlocking panel conventions (not asked, useful beside ST-188): route "lit with a row of white lights when the route is correctly set and locked"; occupied portion "shall change to red", then back to white until the route is released; track circuit occupied = "a row of red lights (not less than two)"; stop signal ON = red light, "Calling on" OFF = "a white light below the running signal indication". | ST-SEM2-21, 21.3.2 (b), (c), 21.3.4 (a), 21.3.3 (a), (f) | primary |

#### Q5. Track circuits and axle counters

| ID | Claim | Source | Conf |
|---|---|---|---|
| ST-202 | "TRACK CIRCUIT means an electrical circuit provided to detect the presence of a vehicle on a portion of track, the rails of the track forming part of the circuit." | ST-IRISET-S1, 2.56 (quoting GR 1.02) | primary |
| ST-203 | "AXLE COUNTER means an electrical device which, when provided at two given points on the track, proves by counting axles in and out, whether the section of the track between the said two points is clear or occupied." | ST-IRISET-S1, 2.7 (quoting GR 1.02) | primary |
| ST-204 | "Track circuits can detect the presence of a train on a portion of track or axle counters and this information is used for controlling the signal, which in turn controls the train movements." | ST-IRISET-S1, 1.4 | primary |
| ST-205 | Automatic block: the line "shall be provided with Continuous Track Circuits or Axle Counters", which control the signal aspects. | ST-IRISET-S1, 13.5.1 (a), Automatic Block System on Double Line | primary |
| ST-206 | Differences between the two (blind spot near insulated joints, bonding, loss of count after power failure): UNSOURCED in an issued document. Looked in: ST-CH17 (did not open), ST-IRISET-S1, ST-ICM, ST-SEM2-21, ST-CAMTECH. A Wikipedia "Axle counter" excerpt from search results was not opened. | ST-CH17 | UNSOURCED |

#### Conflicts

| Topic | Source A | Source B | Note |
|---|---|---|---|
| Both bands or either band | ST-CAG-2026 fn 2 and ST-IRFCA-STN: "and/or" | ST-CAG-2026 fn 12: "and"; PIB tables list two columns with no connector | The same CAG report uses both. No rule text read says which applies. The PIB tables give two bands per grade and do not say how a station that meets one band and not the other is graded. |
| Start of the scheme | ST-PIB-2018: "w.e.f. November, 2017" | ST-PIB-2017 announced 28 Dec 2017; ST-WIKI-CAT: December 2017; ST-CAG-2026 1.3 and 2.1: reclassified in 2018 | Treat November 2017 (effective), 28 Dec 2017 (announced) and April 2018 (amenity instructions) as three dates. |
| A1 threshold | ST-CAG-2026 fn 107 and ST-WIKI-CAT table: more than Rs 60 crore | ST-WIKI-CAT history: A1 introduced in 2007 at "more than Rs 50 crore" | The Wikipedia article disagrees with itself; the CAG footnote (RB 11/9/2012) is primary and gives 60. The 2007 figure may be the original threshold, later raised; no issued document read says so. |
| Pre-2017 earnings scale | ST-IRFCA-STN: A over Rs 60 million (6 crore), B 30-60 million, D 10-30 million | ST-CAG-2026 fn 107: A 8-60 crore, B 4-8 crore, D 60 lakh-4 crore | The IRFCA bands are about ten times lower and have no A1. Use the CAG figures for the 2012 scheme; IRFCA appears to describe an older one, but no dated source says so. |
| Count of non-suburban stations | ST-PIB-2017: 5976 | ST-CAG-2026: 5908 as on 31.3.2023 | Different dates, not a contradiction; the cause of the 68 fewer is not stated anywhere read. |
| Speeds of Standards II and III | ST-IRISET-S1 revised table: II 110, III 140, IV 160 km/h | ST-IRISET-S1 "previous" table: II 75, III unrestricted. A search excerpt of a Ministry reply in Parliament also gives 50 / 75 / above 75 and 15 for non-interlocked (not opened) | Same document holds both. The revised values come from Slip No. 6 (2004) and apply to new and existing installations; do not print 75 as current. |
| Isolation in Standard I | ST-IRISET-S1 15.4 table: Standard I isolation "Y*" | ST-IRISET-S1 15.5: "isolation and lock detection is not required in Standard I" | 15.5 text predates the revised table (it explains the previous standards) and the table adds a footnote for Standard I. Print the 2004 table, flagged. |
| Original SEM 7.131 against revised | ST-SEM1-7 7.131: five categories A-E by speed | ST-IRISET-S1 15.4: Standards I-IV in "New Revised Para 7.131" | The scan holds the pre-2004 text; Slip No. 6 replaced it. The category letters A-E in 7.131 are not station classes A-C. |
| Junction | ST-IRFCA-JAR: two or more routes | ST-RCET: three or more lines | Neither is an issued definition. A zeenews excerpt (not opened) says three or more routes with a full-length main-line departure in each of three directions. |
| EI station count | ST-PIB-EI26: EI at 3954 stations on 30.06.2026 | ST-PIB-EI25: 837 + 3,691 = 4,528 EI stations over 2004-05 to 2024-25 | The table total (4,528 by 31.03.2025) exceeds the later cumulative count (3,954). The table may count something other than distinct stations; no document read explains it. Print the 3954 figure with its date and skip the table. |
| Calling-on OFF colour | ST-SS155 12-4: signal controlled to OFF (YELLOW) aspect | ST-SEM2-21 21.3.3 (f): panel shows calling-on OFF as a white light | Not a contradiction: one is the field aspect, the other the relay-panel indication. Neither says what an EI VDU draws. |
| Station class naming | ST-RCET: non-block stations are "D class or flag stations" | ST-IRISET-S1 2.60: GR divides stations into block and non-block; only A, B, C named | The "Class D" label is not in the GR text read; it appears in IRFCA and RCET only. |

## Locomotives — class codes and 15 known classes (`IRFCA-LOCO`, `WP-<class>`)

**Everything in this chapter is `secondary`.** No RDSO specification, builder
datasheet or Railway Board list was read, so each row gets the gold tag on the
page. The per-class rows below are generated from `data/locos.js`, which is what
the decoder shows, so the ledger and the page cannot differ.

### L-A · The class-code scheme (`IRFCA-LOCO`)

| ID | Claim | Source | Conf |
|---|---|---|---|
| L-01 | A class code reads [gauge][power][load][series][subtype][suffix], for example WAG-12B. | IRFCA-LOCO, scheme | secondary |
| L-02 | Gauge letter: W broad, Y metre, Z 2 ft 6 in narrow, N 2 ft narrow. (1676, 1000, 762 and 610 mm are the page's own conversions.) | IRFCA-LOCO, scheme | secondary |
| L-03 | Power (traction) letter: D diesel, C DC electric, A AC electric, CA dual AC/DC, DA dual diesel/AC electric, B battery electric. | IRFCA-LOCO, scheme | secondary |
| L-04 | Load (duty) letter: M mixed traffic, P passenger, G goods, S shunting, L light duty (obsolete), U multiple unit, R railcar. | IRFCA-LOCO, scheme | secondary |
| L-05 | The series is a digit identifying the model. From 2002, for WDP, WDG and WDM diesels, it gives the horsepower range: 3 means over 3000 hp and under 4000 hp. | IRFCA-LOCO, scheme | secondary |
| L-06 | The subtype is a letter or number for minor variations. For the post-2002 diesels the letter gives 100 hp increments (A = 100 hp, B = 200 hp), so WDM-3A is about 3100 hp. | IRFCA-LOCO, scheme | secondary |
| L-07 | The suffix is optional and notes a special feature such as gearing, brakes or higher power; WAG-9HH is the 9000 hp version of the WAG-9. | IRFCA-LOCO, scheme | secondary |
| L-08 | WAG-9H has heavier adhesion than the standard WAG-9. | IRFCA-LOCO, class notes | secondary |
| L-09 | The same page says WDM-3A units were converted by DMW and PLW from WDM-2s, and that WDS-6 locos were assembled at the Central Railway's Parel workshop from DLW, DCW and other parts. (WP-WDM-3A lists BLW and PLW as builders instead; the page shows the Wikipedia builder line.) | IRFCA-LOCO, class notes | secondary |

### L-B · Known classes (`WP-<class>`)

Four lines per class: power, top speed, wheels, builder. Four classes add a fifth, length, read on 2026-11-15 for games/cabin from the same infoboxes (`WP-LENGTHS`). Where the article gives
a continuous and a maximum rating, the row says which is which.

| ID | Claim | Source | Conf |
|---|---|---|---|
| L-WAP4-pwr | WAP-4 power: 5,050 hp (3,766 kW), continuous. | WP-WAP-4 infobox | secondary |
| L-WAP4-spd | WAP-4 top speed: 140 km/h. | WP-WAP-4 infobox | secondary |
| L-WAP4-whl | WAP-4 wheels: Co′Co′ (UIC). | WP-WAP-4 infobox | secondary |
| L-WAP4-bld | WAP-4 builder: Chittaranjan Locomotive Works. | WP-WAP-4 infobox | secondary |
| L-WAP4-len | WAP-4 length: 18.794 m. | WP-LENGTHS, WP-WAP-4 infobox, read 2026-11-15 | secondary |
| L-WAP5-pwr | WAP-5 power: 6,000 hp (4,474 kW). | WP-WAP-5 infobox | secondary |
| L-WAP5-spd | WAP-5 top speed: 160 km/h operational; 184 km/h reached on trials. | WP-WAP-5 infobox | secondary |
| L-WAP5-whl | WAP-5 wheels: Bo′Bo′ (UIC). | WP-WAP-5 infobox | secondary |
| L-WAP5-bld | WAP-5 builder: Chittaranjan Locomotive Works; Adtranz (Switzerland) supplied the first ten. | WP-WAP-5 infobox | secondary |
| L-WAP5-len | WAP-5 length: 18,162 mm over buffers. | WP-LENGTHS, WP-WAP-5 infobox, read 2026-11-15 | secondary |
| L-WAP7-pwr | WAP-7 power: 6,120 hp (4,564 kW) continuous; 6,350 hp (4,740 kW) maximum. | WP-WAP-7 infobox | secondary |
| L-WAP7-spd | WAP-7 top speed: 140 km/h (WAP-7); 160 km/h (WAP-7HS). | WP-WAP-7 infobox | secondary |
| L-WAP7-whl | WAP-7 wheels: Co-Co. | WP-WAP-7 infobox | secondary |
| L-WAP7-bld | WAP-7 builder: Chittaranjan, Banaras and Patiala Locomotive Works. | WP-WAP-7 infobox | secondary |
| L-WAP7-len | WAP-7 length: 20,562 mm over beams. | WP-LENGTHS, WP-WAP-7 infobox, read 2026-11-15 | secondary |
| L-WAG5-pwr | WAG-5 power: 3,850 hp (2,870 kW), continuous. | WP-WAG-5 infobox | secondary |
| L-WAG5-spd | WAG-5 top speed: Not stated: the article lists 105, 100 and 80 km/h without saying which is service. | WP-WAG-5 infobox | secondary |
| L-WAG5-whl | WAG-5 wheels: Co′Co′ (UIC). | WP-WAG-5 infobox | secondary |
| L-WAG5-bld | WAG-5 builder: Chittaranjan Locomotive Works; BHEL. | WP-WAG-5 infobox | secondary |
| L-WAG7-pwr | WAG-7 power: 5,000 hp (3,730 kW) continuous; 5,350 hp (3,990 kW) maximum. | WP-WAG-7 infobox | secondary |
| L-WAG7-spd | WAG-7 top speed: 105 km/h. | WP-WAG-7 infobox | secondary |
| L-WAG7-whl | WAG-7 wheels: Co′Co′ (UIC). | WP-WAG-7 infobox | secondary |
| L-WAG7-bld | WAG-7 builder: Chittaranjan Locomotive Works; BHEL. | WP-WAG-7 infobox | secondary |
| L-WAG9-pwr | WAG-9 power: 6,120 hp (4,564 kW) for the original; the WAG-9HH variant is 9,000 hp. | WP-WAG-9 infobox | secondary |
| L-WAG9-spd | WAG-9 top speed: 100 km/h. | WP-WAG-9 infobox | secondary |
| L-WAG9-whl | WAG-9 wheels: Co′Co′ (UIC). | WP-WAG-9 infobox | secondary |
| L-WAG9-bld | WAG-9 builder: Chittaranjan, Banaras and Patiala Locomotive Works; BHEL. | WP-WAG-9 infobox | secondary |
| L-WAG9-len | WAG-9 length: 20.562 m, the same figure as the WAP-7. | WP-LENGTHS, WP-WAG-9 infobox, read 2026-11-15 | secondary |
| L-WAG12B-pwr | WAG-12B power: 12,000 hp, continuous. The article also prints 9,000 kW, but 12,000 hp is 8,948 kW, so its two figures disagree slightly. | WP-WAG-12 infobox | secondary |
| L-WAG12B-spd | WAG-12B top speed: 120 km/h. | WP-WAG-12 infobox | secondary |
| L-WAG12B-whl | WAG-12B wheels: Bo′Bo′+Bo′Bo′ (UIC), two units in one body. | WP-WAG-12 infobox | secondary |
| L-WAG12B-bld | WAG-12B builder: ELF Madhepura. | WP-WAG-12 infobox | secondary |
| L-WAM4-pwr | WAM-4 power: 3,640 hp (2,710 kW). | WP-WAM-4 infobox | secondary |
| L-WAM4-spd | WAM-4 top speed: 120 km/h. | WP-WAM-4 infobox | secondary |
| L-WAM4-whl | WAM-4 wheels: Co′Co′ (UIC). | WP-WAM-4 infobox | secondary |
| L-WAM4-bld | WAM-4 builder: Chittaranjan Locomotive Works. | WP-WAM-4 infobox | secondary |
| L-WCAM3-pwr | WCAM-3 power: 5,000 hp (3,700 kW) on AC, 4,600 hp (3,400 kW) on DC, continuous; 5,350 hp maximum on AC. | WP-WCAM-3 infobox | secondary |
| L-WCAM3-spd | WCAM-3 top speed: 105 km/h in the infobox; the article's own specifications table says 130 km/h on AC. | WP-WCAM-3 infobox | secondary |
| L-WCAM3-whl | WCAM-3 wheels: Co′Co′ (UIC). | WP-WCAM-3 infobox | secondary |
| L-WCAM3-bld | WCAM-3 builder: BHEL. | WP-WCAM-3 infobox | secondary |
| L-WDM2-pwr | WDM-2 power: 2,600 hp (1,900 kW) maximum; 2,430 hp (1,810 kW) site rated. | WP-WDM-2 infobox | secondary |
| L-WDM2-spd | WDM-2 top speed: 120 km/h. | WP-WDM-2 infobox | secondary |
| L-WDM2-whl | WDM-2 wheels: Co′Co′ (UIC). | WP-WDM-2 infobox | secondary |
| L-WDM2-bld | WDM-2 builder: Alco; Banaras Locomotive Works. | WP-WDM-2 infobox | secondary |
| L-WDM3A-pwr | WDM-3A power: 3,100 hp (2,300 kW) on earlier units; 3,300 hp (2,500 kW) as rebuilt. | WP-WDM-3A infobox | secondary |
| L-WDM3A-spd | WDM-3A top speed: 120 km/h. | WP-WDM-3A infobox | secondary |
| L-WDM3A-whl | WDM-3A wheels: Co′Co′ (UIC). | WP-WDM-3A infobox | secondary |
| L-WDM3A-bld | WDM-3A builder: Banaras and Patiala Locomotive Works. | WP-WDM-3A infobox | secondary |
| L-WDG3A-pwr | WDG-3A power: 3,100 hp (2,300 kW). | WP-WDG-3A infobox | secondary |
| L-WDG3A-spd | WDG-3A top speed: 105 km/h. | WP-WDG-3A infobox | secondary |
| L-WDG3A-whl | WDG-3A wheels: Co-Co. | WP-WDG-3A infobox | secondary |
| L-WDG3A-bld | WDG-3A builder: Banaras Locomotive Works; Diesel Loco Modernisation Works. | WP-WDG-3A infobox | secondary |
| L-WDG4-pwr | WDG-4 power: 4,000 hp (2,980 kW), or 4,500 hp (3,360 kW) in the uprated version. | WP-WDG-4 infobox | secondary |
| L-WDG4-spd | WDG-4 top speed: 105 km/h. | WP-WDG-4 infobox | secondary |
| L-WDG4-whl | WDG-4 wheels: Co′Co′ (UIC). | WP-WDG-4 infobox | secondary |
| L-WDG4-bld | WDG-4 builder: EMD (USA); Banaras Locomotive Works. | WP-WDG-4 infobox | secondary |
| L-WDP4-pwr | WDP-4 power: 4,000 hp (2,980 kW) for the WDP-4; the WDP-4B and WDP-4D are 4,500 hp (3,360 kW). | WP-WDP-4 infobox | secondary |
| L-WDP4-spd | WDP-4 top speed: 160 km/h in service for the WDP-4; 130 km/h WDP-4B; 135 km/h WDP-4D. | WP-WDP-4 infobox | secondary |
| L-WDP4-whl | WDP-4 wheels: Bo1-1Bo, later rebuilt Co′Co′ (UIC). | WP-WDP-4 infobox | secondary |
| L-WDP4-bld | WDP-4 builder: EMD; Banaras Locomotive Works. | WP-WDP-4 infobox | secondary |
| L-WDS6-pwr | WDS-6 power: 1,400 hp (1,000 kW) maximum; 1,300 hp (970 kW) site rated. | WP-WDS-6 infobox | secondary |
| L-WDS6-spd | WDS-6 top speed: 71 km/h. | WP-WDS-6 infobox | secondary |
| L-WDS6-whl | WDS-6 wheels: Co′Co′ (UIC). | WP-WDS-6 infobox | secondary |
| L-WDS6-bld | WDS-6 builder: Banaras Locomotive Works; Central Railway workshop at Parel. | WP-WDS-6 infobox | secondary |


### L-C · Every class in Wikipedia's table (`WP-LOCOS`)

Read 2026-11-23 for `PLAN-coverage.md` slice B2, by a sonnet research agent
that parsed the article's raw wikitext and cross-checked the rendered text.
Revision 1386439589 of 18 Nov 2026. I re-opened ten of the 84 table rows
(WAP-7, WAG-12, WCG-1, WDG-4G, YDM-4, NDM-6, WDS-6, WAG D-9, WCAM-1, WDM-2)
against the rendered article: all ten match. **Every row here is `secondary`:
one Wikipedia article, which says itself that it "needs more citations".**
The L-R rows are generated from `data/locos.js`'s ROSTER, so the ledger and
the every-class table cannot differ; `verify_rails.py` checks it.

**What the article does not give.** No battery, dual-mode, EMU or trainset
table: dual-current and dual-mode classes sit inside the broad-gauge electric
table. Steam classes are bulleted lists, so L-S rows hold only what the list
prints. Company-specific steam classes (58 entries under 13 headings, such as
the Barsi Light Railway A to G and the DHR's A to D) are left out
(`PLAN-coverage.md`, Out of scope). Its own totals, 13,569 electric and 4,169
diesel locomotives in service in February 2026, count locomotives, and its
History paragraph gives 13,035 and 4,165 for October 2025; neither is used.

**Oddities the page prints as they stand.** WAG-6B/C, WAG-9H/HC/I and
WDG-2/3A each name more than one class in one row. WAG-9/EF12K starts with the
WAG-9 code but is a 12,000 bhp twin unit, so the decoder shows both rows for
WAG-9. WAG D-9 is printed with a space and no hyphen and fits no class-code
scheme. WDM-2's six number ranges hold 2,706 numbers against 2,700 built.

#### L-C1 · The classification table

| ID | Claim | Source | Conf |
|---|---|---|---|
| L-W-01 | The article says locomotives are classified by track gauge, motive power, function, power rating and model in a four- or five-letter code. | WP-LOCOS, History | secondary |
| L-W-02 | Letter 1 is track gauge: W = broad gauge 1676 mm. | WP-LOCOS, classification table, position 1 | secondary |
| L-W-03 | Letter 1: Y = metre gauge 1000 mm. | WP-LOCOS, classification table, position 1 | secondary |
| L-W-04 | Letter 1: Z = narrow gauge 762 mm. | WP-LOCOS, classification table, position 1 | secondary |
| L-W-05 | Letter 1: N = 'narrower gauge' 610 mm. | WP-LOCOS, classification table, position 1 | secondary |
| L-W-06 | Letter 2 is motive power: D = diesel. | WP-LOCOS, classification table, position 2 | secondary |
| L-W-07 | Letter 2: C = DC electric. | WP-LOCOS, classification table, position 2 | secondary |
| L-W-08 | Letter 2: A = AC electric. | WP-LOCOS, classification table, position 2 | secondary |
| L-W-09 | Letter 2: DA = diesel + electric dual mode, with the note '(only WDAP5)'. | WP-LOCOS, classification table, position 2 | secondary |
| L-W-10 | Letter 2: CA = DC + AC dual electric. | WP-LOCOS, classification table, position 2 | secondary |
| L-W-11 | Letter 2: B = battery. | WP-LOCOS, classification table, position 2 | secondary |
| L-W-12 | Letter 3 is use/load/traction: G = goods. | WP-LOCOS, classification table, position 3 | secondary |
| L-W-13 | Letter 3: P = passenger. | WP-LOCOS, classification table, position 3 | secondary |
| L-W-14 | Letter 3: M = mixed (goods and passenger). | WP-LOCOS, classification table, position 3 | secondary |
| L-W-15 | Letter 3: S = shunter. | WP-LOCOS, classification table, position 3 | secondary |
| L-W-16 | Letter 3: U = multiple unit. | WP-LOCOS, classification table, position 3 | secondary |
| L-W-17 | Letter 3: R = railcar. | WP-LOCOS, classification table, position 3 | secondary |
| L-W-18 | Position 4 is 'Model/horsepower'. The cell lists three readings: 'Version number', 'Model number', 'Number X 1000 HP'. | WP-LOCOS, classification table, position 4 | secondary |
| L-W-19 | Position 5 is 'Sub-class/sub-type/power rating': for diesel, increments of 100 HP. | WP-LOCOS, classification table, position 5 | secondary |
| L-W-20 | Position 5: A = 100 HP, B = 200 HP, C = 300 HP, 'and so on'. | WP-LOCOS, classification table, position 5 | secondary |
| L-W-21 | Worked example in the image caption: WDM3A = broad gauge (L1), diesel (L2), mixed use (L3), 3100 HP (L4/L5). | WP-LOCOS, History, image caption | secondary |
| L-W-22 | A locomotive may be Longer Hood Front (LHF), driver cabin behind the engine hood, or Short Hood Front (SHF), cabin towards the front. | WP-LOCOS, History | secondary |
| L-W-23 | Suffix 'H' in WAG5HA stands for 'hybrid': the first battery/AC dual shunter, introduced 2020 by Southern Railway zone. | WP-LOCOS, Others | secondary |
| L-W-24 | Suffix 'C' in WCDS-6 stands for 'converted': a YDM-4 converted in 2009 to a broad-gauge shunter by Golden Rock Railway Workshop, delivered to RITES. | WP-LOCOS, Diesel, Metre-gauge (prose after the broad-gauge table) | secondary |
| L-W-25 | Superheated steam variants add a suffix S (built with superheater, e.g. SPS, SGS) or C (converted from saturated to superheated, e.g. SPC, SGC). | WP-LOCOS, Steam, Broad-gauge | secondary |
| L-W-26 | Post-war steam classes changed the broad-gauge prefix from X to W. | WP-LOCOS, Steam, Broad-gauge | secondary |
| L-W-27 | The six class tables hold 84 rows: 34 with status "In service", 49 "Retired" and 1 "In trials" (WDAP-5). The steam lists name 52 standard classes. Counted by script from the wikitext. | WP-LOCOS, class tables and Steam | secondary |

#### L-C2 · Multiple units, railcars and other traction

| ID | Claim | Source | Conf |
|---|---|---|---|
| L-W-M01 | DC multiple units 'are classified from WCU-1 through WCU-15'. The article gives no per-code table or detail. | WP-LOCOS, Electric, Electric multiple units | secondary |
| L-W-M02 | AC electric multiple units 'are designated WAU-1 to WAU-4'. No per-code detail. | WP-LOCOS, Electric, Electric multiple units | secondary |
| L-W-M03 | The first EMUs were 1.5 kV DC units imported in 1925 for Bombay from Cammell Laird and Uerdingen Waggonfabrik (printed 'Uerdingenwagonfabrik'). | WP-LOCOS, Electric, Electric multiple units | secondary |
| L-W-M04 | In the 1960s ICF Chennai developed EMUs. BHEL developed AC-DC dual-use EMUs that run on 25 kV AC and 1.5 kV DC lines. No class codes are given for these. | WP-LOCOS, Electric, Electric multiple units | secondary |
| L-W-M05 | MEMUs were developed in the late 1990s and run on 25 kV AC. The article gives no MEMU class code. | WP-LOCOS, Electric, Electric multiple units | secondary |
| L-W-M06 | In 2019 ICF rolled out three-phase AC units to replace conventional DC units. No class code is given. | WP-LOCOS, Electric, Electric multiple units | secondary |
| L-W-M07 | DMUs were introduced in 1993-94. Depending on transmission they are called DEMU (diesel-electric) or DHMU (diesel-hydraulic). The article gives no DEMU or DHMU class codes. | WP-LOCOS, Diesel, Diesel railcars and multiple units | secondary |
| L-W-M08 | DEMUs 'have been replaced by MEMUs in stages' with electrification (printed 'DEMUS'). | WP-LOCOS, Diesel, Diesel railcars and multiple units | secondary |
| L-W-M09 | Railcar class WRD-1: in 1958 Commonwealth Engineering (Australia) supplied an 'unknown number' of 400 hp, 83-seat broad-gauge diesel-mechanical railcars, two 200 hp Leyland engines, axle arrangement 1A-1A1, top speed 110 km/h. Named in prose only; no table row. | WP-LOCOS, Diesel, Diesel railcars and multiple units | secondary |
| L-W-M10 | CNG: the first CNG-powered trains rolled out by ICF in 2015 (History) and 'multiple units' in 2015 (Others). No class code. | WP-LOCOS, History; Others | secondary |
| L-W-M11 | Trainsets: the article has NO trainset section. 'Vande Bharat' appears once, as a link target in History: in 2018 a semi-high speed self-propelled train-set, over 160 km/h, was rolled out from ICF. 'Namo Bharat' does not appear in the article. | WP-LOCOS, History | secondary |
| L-W-M12 | Hydrogen: the first indigenously designed and built hydrogen-powered train was introduced in August 2025. No class code. | WP-LOCOS, Others | secondary |

#### L-C3 · The class tables, one row per class

| ID | Claim | Source | Conf |
|---|---|---|---|
| L-R-01 | WCP-1: electric, broad gauge, DC traction, passenger duty; built by SLM; wheels 2-Bo-A1; 22 built, 1928–30; 2,160 bhp; status "Retired". | WP-LOCOS, Electric, Broad-gauge table | secondary |
| L-R-02 | WCP-2: electric, broad gauge, DC traction, passenger duty; built by SLM; wheels 2-Bo-A1; 1 built, 1938; 2,160 bhp; status "Retired". | WP-LOCOS, Electric, Broad-gauge table | secondary |
| L-R-03 | WCP-3: electric, broad gauge, DC traction, passenger duty; built by Hawthorn Leslie; wheels 2-Co-2; 1 built, 1928; 2,250 bhp; status "Retired". | WP-LOCOS, Electric, Broad-gauge table | secondary |
| L-R-04 | WCP-4: electric, broad gauge, DC traction, passenger duty; built by Hawthorn Leslie, BBC; wheels 2-Co-2; 1 built, 1928; 2,390 bhp; status "Retired". | WP-LOCOS, Electric, Broad-gauge table | secondary |
| L-R-05 | WCM-1: electric, broad gauge, DC traction, mixed duty; built by English Electric; wheels Co-Co; 7 built, 1954–55; 3,170 bhp; status "Retired". | WP-LOCOS, Electric, Broad-gauge table | secondary |
| L-R-06 | WCM-2: electric, broad gauge, DC traction, mixed duty; built by English Electric; wheels Co-Co; 12 built, 1956–57; 2,810 bhp; status "Retired". | WP-LOCOS, Electric, Broad-gauge table | secondary |
| L-R-07 | WCM-3: electric, broad gauge, DC traction, mixed duty; built by Hitachi; wheels Co-Co; 3 built, 1958; 2,460 bhp; status "Retired". | WP-LOCOS, Electric, Broad-gauge table | secondary |
| L-R-08 | WCM-4: electric, broad gauge, DC traction, mixed duty; built by Hitachi; wheels Co-Co; 7 built, 1960; 3,290 bhp; status "Retired". | WP-LOCOS, Electric, Broad-gauge table | secondary |
| L-R-09 | WCM-5: electric, broad gauge, DC traction, mixed duty; built by CLW; wheels Co-Co; 21 built, 1961–63; 3,700 bhp; status "Retired". | WP-LOCOS, Electric, Broad-gauge table | secondary |
| L-R-10 | WCM-6: electric, broad gauge, DC traction, mixed duty; built by CLW; wheels Co-Co; 2 built, 1995; 5,000 bhp; status "Retired". | WP-LOCOS, Electric, Broad-gauge table | secondary |
| L-R-11 | WCG-1: electric, broad gauge, DC traction, goods duty; built by SLM; wheels C-C; 41 built, 1925–29; 2,400 bhp; status "Retired". | WP-LOCOS, Electric, Broad-gauge table | secondary |
| L-R-12 | WCG-2: electric, broad gauge, DC traction, goods duty; built by CLW; wheels Co-Co; 57 built, 1970–76; 1,640 bhp; status "Retired". | WP-LOCOS, Electric, Broad-gauge table | secondary |
| L-R-13 | WAM-1: electric, broad gauge, AC traction, mixed duty; built by 50 cycles group; wheels B-B; 100 built, 1959–60; 2,870 bhp; status "Retired"; note: builders cell carries a footnote: Consortium of KraussMaffei, Krupp, SFAC and La Brugeoise et Nivelles. | WP-LOCOS, Electric, Broad-gauge table | secondary |
| L-R-14 | WAM-2: electric, broad gauge, AC traction, mixed duty; built by Mitsubishi; wheels Bo-Bo; 36 built, 1960–64; 2,760 bhp; status "Retired". | WP-LOCOS, Electric, Broad-gauge table | secondary |
| L-R-15 | WAM-3: electric, broad gauge, AC traction, mixed duty; built by Mitsubishi; wheels Bo-Bo; 2 built, 1964; 2,760 bhp; status "Retired". | WP-LOCOS, Electric, Broad-gauge table | secondary |
| L-R-16 | WAM-4: electric, broad gauge, AC traction, mixed duty; built by CLW; wheels Co-Co; 500 built, 1970–83; 3,640 bhp; status "Retired". | WP-LOCOS, Electric, Broad-gauge table | secondary |
| L-R-17 | WAP-1: electric, broad gauge, AC traction, passenger duty; built by CLW; wheels Co-Co; 65 built, 1980–96; 3,760 bhp; status "In service". | WP-LOCOS, Electric, Broad-gauge table | secondary |
| L-R-18 | WAP-3: electric, broad gauge, AC traction, passenger duty; built by CLW; wheels Co-Co; 9 built, 1987–88; 3,760 bhp; status "Retired". | WP-LOCOS, Electric, Broad-gauge table | secondary |
| L-R-19 | WAP-4: electric, broad gauge, AC traction, passenger duty; built by CLW; wheels Co-Co; 778 built, 1994–2015; 5,000 bhp; status "In service". | WP-LOCOS, Electric, Broad-gauge table | secondary |
| L-R-20 | WAP-5: electric, broad gauge, AC traction, passenger duty; built by ABB, CLW; wheels Bo-Bo; 249 built, 1995–2024; 6,000 bhp; status "In service". | WP-LOCOS, Electric, Broad-gauge table | secondary |
| L-R-21 | WAP-6: electric, broad gauge, AC traction, passenger duty; built by CLW; wheels Co-Co; 17 built, 1995–98; 5,000 bhp; status "Retired". | WP-LOCOS, Electric, Broad-gauge table | secondary |
| L-R-22 | WAP-7: electric, broad gauge, AC traction, passenger duty; built by CLW, BLW, PLW; wheels Co-Co; 2435 built, 2000–present; 6,350 bhp; status "In service". | WP-LOCOS, Electric, Broad-gauge table | secondary |
| L-R-23 | WDAP-5: electric, broad gauge, Dual (AC/diesel) traction, passenger duty; built by BLW; wheels Co-Co; 1 built, 2019–; 4,500 bhp (diesel); 5,500 bhp (AC); status "In trials". | WP-LOCOS, Electric, Broad-gauge table | secondary |
| L-R-24 | WAG-1: electric, broad gauge, AC traction, goods duty; built by SNCF, CLW; wheels B-B; 112 built, 1963–66; 2,900 bhp; status "Retired". | WP-LOCOS, Electric, Broad-gauge table | secondary |
| L-R-25 | WAG-2: electric, broad gauge, AC traction, goods duty; built by Hitachi, Mitsubishi; wheels B-B; 45 built, 1964–65; 3,180 bhp; status "Retired". | WP-LOCOS, Electric, Broad-gauge table | secondary |
| L-R-26 | WAG-3: electric, broad gauge, AC traction, goods duty; built by Henschel, CLW; wheels B-B; 10 built, 1965; 3,150 bhp; status "Retired". | WP-LOCOS, Electric, Broad-gauge table | secondary |
| L-R-27 | WAG-4: electric, broad gauge, AC traction, goods duty; built by CLW; wheels B-B; 186 built, 1966–69; 3,150 bhp; status "Retired". | WP-LOCOS, Electric, Broad-gauge table | secondary |
| L-R-28 | WAG-5: electric, broad gauge, AC traction, goods duty; built by CLW, BHEL; wheels Co-Co; 1196 built, 1984–98; 3,900 bhp; status "In service". | WP-LOCOS, Electric, Broad-gauge table | secondary |
| L-R-29 | WAG-6A: electric, broad gauge, AC traction, goods duty; built by ASEA; wheels Bo-Bo-Bo; 6 built, 1987–89; 6,000 bhp; status "Retired". | WP-LOCOS, Electric, Broad-gauge table | secondary |
| L-R-30 | WAG-6B/C: electric, broad gauge, AC traction, goods duty; built by Hitachi; wheels Bo-Bo-Bo; 12 built, 1988; 6,110 bhp; status "Retired"; note: cell names more than one class: WAG-6B/C. | WP-LOCOS, Electric, Broad-gauge table | secondary |
| L-R-31 | WAG-7: electric, broad gauge, AC traction, goods duty; built by CLW; wheels Co-Co; 2020 built, 1992–2015; 5,000 bhp; status "In service". | WP-LOCOS, Electric, Broad-gauge table | secondary |
| L-R-32 | WAG-8: electric, broad gauge, AC traction, goods duty; built by BHEL; wheels Co-Co; 1 built, 1990; 5,000 bhp; status "Retired". | WP-LOCOS, Electric, Broad-gauge table | secondary |
| L-R-33 | WAG-9: electric, broad gauge, AC traction, goods duty; built by ABB, CLW; wheels Co-Co; 89 built, 1996–present; 6,000 bhp; status "In service". | WP-LOCOS, Electric, Broad-gauge table | secondary |
| L-R-34 | WAG-9H/HC/I: electric, broad gauge, AC traction, goods duty; built by CLW, BHEL, BLW, PLW; wheels Co-Co; 7618 built, 2006–present; 6,000 bhp; status "In service"; note: cell names more than one class: WAG-9H/HC/I. | WP-LOCOS, Electric, Broad-gauge table | secondary |
| L-R-35 | WAG-9HH/EF9K: electric, broad gauge, AC traction, goods duty; built by CLW; wheels Co-Co; 59 built, 2020–present; 9,000 bhp; status "In service"; note: cell carries an EF-code beside the WAG code. | WP-LOCOS, Electric, Broad-gauge table | secondary |
| L-R-36 | WAG-9/EF12K: electric, broad gauge, AC traction, goods duty; built by CLW; wheels Co-Co+Co-Co; 238 built, 2023–present; 12,000 bhp; status "In service"; note: cell carries an EF-code beside the WAG code; code begins WAG-9, same as the WAG-9 row above it; the two rows differ in builders, wheels, built, years and power. | WP-LOCOS, Electric, Broad-gauge table | secondary |
| L-R-37 | WAG-10: electric, broad gauge, AC traction, goods duty; built by BLW; wheels Co-Co-Co-Co; 1 built, 2018–present; 10,000 bhp; status "In service". | WP-LOCOS, Electric, Broad-gauge table | secondary |
| L-R-38 | WAG-11: electric, broad gauge, AC traction, goods duty; built by BLW; wheels Co-Co-Co-Co; 4 built, 2018–present; 12,000 bhp; status "In service". | WP-LOCOS, Electric, Broad-gauge table | secondary |
| L-R-39 | WAG-12: electric, broad gauge, AC traction, goods duty; built by Alstom, ELF; wheels Bo-Bo-Bo-Bo; 668 built, 2017–present; 12,000 bhp; status "In service". | WP-LOCOS, Electric, Broad-gauge table | secondary |
| L-R-40 | WAG D-9: electric, broad gauge, AC traction, goods duty; built by Siemens; wheels Co-Co; 72 built, 2025–present; 9,000 bhp; status "In service". | WP-LOCOS, Electric, Broad-gauge table | secondary |
| L-R-41 | WCAM-1: electric, broad gauge, Dual (DC/AC) traction, mixed duty; built by CLW; wheels Co-Co; 54 built, 1975–79; 2,930 bhp (DC); 3,640 bhp (AC); status "Retired". | WP-LOCOS, Electric, Broad-gauge table | secondary |
| L-R-42 | WCAM-2: electric, broad gauge, Dual (DC/AC) traction, mixed duty; built by CLW; wheels Co-Co; 20 built, 1995–96; 3,780 bhp (DC); 4,720 bhp (AC); status "Retired". | WP-LOCOS, Electric, Broad-gauge table | secondary |
| L-R-43 | WCAM-3: electric, broad gauge, Dual (DC/AC) traction, mixed duty; built by BHEL; wheels Co-Co; 53 built, 1997–98; 4,600 bhp (DC); 5,000 bhp (AC); status "Retired". | WP-LOCOS, Electric, Broad-gauge table | secondary |
| L-R-44 | WCAG-1: electric, broad gauge, Dual (DC/AC) traction, goods duty; built by BHEL; wheels Co-Co; 12 built, 1999–2000; 4,600 bhp (DC); 5,000 bhp (AC); status "In service". | WP-LOCOS, Electric, Broad-gauge table | secondary |
| L-R-45 | YCG-1: electric, metre gauge, DC traction, goods duty; built by English Electric; wheels Bo-Bo; 4 built, 1930; 640 bhp; status "Retired". | WP-LOCOS, Electric, Metre-gauge table | secondary |
| L-R-46 | YAM-1: electric, metre gauge, AC traction, mixed duty; built by Mitsubishi; wheels B-B; 20 built, 1964–66; 1,740 bhp; status "Retired". | WP-LOCOS, Electric, Metre-gauge table | secondary |
| L-R-47 | WDM-1: diesel, broad gauge, diesel traction, mixed duty; built by ALCO; wheels Co-Co; 100 built, 1957–59; 1,950 bhp; status "Retired"; numbers 17000-17099. | WP-LOCOS, Diesel, Broad-gauge table | secondary |
| L-R-48 | WDM-2: diesel, broad gauge, diesel traction, mixed duty; built by ALCO, BLW; wheels Co-Co; 2700 built, 1962–98; 2,600 bhp; status "Retired"; numbers 16000-16887, 17100-17999, 18040-18079, 18112-18514, 18523-18900, 18903-18999. | WP-LOCOS, Diesel, Broad-gauge table | secondary |
| L-R-49 | WDM-2G: diesel, broad gauge, diesel traction, mixed duty; built by PLW; wheels Co-Co; 2 built, 2013; 2,400 bhp; status "Retired"; numbers 80000,80001. | WP-LOCOS, Diesel, Broad-gauge table | secondary |
| L-R-50 | WDM-3: diesel, broad gauge, diesel traction, mixed duty; built by Henschel; wheels Bo-Bo; 8 built, 1970; 2,500 bhp; status "Retired"; numbers 18515-18522. | WP-LOCOS, Diesel, Broad-gauge table | secondary |
| L-R-51 | WDM-3A: diesel, broad gauge, diesel traction, mixed duty; built by BLW; wheels Co-Co; 1431 built, 1994–98; 3,100 bhp; status "In service"; numbers 13xxx, 14001-14057, 14058-14143, 16000-; note: numbers cell printed ends with an open range "16000-" (truncated in the article). | WP-LOCOS, Diesel, Broad-gauge table | secondary |
| L-R-52 | WDM-3D: diesel, broad gauge, diesel traction, mixed duty; built by BLW; wheels Co-Co; 500 built, 2003–13; 3,300 bhp; status "In service"; numbers 11101 - 11590. | WP-LOCOS, Diesel, Broad-gauge table | secondary |
| L-R-53 | WDM-4: diesel, broad gauge, diesel traction, mixed duty; built by GM; wheels Co-Co; 72 built, 1962; 2,600 bhp; status "Retired"; numbers 18000-039, 18080-18111. | WP-LOCOS, Diesel, Broad-gauge table | secondary |
| L-R-54 | WDM-6: diesel, broad gauge, diesel traction, mixed duty; built by BLW; wheels Bo-Bo; 2 built, 1981–82; 1,350 bhp; status "Retired"; numbers 18901,18902. | WP-LOCOS, Diesel, Broad-gauge table | secondary |
| L-R-55 | WDM-7: diesel, broad gauge, diesel traction, mixed duty; built by BLW; wheels Co-Co; 15 built, 1987–89; 2,000 bhp; status "Retired"; numbers 11001-11015. | WP-LOCOS, Diesel, Broad-gauge table | secondary |
| L-R-56 | WDP-1: diesel, broad gauge, diesel traction, passenger duty; built by BLW, ALCO; wheels Bo-Bo; 69 built, 1995–99; 2,300 bhp; status "In service"; numbers 15001-15069. | WP-LOCOS, Diesel, Broad-gauge table | secondary |
| L-R-57 | WDP-3A: diesel, broad gauge, diesel traction, passenger duty; built by BLW, ALCO; wheels Co-Co; 44 built, 1998–2002; 3,100 bhp; status "In service"; numbers 15501-15544. | WP-LOCOS, Diesel, Broad-gauge table | secondary |
| L-R-58 | WDP-4: diesel, broad gauge, diesel traction, passenger duty; built by EMD, BLW; wheels Co-Co; 711 built, 2002–18; 4,000 bhp; status "In service"; numbers 20000-20103, 40001-40608. | WP-LOCOS, Diesel, Broad-gauge table | secondary |
| L-R-59 | WDG-2/3A: diesel, broad gauge, diesel traction, goods duty; built by BLW; wheels Co-Co; 2004 built, 1995–2010; 3,100 bhp; status "In service"; numbers 14501-14999, 13000-13665; note: cell names more than one class: WDG-2/3A. | WP-LOCOS, Diesel, Broad-gauge table | secondary |
| L-R-60 | WDG-4: diesel, broad gauge, diesel traction, goods duty; built by EMD, BLW; wheels Co-Co; 1188 built, 1999–2018; 4,500 bhp; status "In service"; numbers 12001-12999, 70001-70190. | WP-LOCOS, Diesel, Broad-gauge table | secondary |
| L-R-61 | WDG-4D: diesel, broad gauge, diesel traction, goods duty; built by BLW; wheels Co-Co; 583 built, 2012–2018; 4,500 bhp; status "In service"; numbers 70301-70882, 12681. | WP-LOCOS, Diesel, Broad-gauge table | secondary |
| L-R-62 | WDG-4G: diesel, broad gauge, diesel traction, goods duty; built by GE, DLF; wheels Co-Co; 606 built, 2017–present; 4,500 bhp; status "In service"; numbers 49001-49700. | WP-LOCOS, Diesel, Broad-gauge table | secondary |
| L-R-63 | WDG-5: diesel, broad gauge, diesel traction, goods duty; built by BLW; wheels Co-Co; 7 built, 2012–17; 5,500 bhp; status "In service"; numbers 50001-50007. | WP-LOCOS, Diesel, Broad-gauge table | secondary |
| L-R-64 | WDG-6G: diesel, broad gauge, diesel traction, goods duty; built by GE, DLF; wheels Co-Co; 223 built, 2018–present; 6,000 bhp; status "In service"; numbers 69001-69300. | WP-LOCOS, Diesel, Broad-gauge table | secondary |
| L-R-65 | WDS-1: diesel, broad gauge, diesel traction, shunter duty; built by GE; wheels Bo-Bo; 15 built, 1944–45; 386 bhp; status "Retired"; numbers 19000-19014. | WP-LOCOS, Diesel, Broad-gauge table | secondary |
| L-R-66 | WDS-2: diesel, broad gauge, diesel traction, shunter duty; built by Krauss-Maffei; wheels C; 30 built, 1954–55; 440 bhp; status "Retired"; numbers 19016-19045. | WP-LOCOS, Diesel, Broad-gauge table | secondary |
| L-R-67 | WDS-3: diesel, broad gauge, diesel traction, shunter duty; built by Maschinenbau Kiel; wheels C; 7 built, 1961; 618 bhp; status "Retired"; numbers 19046-19052. | WP-LOCOS, Diesel, Broad-gauge table | secondary |
| L-R-68 | WDS-4: diesel, broad gauge, diesel traction, shunter duty; built by CLW; wheels C; 662 built, 1968–97; 600–700 bhp; status "Retired"; numbers 19057-19732. | WP-LOCOS, Diesel, Broad-gauge table | secondary |
| L-R-69 | WDS-5: diesel, broad gauge, diesel traction, shunter duty; built by ALCO, BLW; wheels Co-Co; 21 built, 1967; 1,065 bhp; status "Retired"; numbers 19087-19107. | WP-LOCOS, Diesel, Broad-gauge table | secondary |
| L-R-70 | WDS-6: diesel, broad gauge, diesel traction, shunter duty; built by BLW; wheels Co-Co; 270 built, 1975–present; 1,400 bhp; status "In service". | WP-LOCOS, Diesel, Broad-gauge table | secondary |
| L-R-71 | WDS-8: diesel, broad gauge, diesel traction, shunter duty; built by CLW; wheels Bo-Bo; 5 built, 1979–82; 800 bhp; status "Retired". | WP-LOCOS, Diesel, Broad-gauge table | secondary |
| L-R-72 | YDM-1: diesel, metre gauge, diesel traction, mixed duty; built by NBL; wheels B-B; 20 built, 1955–56; 700 bhp; status "Retired". | WP-LOCOS, Diesel, Metre-gauge table | secondary |
| L-R-73 | YDM-2: diesel, metre gauge, diesel traction, mixed duty; built by CLW; wheels B-B; 41 built, 1986–90; 700 bhp; status "Retired". | WP-LOCOS, Diesel, Metre-gauge table | secondary |
| L-R-74 | YDM-3: diesel, metre gauge, diesel traction, mixed duty; built by EMD; wheels B-B; 30 built, 1961–62; 1,390 bhp; status "Retired". | WP-LOCOS, Diesel, Metre-gauge table | secondary |
| L-R-75 | YDM-4: diesel, metre gauge, diesel traction, mixed duty; built by ALCO, BLW; wheels Co-Co; 541 built, 1961–93; 1,400 bhp; status "In service". | WP-LOCOS, Diesel, Metre-gauge table | secondary |
| L-R-76 | YDM-5: diesel, metre gauge, diesel traction, mixed duty; built by GM; wheels C-C; 25 built, 1964; 1,390 bhp; status "Retired". | WP-LOCOS, Diesel, Metre-gauge table | secondary |
| L-R-77 | ZDM-1: diesel, 2 ft 6 in gauge, diesel traction, mixed duty; built by Arnold Jung; wheels B-B; 5 built, 1955; 290 bhp; status "Retired". | WP-LOCOS, Diesel, 2 ft 6 in gauge table | secondary |
| L-R-78 | ZDM-2: diesel, 2 ft 6 in gauge, diesel traction, mixed duty; built by Maschinenbau Kiel; wheels B-B; 25 built, 1964–65; 700 bhp; status "Retired". | WP-LOCOS, Diesel, 2 ft 6 in gauge table | secondary |
| L-R-79 | ZDM-3: diesel, 2 ft 6 in gauge, diesel traction, mixed duty; built by CLW; wheels B-B; 40 built, 1970–82; 700 bhp; status "In service". | WP-LOCOS, Diesel, 2 ft 6 in gauge table | secondary |
| L-R-80 | ZDM-4: diesel, 2 ft 6 in gauge, diesel traction, mixed duty; built by CLW; wheels 1-B-B-1; 49 built, 1975–90; 700 bhp; status "In service". | WP-LOCOS, Diesel, 2 ft 6 in gauge table | secondary |
| L-R-81 | ZDM-5: diesel, 2 ft 6 in gauge, diesel traction, mixed duty; built by CLW; wheels B-B; 41 built, 1989; 450 bhp; status "In service". | WP-LOCOS, Diesel, 2 ft 6 in gauge table | secondary |
| L-R-82 | NDM-1: diesel, 2 ft gauge, diesel traction, mixed duty; built by Arnold Jung; wheels B-B; 7 built, 1955; 290 bhp; status "In service". | WP-LOCOS, Diesel, 2 ft gauge table | secondary |
| L-R-83 | NDM-5: diesel, 2 ft gauge, diesel traction, mixed duty; built by CLW; wheels B-B; 11 built, 1987–89; 450 bhp; status "In service". | WP-LOCOS, Diesel, 2 ft gauge table | secondary |
| L-R-84 | NDM-6: diesel, 2 ft gauge, diesel traction, mixed duty; built by SAN; wheels B; 6 built, 1997; 335 bhp; status "In service". | WP-LOCOS, Diesel, 2 ft gauge table | secondary |

#### L-C4 · Steam, standard classes

| ID | Claim | Source | Conf |
|---|---|---|---|
| L-S-01 | Steam SP, broad gauge: 4-4-0; designs of 1903-06; no quantity given; BESA standard passenger. | WP-LOCOS, Steam | secondary |
| L-S-02 | Steam SG, broad gauge: 0-6-0; designs of 1903-06; no quantity given; BESA standard goods. | WP-LOCOS, Steam | secondary |
| L-S-03 | Steam PT, broad gauge: 2-6-4T; no quantity given; BESA passenger tank. | WP-LOCOS, Steam | secondary |
| L-S-04 | Steam HP, broad gauge: 4-6-0; no quantity given; BESA heavy passenger. | WP-LOCOS, Steam | secondary |
| L-S-05 | Steam AP, broad gauge: 4-4-2; no quantity given; BESA Atlantic passenger. | WP-LOCOS, Steam | secondary |
| L-S-06 | Steam HG, broad gauge: 2-8-0; no quantity given; BESA heavy goods. | WP-LOCOS, Steam | secondary |
| L-S-07 | Steam HT, broad gauge: 2-8-2T; no quantity given; BESA heavy tank. | WP-LOCOS, Steam | secondary |
| L-S-08 | Steam XA, broad gauge: 4-6-2; operating from 1927; no quantity given; IRS branch passenger, 12.5-ton axle load. | WP-LOCOS, Steam | secondary |
| L-S-09 | Steam XB, broad gauge: 4-6-2; from 1927; IRS light passenger, 17-ton. | WP-LOCOS, Steam | secondary |
| L-S-10 | Steam XC, broad gauge: 4-6-2; from 1927; IRS heavy passenger, 19.5-ton. | WP-LOCOS, Steam | secondary |
| L-S-11 | Steam XD, broad gauge: 2-8-2; from 1927; IRS light goods, 17-ton. | WP-LOCOS, Steam | secondary |
| L-S-12 | Steam XE, broad gauge: 2-8-2; from 1927; IRS heavy goods, 22.5-ton. | WP-LOCOS, Steam | secondary |
| L-S-13 | Steam XF, broad gauge: 0-8-0; from 1927; IRS light shunting, 18-ton. | WP-LOCOS, Steam | secondary |
| L-S-14 | Steam XG, broad gauge: 0-8-0; from 1927; IRS heavy shunting, 23-ton. | WP-LOCOS, Steam | secondary |
| L-S-15 | Steam XH, broad gauge: 2-8-2 (4-cylinder); none built; IRS, 28-ton axle load. | WP-LOCOS, Steam | secondary |
| L-S-16 | Steam XP, broad gauge: 4-6-2; from 1927; IRS experimental passenger, 18.5-ton. | WP-LOCOS, Steam | secondary |
| L-S-17 | Steam XS, broad gauge: 4-6-2 (4-cylinder); from 1927; IRS experimental, 21.5-ton. | WP-LOCOS, Steam | secondary |
| L-S-18 | Steam XT, broad gauge: 0-4-2T; from 1927; IRS light tank, 15-ton. | WP-LOCOS, Steam | secondary |
| L-S-19 | Steam WP, broad gauge: 4-6-2; post-war; no quantity given; passenger, 18.50-ton axle load. | WP-LOCOS, Steam | secondary |
| L-S-20 | Steam WG, broad gauge: 2-8-2; post-war; goods, 18.50-ton. | WP-LOCOS, Steam | secondary |
| L-S-21 | Steam WL (1st), broad gauge: 4-6-2; 1939: four for North Western Railway; light, 16.00-ton; all went to Pakistan at partition. | WP-LOCOS, Steam | secondary |
| L-S-22 | Steam WL (2nd), broad gauge: 4-6-2; post-war; light, 16.75-ton. | WP-LOCOS, Steam | secondary |
| L-S-23 | Steam WM, broad gauge: 2-6-4T; post-war; 16.25-ton. | WP-LOCOS, Steam | secondary |
| L-S-24 | Steam WT, broad gauge: 2-8-4T; post-war; 18.00-ton. | WP-LOCOS, Steam | secondary |
| L-S-25 | Steam WU, broad gauge: 2-4-2T; post-war; 16.50-ton. | WP-LOCOS, Steam | secondary |
| L-S-26 | Steam WV, broad gauge: 2-6-2T; post-war; 16.25-ton. | WP-LOCOS, Steam | secondary |
| L-S-27 | Steam WW, broad gauge: 0-6-2T; post-war; 16.50-ton. | WP-LOCOS, Steam | secondary |
| L-S-28 | Steam P, metre gauge: 4-6-0; no quantity given; BESA passenger. | WP-LOCOS, Steam | secondary |
| L-S-29 | Steam M, metre gauge: 4-6-0; no quantity given; BESA mixed. | WP-LOCOS, Steam | secondary |
| L-S-30 | Steam G, metre gauge: 4-8-0; no quantity given; BESA goods. | WP-LOCOS, Steam | secondary |
| L-S-31 | Steam T, metre gauge: 2-6-2T; no quantity given; BESA tank. | WP-LOCOS, Steam | secondary |
| L-S-32 | Steam YA, metre gauge: 4-6-2; none built; IRS late 1920s, 9-ton axle load. | WP-LOCOS, Steam | secondary |
| L-S-33 | Steam YB, metre gauge: 4-6-2; 161 built for India and 50 for Burma; IRS late 1920s, 10-ton. | WP-LOCOS, Steam | secondary |
| L-S-34 | Steam YC, metre gauge: 4-6-2; 15 built for India and 13 for Burma; IRS, 12-ton. | WP-LOCOS, Steam | secondary |
| L-S-35 | Steam YD, metre gauge: 2-8-2; 171 for India, 61 for Burma, 25 for East Pakistan; IRS, 10-ton. | WP-LOCOS, Steam | secondary |
| L-S-36 | Steam YE, metre gauge: 2-8-2; none built; IRS, 12-ton. | WP-LOCOS, Steam | secondary |
| L-S-37 | Steam YF, metre gauge: 0-6-2; later examples 2-6-2; 111 built for India; IRS, 8-ton. | WP-LOCOS, Steam | secondary |
| L-S-38 | Steam YK, metre gauge: 2-6-0; 25 built for India; IRS, 2-6-0 version of YF, 8-ton. | WP-LOCOS, Steam | secondary |
| L-S-39 | Steam YT, metre gauge: 0-4-2T; 2 built for India; IRS, 8-ton. | WP-LOCOS, Steam | secondary |
| L-S-40 | Steam YL, metre gauge: 2-6-2; 264 built 1953-1957; IRS post-war, mixed traffic, 8-ton. | WP-LOCOS, Steam | secondary |
| L-S-41 | Steam YG, metre gauge: 2-8-2; 1074 built 1949-1972; IRS post-war goods, 10 1/2-ton. | WP-LOCOS, Steam | secondary |
| L-S-42 | Steam YP, metre gauge: 4-6-2; 871 built 1949-1970; IRS post-war passenger, 10 1/2-ton. | WP-LOCOS, Steam | secondary |
| L-S-43 | Steam YM, metre gauge: 2-6-4T; 12 built 1956; IRS post-war, 9-ton. | WP-LOCOS, Steam | secondary |
| L-S-44 | Steam ZA, 2 ft 6 in gauge: 2-6-2; none built; IRS, 4.5-ton axle load. | WP-LOCOS, Steam | secondary |
| L-S-45 | Steam ZB, 2 ft 6 in gauge: 2-6-2; no quantity given; IRS, 6-ton. | WP-LOCOS, Steam | secondary |
| L-S-46 | Steam ZC, 2 ft 6 in gauge: 2-8-2; none built; IRS, 6-ton. | WP-LOCOS, Steam | secondary |
| L-S-47 | Steam ZD, 2 ft 6 in gauge: 4-6-2; none built; IRS, 8-ton. | WP-LOCOS, Steam | secondary |
| L-S-48 | Steam ZE, 2 ft 6 in gauge: 2-8-2; no quantity given; IRS, 8-ton. | WP-LOCOS, Steam | secondary |
| L-S-49 | Steam ZF, 2 ft 6 in gauge: 2-6-2T; no quantity given; IRS, 8-ton. | WP-LOCOS, Steam | secondary |
| L-S-50 | Steam QA, 2 ft gauge: 2-6-2; none built (group heading); IRS, 4.5-ton axle load; listed under the 2 ft gauge heading. | WP-LOCOS, Steam | secondary |
| L-S-51 | Steam QB, 2 ft gauge: 2-6-2; none built (group heading); IRS, 6-ton. | WP-LOCOS, Steam | secondary |
| L-S-52 | Steam QC, 2 ft gauge: 2-8-2; none built (group heading); IRS, 6-ton. | WP-LOCOS, Steam | secondary |

---

## Organisation — section 6 (`O-*`)

Written 2026-10-29 by web search, for `index.html` section 6. Method: one
search per claim, then the page opened where the fetch tool allowed it.
**Most official pages would not open.** PIB returned HTTP 403, Sansad PDFs
reset the connection or redirected, and the CRS annual report came back as an
unrendered PDF with no extractor on this machine. Their figures are recorded
from the search tool's quoted excerpt and say so.

**Confidence in this chapter.** `primary` — an official page opened and read
in full. `secondary` — Wikipedia, the press, or an official text seen only as a
search excerpt. `UNCONFIRMED` — sources disagree, or the only source failed to
load. Zone and division rows also lean on `data/zones.js`, which has its own
`ASOF` note and source ids.

### O-S · Sources

| ID | Document | Status |
|---|---|---|
| `O-PIB-1597352` | PIB, "Cabinet approves transformational Organisational Restructuring of Indian Railways" | Search excerpt; page 403. Date 24.12.2019 from `O-PIB-1598076`. |
| `O-PIB-1598076` | PIB, Year End Review 2019, Ministry of Railways | Search excerpt |
| `O-PIB-1602407` | PIB, "Formation of a United Indian Railways Management Service", Feb 2020 | Search excerpt |
| `O-GKT-CRB` | GK Today, "Restructuring the Railway Board" | Search excerpt |
| `O-FPJ-CRB` | Free Press Journal, "ACC approves one-year extension for Railway Board Chairman & CEO Satish Kumar", 28 Jul 2026; Elets eGov, July 2026, same news | Search excerpt |
| `O-ELETS-0126` | Elets eGov, "ACC clears five key appointments to Railway Board", Jan 2026 | Search excerpt |
| `O-WEEK-BMA` | The Week (PTI), "Railway Board Member Braj Mohan Agarwal granted voluntary retirement", 12 Sep 2025 | Search excerpt |
| `O-IRMS-8` | Wikipedia service articles (IRSSE, IRSME); Engineers Academy and Bharat Notes IRMS explainers | Search excerpt |
| `O-IRMS-REC` | Free Press Journal, "IRMS 2023: Recruitment to be done through exams conducted by UPSC"; MADE EASY, "IRMS Recruitment via ESE 2025"; Outlook, ESE 2025 postponement | Search excerpt |
| `WIKI-ZONES` | Wikipedia, Zones and divisions of Indian Railways, last edited 2026-10-19 | Opened 2026-10-29 |
| `WIKI-SCOR` | Wikipedia, South Coast Railway zone | Opened 2026-10-29 (first 100,000 of 103,371 characters) |
| `O-SCOR-NEWS` | ETV Bharat, "South Coast Railway zone starts operations from Visakhapatnam", 1 Jun 2026; Indian Infrastructure, "South Coast Railway commences operations on June 1, 2026", 3 Jun 2026 | Search excerpt |
| `O-RS-2692` | Rajya Sabha unstarred question 2692, 11 Aug 2023 | Search excerpt; page redirected |
| `O-PIB-2117830` | PIB, "New Milestone in Locomotive Production … 1,681 Locomotives for the Financial Year 2024-25" | Search excerpt |
| `O-PIB-2118452` | PIB, "Indian Railways makes 7,134 coaches in last fiscal" | Search excerpt |
| `O-PU-LIST` | SATHEE (IIT Kanpur) railway exam pages, zones and production units | Search excerpt |
| `O-RDSO` | RDSO website (rdso.indianrailways.gov.in); SAI India, "Section Function RDSO", Jan 2021; RDSO tender notices | Search excerpt |
| `O-CAG-PSU` | CAG Report No. 5 of 2018 (Railways, year ended March 2017), ch. 1; CAG Report No. 14 of 2017, ch. 6 | Search excerpt |
| `O-VI-PSU` | Venture Intelligence, "Govt to sell shares in IRCTC, IRCON, RITES, other rail PSUs" (FY27 plan) | Search excerpt |
| `O-LS-PSU` | Lok Sabha answer listing railway PSUs, including KRCL and MRVC (eparlib 38291) | Search excerpt; undated |
| `O-CRS-JUR` | crs.gov.in, Jurisdiction of Circle Offices | **Opened** 2026-10-29. "Last Updated On" is blank. |
| `O-CRS-HIST` | crs.gov.in, History | **Opened** 2026-10-29 |
| `O-CRS-ABOUT` | crs.gov.in, About Us | **Opened** 2026-10-29 |
| `O-WIKI-CRS` | Wikipedia, Commission of Railway Safety ("needs more citations" banner) | Opened 2026-10-29 |
| `O-PTI-CCRS` | The Week (PTI), "Headquarter of Commission of Railway Safety shifted from Lucknow to New Delhi", 23 Aug 2024 | Search excerpt |
| `O-PIB-200096` | PIB, "Strength of Railway Protection Force", 11 Mar 2020 | Search excerpt |
| `O-LS-3755` | Lok Sabha unstarred question 3755, Dec 2024 | Search excerpt; page reset the connection twice |
| `O-RPF-HIST` | NCR and Konkan Railway, "History of RPF" documents | Search excerpt |
| `O-RPF-DG` | The Week (PTI) and Deccan Herald, "IPS Sonali Mishra assumes charge as first woman DG of RPF", 1 Aug 2025; Wikipedia, Sonali Mishra | Search excerpt |
| `O-DIV-CHARTS` | WR Vadodara "at a glance" chart; NCR Prayagraj organisation chart; WR Ahmedabad directory (as on 01.04.2024); WCR Jabalpur directory (as on 05.08.2025) | Search excerpt; the Vadodara PDF now returns 404 |
| `O-CAG-DIV` | CAG Report No. 19 of 2018, appendix; CAG Report No. 11 of 2013, ch. 1 | Search excerpt |
| `O-LS-DRM` | Lok Sabha answer on DRM posts (eparlib AS125) | Search excerpt; date not seen |
| `O-WIKI-ORG` | Wikipedia, Indian Railways organisational structure | Search excerpt |
| `O-WP-RLYBOARD` | Wikipedia, "Railway Board" | Read 2026-12-03 with `obscura fetch --dump text`; the sentence cites the Indian Railways Year Book, which was not opened |

### O-A · Ministry, Railway Board, IRMS

| ID | Claim | Source | Conf |
|---|---|---|---|
| O6-01 | The Cabinet approved the restructuring on 24 Dec 2019. | O-PIB-1598076 | secondary |
| O6-02 | The Board is a Chairman acting as CEO plus four Members: Infrastructure, Operations & Business Development, Rolling Stock, Finance; plus some independent Members to help set strategic direction. | O-PIB-1597352 | secondary |
| O6-03 | Appointment reports since then name the rolling-stock post "Member (Traction & Rolling Stock)". | O-ELETS-0126, O-WEEK-BMA | secondary |
| O6-04 | How many Members the old Board had: reports say eight, or nine. | O-GKT-CRB and others | UNCONFIRMED |
| O6-05 | Vinod Kumar Yadav was the first Chairman & CEO. | O-GKT-CRB | secondary |
| O6-06 | Satish Kumar has been Chairman & CEO since 1 Sep 2024; the ACC extended him to 31 Aug 2027 (reported 28 Jul 2026), his second extension. | O-FPJ-CRB | secondary |
| O6-07 | Member (Infrastructure): Vivek Kumar Gupta (IRSE 1988). Member (Finance): Manjusha Jain (IRAS 1988). Both reported Jan 2026. | O-ELETS-0126 | secondary |
| O6-08 | Member (Traction & Rolling Stock): one report names R. Rajagopal (Sep 2025); B. M. Agarwal took voluntary retirement effective 24 Sep 2025. Current holder not established. | O-WEEK-BMA | UNCONFIRMED |
| O6-09 | Member (Operations & Business Development): no 2025–26 appointment found. | — | UNCONFIRMED |
| O6-10 | Eight Group A services were unified into the Indian Railway Management Service (IRMS); the stated aim was to end "departmentalism". | O-PIB-1597352 | secondary |
| O6-11 | The merger of 8 organised Group A services covered 8,401 sanctioned posts (Feb 2020). | O-PIB-1602407 | secondary |
| O6-12 | Unification had been recommended by the Prakash Tandon (1994), Rakesh Mohan (2001), Sam Pitroda (2012) and Bibek Debroy (2015) committees. | O-PIB-1597352 | secondary |
| O6-13 | The Debroy committee proposed two services, technical and logistics, rather than one. | O-IRMS-8 (Civilsdaily) | secondary |
| O6-14 | The eight: IRSE, IRSME, IRSEE, IRSSE, IRSS (engineering and stores); IRTS, IRAS, IRPS (traffic, accounts, personnel). | O-IRMS-8 | secondary |
| O6-15 | The Indian Railway Medical Service, also "IRMS", was renamed the Indian Railway Health Service (IRHS). | O-PIB-1597352 | secondary |
| O6-16 | 150 IRMS posts were recruited through the Civil Services Examination 2022. | O-IRMS-REC | secondary |
| O6-17 | A special IRMS Examination planned from 2023 was superseded. Rules amended 9 Oct 2024: civil, electrical, mechanical, S&T and stores sub-cadres via ESE; traffic, accounts and personnel via CSE. | O-IRMS-REC | secondary |
| O6-18 | Gazetted and non-gazetted employees: 12,18,221 as on 01.07.2023. No newer total found. | O-RS-2692 | secondary |

### O-B · Zones and divisions

| ID | Claim | Source | Conf |
|---|---|---|---|
| O6-20 | South Coast Railway is reported at launch as IR's 18th zone. | O-SCOR-NEWS | secondary |
| O6-21 | Wikipedia counts 19 zones by including Konkan Railway (2 regions, which it lists as divisions) and Metro Railway Kolkata (no divisions); its table sums to 72 divisions. | WIKI-ZONES | secondary |
| O6-22 | 17 zones have divisions, 70 divisions in all, Konkan's two regions not counted. | `data/zones.js` `ASOF`, WIKI-ZONES | secondary |
| O6-23 | SCoR operational from 1 Jun 2026; temporary HQ at The Deck, Siripuram, Visakhapatnam; General Manager Sandeep Mathur. | WIKI-SCOR, O-SCOR-NEWS | secondary |
| O6-24 | The gazette notification date: sources give a PIB release of 28 Apr 2026, and 4 May or 5 May 2026. | `data/zones.js` PIB-2256199, O-SCOR-NEWS | UNCONFIRMED |
| O6-25 | SCoR's divisions: Guntakal 1,346, Guntur 613, Vijayawada 1,111 route-km, all moved from SCR. | WIKI-SCOR | secondary |
| O6-26 | Visakhapatnam division (the truncated Waltair) route-km: Wikipedia's table says 450, its prose says 460, a PIB summary says about 410. | WIKI-SCOR, `data/zones.js` | UNCONFIRMED |
| O6-27 | Waltair's 1,106 route-km went to Rayagada (541, ECoR), Khurda Road (115, ECoR) and Visakhapatnam (SCoR). With 460 the parts sum to 1,116. | WIKI-SCOR | secondary (total UNCONFIRMED) |
| O6-28 | Rayagada was put at about 680 km in a Feb 2025 PIB summary, before the split was settled. | `data/zones.js` PIB-2100854 | secondary |
| O6-29 | Jammu division (NR) inaugurated 6 Jan 2025, carved from Firozpur. | `data/zones.js` WIKI-JAMMU | secondary |
| O6-30 | SCR keeps three divisions: Secunderabad, Hyderabad, Nanded. | WIKI-ZONES | secondary |
| O6-31 | A zone is headed by a General Manager; staff at a division answer both to the DRM and to their department's head at zonal HQ (a matrix). | O-WIKI-ORG | secondary |

### O-C · The division

| ID | Claim | Source | Conf |
|---|---|---|---|
| O6-40 | The DRM is the overall in-charge of the division. DRM posts are Senior Administrative Grade; a DRM posting is a posting in the same grade, not a promotion. | O-LS-DRM | secondary |
| O6-41 | Division charts list DRM, ADRM, Sr DOM, Sr DCM, Sr DEN, Sr DSTE, Sr DEE, Sr DME, Sr DFM, Sr DPO. Jabalpur lists two ADRMs; Ahmedabad lists several DEN posts. | O-DIV-CHARTS | secondary |
| O6-42 | Sr DOM and Sr DCM head the operating and commercial departments at the division. | O-CAG-DIV | secondary |
| O6-43 | Sr Divisional Material Manager (Sr DMM) is a divisional post. | O-WIKI-ORG | secondary |
| O6-44 | The expansions of DEN, DSTE, DEE, DME, DFM and DPO are the standard ones but were not seen stated in any source read. | — | UNCONFIRMED |

### O-D · Production units, RDSO, PSUs

| ID | Claim | Source | Conf |
|---|---|---|---|
| O6-50 | FY 2024-25: 1,681 locomotives, up from 1,472 in 2023-24. CLW 700, BLW 477, PLW 304, Madhepura 100, Marhowrah 100 (sums to 1,681). | O-PIB-2117830 | secondary |
| O6-51 | FY 2024-25: 7,134 coaches, up from 6,541. ICF 3,007, RCF 2,102, MCF Rae Bareli 2,025 (sums to 7,134). | O-PIB-2118452 | secondary |
| O6-52 | PUs: ICF, RCF, MCF Rae Bareli, CLW, BLW, PLW, RWF Bengaluru, Rail Wheel Plant Bela. | O-PU-LIST | secondary |
| O6-53 | BLW was Diesel Locomotive Works (DLW); one source dates the rename to 2020. PLW was DMW. | O-PU-LIST | secondary |
| O6-54 | Rail Wheel Plant, Bela (2013) makes forged wheels and is a sister unit under RWF. | O-PU-LIST | secondary |
| O6-55 | RWF and RWP output for 2024-25: not found. | — | UNCONFIRMED |
| O6-56 | RDSO was set up in 1957 as an attached office of the Railway Board; it has had zonal-railway status since 1 Jan 2003; its Director General ranks with a zonal GM. | O-RDSO | secondary |
| O6-57 | RDSO describes itself as IR's "sole" research, design and standards organisation (its own tender notices). | O-RDSO | secondary |
| O6-58 | 37 PSUs plus two autonomous bodies (RLDA, CRIS) under the Ministry (CAG, year ended March 2017). No current count found. | O-CAG-PSU | secondary (2017) |
| O6-59 | Seven listed railway PSUs: IRCTC, IRFC, IRCON, RVNL, RITES, RailTel, CONCOR (FY27 stake-sale report). | O-VI-PSU | secondary |
| O6-60 | KRCL and MRVC are railway PSUs. | O-LS-PSU | secondary (undated) |

### O-E · Commission of Railway Safety

| ID | Claim | Source | Conf |
|---|---|---|---|
| O6-70 | The CRS works under the Ministry of Civil Aviation. | O-CRS-ABOUT | primary |
| O6-71 | Functions: statutory inspection of railways and rolling stock; investigating serious accidents; authorising new lines, doubling and gauge conversion; reviewing new rolling stock and speed increases; periodic inspection of running lines. | O-CRS-ABOUT | primary |
| O6-72 | The Railway Inspectorate was separated from the Railway Board in 1941, on the 1939 recommendation of the Pacific Locomotive Committee, set up after the Bihta disaster. From 1942 it went to Posts & Air, then to whichever ministry held civil aviation. | O-CRS-HIST | primary |
| O6-73 | The CRS's own pages state the arrangement but not why. "So the inspector does not answer to the operator" is this page's reading. | — | UNCONFIRMED |
| O6-74 | The Commission dates from 1 Nov 1961. | O-WIKI-CRS | secondary |
| O6-75 | The Chief Commissioner's office moved from Lucknow to New Delhi in Aug 2024. | O-PTI-CCRS | secondary |
| O6-76 | Nine circles (Central, Eastern, Northern, North Eastern, N.F., Southern, South Central, South Eastern, Western) plus a Commissioner of Metro Railway Safety, with HQs and zones as tabled on the page. | O-CRS-JUR | primary |
| O6-77 | The circle table names only the 16 pre-June-2026 zones, plus Konkan and Metro Kolkata. Which circle covers SCoR is not stated. | O-CRS-JUR | UNCONFIRMED |
| O6-78 | Current Chief Commissioner: Wikipedia gives Janak Kumar Garg "as of 2023". No newer confirmation found. | O-WIKI-CRS | UNCONFIRMED |

### O-F · Railway Protection Force

| ID | Claim | Source | Conf |
|---|---|---|---|
| O6-80 | The RPF Act was enacted on 29 Aug 1957, renaming the Railway Security Force. | O-RPF-HIST | secondary |
| O6-81 | Act No. 60 of 1985 (20 Sep 1985) constituted the RPF as an armed force of the Union. Act No. 52 of 2003 gave it more powers to protect passengers and passenger areas. | O-RPF-HIST | secondary |
| O6-82 | Sanctioned strength 74,830, with 61,869 on roll (11 Mar 2020). | O-PIB-200096 | secondary |
| O6-83 | A Dec 2024 Lok Sabha reply is quoted as "more than 6.31 lakh personnel … Constable to IG", about 8× the 2020 sanctioned strength. The page did not load. | O-LS-3755 | UNCONFIRMED |
| O6-84 | Sonali Mishra became the first woman DG on 1 Aug 2025, appointed until her superannuation on 31 Oct 2026. | O-RPF-DG | secondary |
| O6-85 | Her successor: one Wikipedia infobox names Jitendra Kumar. | O-RPF-DG | UNCONFIRMED |
| O6-86 | Zonal railways are headed by General Managers who report to the Railway Board. The same sentence counts "18 administrative zones (17 operational)", which this page does not take (O6-20 to O6-22). | O-WP-RLYBOARD | secondary |
| O6-87 | In Feb 2025 the Cabinet approved South Coast Railway: the truncated Waltair kept as Visakhapatnam division, and Rayagada a new East Coast Railway division. Seen in search results only; the release returned 403. | `data/zones.js` PIB-2100854 | secondary |

---

## Every railway body (`OG-*`, `OM-*`)

Written 2026-11-23 for `PLAN-coverage.md` slice B3 by two sonnet research
agents, merged by me. I re-opened rows at their downloads: DMRC's 50:50
ownership and its 394.25 km (OM-001, OM-002), KMRL's "50–50 joint venture"
(OM-008), CMRL's incorporation as an SPV (OM-006), NHSRCL's joint-sector SPV
(OM-034); and Wagon India, NRTU Foundation, IRCTC Payments, Hassan Mangalore,
the Railway Sports Promotion Board, Masakani and SAIL RITES in CAG's annexure
(OG-035 to OG-061), and the PIB line "There are 21 RRBs in the country"
(OG-089). All matched. OG-123 to OG-131 are mine, read in CAG Report 3 of 2026.

**These rows have nine or ten columns, not four.** `Conf` covers the identity
facts of a row; a weaker fact inside the status cell carries its own `[S]`
(secondary) or `[U]` (unconfirmed) marker, and the every-body table prints those
markers as tags. The operator agent's source ids began `OP-`, which this ledger
uses for operations rows, so they were renamed `OM-` on merge.

### OG · Bodies that belong to or answer to the Ministry of Railways

Read on 2026-11-23 (IST). Written by the orgs-ledger subagent. No project file outside this ledger was edited.

**Method.** I fetched pages with `obscura fetch --dump text`, downloaded PDFs and PIB pages with `curl` into a session scratch folder and extracted them with `pdftotext -layout` (the CAG annexure I also viewed as a page image to read the table cells). WebSearch found pages; a search snippet alone never makes a `primary` or `secondary` row.

**How to read a row.** `Conf` applies to the identity facts in the row: name, parent, what it does, HQ or city. A fact in the `Founded / status` cell that is weaker than `Conf` carries its own tag: `[P]` primary, `[S]` secondary, `[U]` unconfirmed. Print only `[P]` facts in a cell unless you also print the weaker tag. "not stated" means the document I read does not say; it is not a claim that the thing is unknown.

**Which sources refused or failed** (full detail in `## Sources`): `indianrailways.gov.in` (HTTP 403 "nginx" on `view_section.jsp`; HTTP 404 "Site Under Construction" on every `/railwayboard/uploads/...` PDF; navigation timeout on the home page); `rrbcdg.gov.in` (TLS handshake failure in obscura, certificate-name mismatch in WebFetch; I did not bypass the certificate check: a curl attempt with verification off was blocked by the permission system); every institute site (`iricen`, `iriset`, `irimee`, `irieen`, `iritm`, `irifm`, `.indianrailways.gov.in`), `gsv.ac.in`, `rlda`, `cofmow`, `mrvc`, `nair`, `bcl`, `rpf`, `rct` subdomains (DNS failure, timeout or handshake failure); `rites.com`, `railtelindia.com`, `concorindia.co.in`, `irfc.co.in` (handshake failure or timeout); `eparlib.nic.in` (DNS failure), `eparlib.sansad.in` and `rsdebate.nic.in` (empty or redirected to a JavaScript shell); PIB served 200 to `curl` for the four releases cited below.

### Sources

| ID | Document | Status |
|---|---|---|
| `OG-CAG26` | CAG, *Union Government, Ministry of Railways, Report No. 3 of 2026 (Railway Finances)*, year ended March 2024, digitally signed 2026-04-24. `https://cag.gov.in/webroot/uploads/download_audit_report/2026/Rly-3-of-2026-Eng-06a7d835f8827a5.33414865.pdf` | read: Chapter 3 (pp. 61-62) and Annexure 3.1 (pp. 88-89, viewed as image) |
| `OG-AR1920` | Ministry of Railways (Railway Board), Directorate of Statistics and Economics, *Indian Railways Annual Report & Accounts 2019-20 (with highlights of 2020-21)*, 179 pages; General Managers list is "As on 1st January, 2021". Read from a mirror: `https://assets-global.website-files.com/5d70c9269b8d7bd25d8b1696/6406eae7a095b56be697ec50_RFGR3GqUFCX0k3kXkI5T-95hc-Wdfj1V6hsj2MwMiwY.pdf` | read: organisation chart p. 2, apex management p. 3, production p. 56-57, "Undertakings and other Organizations" pp. 111-133. Mirror host, not the Board's own server |
| `OG-AR2021ORG` | Same series, *Annual Report & Accounts 2020-21*, p. 2 "Organization structure of Indian Railways". Mirror: `https://www.hrmsfci.in/aps/Movement/xiii-Administrative%20Set%20up%20of%20Railways.pdf` | read: one page. Mirror host |
| `OG-RCT-OFF` | Railway Claims Tribunal, "Organisation & objective of RCT" and bench table. `https://claims.indianrail.gov.in/rct/rlyclaims_tribunal.htm` | read (HTTP 200, 143 KB). Page is undated; it prints "Orissa" and "Utranchal", so it is old |
| `OG-PIB-RRB` | PIB, Ministry of Railways, "Frequently Asked Questions (FAQs) on Recruitment Process", 27 Jan 2022, PRID 1793028. `https://pib.gov.in/PressReleasePage.aspx?PRID=1793028` | read |
| `OG-PIB-PU` | PIB, "Production Units of Indian Railways on fast track to achieve record production in 2022-23", 6 Sep 2022, PRID 1857144 | read |
| `OG-PIB-RPF` | PIB, "Railway Protection Force (RPF) celebrated its 38th Raising Day", 20 Sep 2022, PRID 1860896 | read |
| `OG-PIB-RCT17` | PIB, "Steps for Timely Payment of Compensation to Railway Accident Victims", 22 Dec 2017, PRID 1513843 | read |
| `OG-NHSRCL` | NHSRCL home page "About NHSRCL". `https://www.nhsrcl.in/` | read (curl 200) |
| `OG-RVNL` | RVNL home page. `https://rvnl.org/` | read (obscura; most API calls failed, the "about" text loaded) |
| `OG-IRCON` | IRCON home page. `https://www.ircon.org/` | read (obscura) |
| `OG-SN-COFMOW` | StaffNews reprint of Railway Board letter No. 2021/O&M/18/5/1 (Space COFMOW), 18.10.2022, posted 23 Oct 2022. `https://www.staffnews.in/2022/10/closure-of-central-organisation-for-modernisation-of-workshops.html` | read. Secondary reprint of a primary letter; the Board's own PDF returned 404 |
| `OG-DH-IRSDC` | Deccan Herald, "Railway Board shuts down IRSDC". `https://www.deccanherald.com/india/railway-board-shuts-down-irsdc-1042005.html` | read; the page carries no visible date, text says the order was issued "late on Monday" |
| `OG-CW-IRSDC` | Construction World, "Railway board orders closure of IRSDC after shutting down IROAF". `https://www.constructionworld.in/.../30520` | read |
| `OG-ELETS-NAIR` | Elets eGov, "Ministry of Railways Transfers Assets of NAIR to Gati Shakti Vishwavidyalaya", Dec 2023. `https://egov.eletsonline.com/2023/12/ministry-of-railways-transfers-assets-of-national-academy-of-indian-railways-to-gati-shakti-vishwavidyalaya/` | read |
| `OG-NEWS-KAZ` | ThePrint/PTI, "Rs 282.1 cr spent out of Rs 521.36 to develop railway manufacturing unit at Kazipet", 2 Apr (2025). `https://theprint.in/.../2575622` | read |
| `OG-NEWS-LATUR` | ThePrint/PTI, "PM dedicates to nation plant that will make Vande Bharat trains", 12 Mar 2024. `https://theprint.in/.../1998266` | read |
| `OG-NEWS-SON` | Swarajya, "Sonipat Rail Workshop To Refurbish 250 LHB Coaches A Year", and PSU Connect, "Ramesh Chander inspected Naveenikaran Karkhana, Sonipat project" (inspection 4.12.2021) | read both |
| `OG-WP-LRC` | Wikipedia, "List of railway companies in India" (July 2025 citation banner) | read |
| `OG-WP-MOR` | Wikipedia, "Ministry of Railways (India)" | read |
| `OG-WP-CTI` | Wikipedia, "Centralised Training Institutes of the Indian Railways" ("relies on a single source") | read |
| `OG-WP-INST` | Wikipedia pages: Indian Railways Institute of Civil Engineering (IRICEN), of Electrical Engineering (IRIEEN), of Signal Engineering and Telecommunications (IRISET), of Mechanical and Electrical Engineering (IRIMEE); National Academy of Indian Railways; Gati Shakti Vishwavidyalaya | read; no Wikipedia article exists for IRITM, IRIFM or Jagjivan Ram RPF Academy (the fetch returned the "does not exist" stub) |
| `OG-WP-PU` | Wikipedia pages: Electric Locomotive Factory, Madhepura; Diesel Locomotive Factory, Marhowrah | read (Madhepura read through WebFetch, Marhowrah through obscura) |
| `OG-WP-OTH` | Wikipedia pages: Central Organisation for Railway Electrification; Central Organisation for Modernisation of Workshops; Rail Land Development Authority; Centre for Railway Information Systems; Indian Railway Stations Development Corporation; Rail Vikas Nigam; Railway Protection Force; Government Railway Police; Railway Recruitment Control Board | read (leads and the lines cited) |
| `OG-WS-*` | WebSearch result summaries: `OG-WS-RPSF` (RPSF origin), `OG-WS-RRT` (Rates Tribunal), `OG-WS-RRC` (Recruitment Cells), `OG-WS-CAMTECH`, `OG-WS-MTP`, `OG-WS-GSV` (Rajya Sabha reply of 8 Dec 2023), `OG-WS-RCT` (other bench counts), `OG-WS-IRITM` (Railway Board circular RBE 19/2024 distribution list) | search excerpt only. I did not open the underlying documents; the Rajya Sabha PDF URL returned an HTML shell, not the answer |
| `OG-REFUSED` | `indianrailways.gov.in/railwayboard/view_section.jsp?lang=0&id=0,1,304` and `...id=0,1,2` | did not open: HTTP 403 Forbidden (nginx). All `/railwayboard/uploads/...` PDFs I tried: HTTP 404 "Site Under Construction" |

### G1. Attached and subordinate offices, and autonomous bodies

I found no Railway Board list of "attached and subordinate offices" (see `## Not found`). These rows come from the Board's own organisation chart ("Other units" and "CPSE/Corp & autonomous bodies" columns) and the Annual Report text.

| ID | Name | Abbrev | What it does (one line) | Parent / owner | HQ or city | Founded / status | Source | Conf |
|---|---|---|---|---|---|---|---|---|
| OG-001 | Central Organization for Railway Electrification | CORE | Carries out railway electrification works; headed by a General Manager listed under "Other units" | Ministry of Railways (Railway Board) | Allahabad (as printed in AR chart; now Prayagraj) | [S] 1979 (Wikipedia). [U] a 2021 press snippet says 1971 and that the office "to close down soon"; not opened | OG-AR1920 p. 2, p. 3; OG-WP-OTH | primary |
| OG-002 | Central Organisation for Modernisation of Workshops | COFMOW | Bought machines and plant for production units and workshops: "over 23,644 machines valued at Rs 7,018.39 crore" | Ministry of Railways (Railway Board); headed by a Chief Administrative Officer (Railways) | Tilak Bridge, New Delhi (as addressed in the Board letter) | [S] Board letter dated 18.10.2022 closes it "with effect from 01.12.2022" (reprint). [U] later letter fixes 31.03.2023 for finishing closure work (search excerpt). Founded [S] 1979 per Wikipedia; [U] 1978 per an audit-report snippet | OG-AR1920 (machines figure); OG-SN-COFMOW; OG-WP-OTH | primary |
| OG-003 | Centre for Railway Information Systems | CRIS | IT arm of Indian Railways: designs and runs centralised IT systems (PRS, UTS, NTES) | "An Autonomous Organization of the Ministry of Railways" | New Delhi; regional offices Delhi, Kolkata, Mumbai, Secunderabad, Chennai | [P] inception 1986 | OG-AR1920 pp. 111, 116 | primary |
| OG-004 | Rail Land Development Authority | RLDA | Develops vacant railway land for commercial use to earn non-tariff revenue | Ministry of Railways; "a statutory Authority ... set-up by an Amendment to the Railways Act, 1989" | not stated | [P] constituted by Extraordinary Gazette Notification dated 31.10.2006, amended 05.01.2007; rules notified 04.01.2007 | OG-AR1920 pp. 111, 129 | primary |
| OG-005 | Indian Railway Organization for Alternate Fuels | IROAF | Alternate-fuel work (printed in the AR chart under "Other units"; fitted solar coaches at ICF) | Ministry of Railways (Railway Board) | not stated | [P] listed in the 2019-20 chart. [S] closed 7 Sep 2021 (Deccan Herald and Construction World both say IRSDC was "the second organisation" shut after IROAF) | OG-AR1920 pp. 2, 74; OG-DH-IRSDC; OG-CW-IRSDC | primary |
| OG-006 | North East Frontier Railway (Construction) | NF Railway (Construction) | Construction organisation, headed by a General Manager, listed under "Other units" (not a zone) | Ministry of Railways (Railway Board) | Guwahati | [P] listed in 2019-20 and 2020-21 charts | OG-AR1920 pp. 2, 3; OG-AR2021ORG | primary |
| OG-007 | Metropolitan Transport Project (Railways) | MTP | Only a financial note names it ("Rs 15,143.21 crore of Metropolitan Transport Projects (Railways)" inside capital-at-charge). I found no document that describes it | Ministry of Railways (per the note) | not stated; Wikipedia-derived snippet says Kolkata | [U] a search snippet says it was set up in 1969 for Kolkata and sits under Indian Railways | OG-AR1920 p. 156-ff note; OG-WS-MTP | unconfirmed |
| OG-008 | Centre for Advanced Maintenance Technology | CAMTECH | Maintenance-technology centre at Gwalior | Unclear: a snippet says it began as an attached office of Railway Board; another places it under Jhansi Division, North Central Railway | Gwalior (Maharajpur) | [U] began functioning 1991 per a Board document snippet; I did not open it | OG-WS-CAMTECH | unconfirmed |
| OG-009 | Indian Railway Welfare Organisation | IRWO | Listed by Wikipedia under "Society" in the Ministry page | Ministry of Railways | not stated | [U] name only | OG-WP-MOR | secondary |
| OG-010 | Passenger Amenities Committee | PAC | Name appears only in the Wikipedia Indian Railways navigation box | not stated | not stated | [U] name only; no body page opened | OG-WP-CTI (navbox) | unconfirmed |
| OG-011 | Railway Board's list of attached and subordinate offices | | The list the brief asked for | | | UNSOURCED: looked at `indianrailways.gov.in/railwayboard/view_section.jsp` (HTTP 403); not located in the 2019-20 Annual Report text I read | OG-REFUSED | UNSOURCED |

RDSO sits in the same chart as "DG & ex-officio GM RDSO, Lucknow" under "Other units" (OG-AR1920 p. 2); the page already has RDSO.

### G2. Centralised training institutes and the university

| ID | Name | Abbrev | What it does (one line) | Parent / owner | HQ or city | Founded / status | Source | Conf |
|---|---|---|---|---|---|---|---|---|
| OG-012 | National Academy of Indian Railways | NAIR | Apex officer-training institute; "Director General, National Academy of Indian Railways, Vadodara" is listed under "Other units" | Ministry of Railways (Railway Board) | Vadodara | [S] formerly Railway Staff College; established 1952 (Elets) versus 1930 (Wikipedia infobox). [S] Board directed NAIR in Dec 2023 to transfer campus infrastructure to GSV and to seek the GSV Vice-Chancellor's permission for approved programmes. [U] a Dec 2023 Rajya Sabha reply says no plan to shift NAIR from Vadodara (search excerpt) | OG-AR1920 pp. 2, 3; OG-ELETS-NAIR; OG-WP-INST; OG-WS-GSV | primary |
| OG-013 | Indian Railways Institute of Civil Engineering | IRICEN | Trains Indian Railway Service of Engineers (civil) officers | Indian Railways (Ministry of Railways) | Pune | [S] Wikipedia infobox "Established 1988"; text says it began in 1959 as the Permanent Way Training School | OG-WP-INST | secondary |
| OG-014 | Indian Railways Institute of Mechanical and Electrical Engineering | IRIMEE | Trains mechanical-engineering officers (IRSME) | Indian Railways | Jamalpur, Bihar | [S] founded 1888 as a technical school; made a Centralised Training Institute from 1 Apr 1974 | OG-WP-INST | secondary |
| OG-015 | Indian Railways Institute of Electrical Engineering | IRIEEN | Trains Indian Railway Service of Electrical Engineers (IRSEE) probationers | Indian Railways (founder: Ministry of Railways) | Nashik (Nasik) | [S] established 1988 | OG-WP-INST | secondary |
| OG-016 | Indian Railways Institute of Signal Engineering and Telecommunications | IRISET | Trains supervisors and officers in signalling and telecommunications | Ministry of Railways | Secunderabad | [S] established 1958 (Wikipedia). [U] other sites say 1957 | OG-WP-INST | secondary |
| OG-017 | Indian Railways Institute of Transport Management | IRITM | Trains Indian Railway Traffic Service officers | Indian Railways | Lucknow | [S] city and cadre from the IRIEEN Wikipedia page; [U] also in a 2024 Board circular distribution list (search excerpt) | OG-WP-INST; OG-WS-IRITM | secondary |
| OG-018 | Indian Railways Institute of Financial Management | IRIFM | Training for the Accounts Service (Wikipedia CTI page prints no city) | Indian Railways | Secunderabad (only from a search snippet of the Board circular's address list; I could not open `irifm.indianrailways.gov.in`) | [U] no founding date found | OG-WP-CTI; OG-WS-IRITM | unconfirmed |
| OG-019 | Jag Jeewan Ram RPF Academy (printed this way; also "Jagjivan Ram RPF Academy") | JRRPF Academy | "the Centralized Training Institute of RPF" | Railway Protection Force, Ministry of Railways | Lucknow | [P] a 38th Raising Day parade held there on 20 Sep 2022 | OG-PIB-RPF | primary |
| OG-020 | Indian Railways Track Machine Training Centre | IRTMTC | Listed as a constituent institute; Wikipedia prints no city or discipline text | Indian Railways | not stated | [U] name only | OG-WP-CTI | unconfirmed |
| OG-021 | Centralized Training Academy of Railways Accounts | C-TARA | Financial and managerial training for the accounts department; Wikipedia lists two: Vadodara and Secunderabad | Indian Railways | Vadodara and Secunderabad | [U] single-source page | OG-WP-CTI | secondary |
| OG-022 | Gati Shakti Vishwavidyalaya | GSV | Central university for transport and logistics; "operates under the Ministry of Railways" | Ministry of Railways | Vadodara (Lalbaug, Manjalpur) | [S] established August 2022 by an Act of Parliament; [S] earlier the National Rail and Transportation Institute, converted by the Central Universities (Amendment) Act 2022 (search excerpt, not opened); [U] a Rajya Sabha reply (Dec 2023) said central university from 6 Dec 2022 | OG-WP-INST; OG-WS-GSV | secondary |
| OG-023 | National Rail and Transportation Institute | NRTI | Deemed university; predecessor of GSV, ran from the NAIR campus | Ministry of Railways | Vadodara | [U] defunct as a name once GSV was created | OG-WS-GSV | unconfirmed |

**Was NAIR merged into GSV? No source I opened says so.** The Board ordered the NAIR campus facilities placed under GSV (OG-ELETS-NAIR, Dec 2023) and a Rajya Sabha reply said NAIR stays at Vadodara (search excerpt). NAIR is still the "Other units" entry in the 2019-20 chart; no 2024-26 chart was readable.

### G3. Production units not already on the page

PIB lists eight PUs (ICF, RCF, MCF, CLW, BLW, PLW, RWF, Rail Wheel Plant Bela): all already on the page. AR 2019-20 describes DMW Patiala (now PLW) and DLW Varanasi (now BLW). Rows below are the JV factories and newer plants a source names.

| ID | Name | Abbrev | What it does (one line) | Parent / owner | HQ or city | Founded / status | Source | Conf |
|---|---|---|---|---|---|---|---|---|
| OG-024 | Electric Locomotive Factory, Madhepura | ELF Madhepura | Joint venture to build 800 high-power electric locomotives over 11 years | Alstom SA 74% and Ministry of Railways 26% (Wikipedia infobox; the 26% figure has no citation of its own) | Madhepura, Bihar | [S] manufacturing start 11 Oct 2017 in the same article that also says "ready for production from 2019"; Cabinet approval Jan 2014; contract awarded 9 Nov 2015 | OG-WP-PU | secondary |
| OG-025 | Diesel Locomotive Factory, Marhowrah | DLF Marhowrah | Joint venture to build 1,000 high-power freight diesel locomotives over 10 years | GE Transportation (part of Wabtec) with Indian Railways; "Owners: Wabtec and Ministry of Railways" | Marhowra, Saran district, Bihar | [S] "operated 2019"; Cabinet approval Jan 2014; contract awarded 9 Nov 2015 | OG-WP-PU | secondary |
| OG-026 | Marathwada Rail Coach Factory | MRCF | Coach factory for Vande Bharat train sets, built by RVNL | Rail Vikas Nigam Limited project | Latur, Maharashtra | [S] PM dedicated it on 12 Mar 2024 (PTI). [U] first coach shell 25 Dec 2020 (search excerpt). No opened source calls it a Railway production unit | OG-NEWS-LATUR | secondary |
| OG-027 | Railway Manufacturing Unit, Kazipet | RMU Kazipet | Planned unit "capable of manufacturing and maintaining a variety of modern rolling stocks" | Indian Railways | Kazipet, Telangana | [S] "Rs 282.1 crore spent out of Rs 521.36 crore" (PTI, 2 Apr; year not printed, the story is 2025). Not a coach factory: no source I opened says so | OG-NEWS-KAZ | secondary |
| OG-028 | Rail Coach Naveenikaran Karkhana, Sonipat | | Mid-life rehabilitation and refurbishment of LHB coaches (about 250 a year at first); not new manufacture | Built by Rail Vikas Nigam Limited for Indian Railways | Sonipat (Barhi), Haryana | [S] RVNL-built, inspected as "recently completed" on 4.12.2021; cost Rs 580 crore (Swarajya) versus other figures in search snippets | OG-NEWS-SON | secondary |
| OG-029 | Wheel plant at Sonipat | | The brief named it; no source I opened describes one | | | UNSOURCED: searched "Sonipat wheel manufacturing"; only the refurbishing karkhana above came up | OG-NEWS-SON | UNSOURCED |

### G4. Public sector undertakings, subsidiaries and JVs

Source for rows OG-030 to OG-065 is the CAG list (Annexure 3.1, OG-CAG26 pp. 88-89) unless another source is named. CAG's counts as on 31 Mar 2024: 47 Railway PSEs = 15 Railway Companies + 20 subsidiaries + 5 JVs + 7 SPVs (OG-CAG26 Table 3.1, p. 62); 45 working, 2 non-working (Wagon India, NRTU Foundation). The annexure prints 49 names because it also lists Burn Standard and Bharat Wagon (dissolved 2022). **CAG does not name the parent of a subsidiary**; I write "not stated by CAG" and give a parent only when another source says so. Already on the page: IRCTC, IRFC, IRCON, RVNL, RITES, RailTel, CONCOR, KRCL, MRVC.

| ID | Name | Abbrev | What it does (one line) | Parent / owner | HQ or city | Founded / status | Source | Conf |
|---|---|---|---|---|---|---|---|---|
| OG-030 | Dedicated Freight Corridor Corporation of India Limited | DFCCIL | Plans, builds and operates the dedicated freight corridors: Eastern 1,337 route km, Western 1,504 route km (2019-20 text) | "A Special Purpose Vehicle set up under the administrative control of Ministry of Railways" | not stated | [P] incorporated 30 Oct 2006 under the Companies Act 1956; CAG lists it as a Railway Company (activity "Construction") | OG-AR1920 p. 131; OG-CAG26 p. 88 | primary |
| OG-031 | Braithwaite and Company Limited | BCL / BWEL | Wagon manufacture, structural fabrication, EOT crane retrofitting | Ministry of Railways (CAG: Railway Company, activity "Wagon Building") | not stated | [P] incorporated 1976; "in MOR from 2010" (AR list). The CAG list also prints "Burn" ... see next two rows | OG-AR1920 p. 111; OG-CAG26 p. 88 | primary |
| OG-032 | Burn Standard Company Limited | BSCL | Wagon building | Was a Railway Company | not stated | [P] dissolved and name struck off the Register of Companies w.e.f. 22 September 2022 | OG-CAG26 p. 88 and fn 36 p. 61 | primary |
| OG-033 | Bharat Wagon and Engineering Limited | BWEL | Wagon building | Was a Railway Company | not stated | [P] dissolved and name struck off the Register of Companies w.e.f. 5 July 2022 | OG-CAG26 p. 88 and fn 36 p. 61 | primary |
| OG-034 | Kolkata Metro Rail Corporation | KMRC | Builds metro lines; CAG activity "Construction" | Ministry of Railways (CAG: Railway Company) | Kolkata (not stated in CAG) | [U] formed 2008; MoR 74% and Ministry of Housing and Urban Affairs 26% (search snippet only) | OG-CAG26 p. 88 | primary |
| OG-035 | Wagon India Limited | | Wagon building | Was a Railway Company | not stated | [P] "under winding up" (annexure); CAG footnote 38: "ceased its operations"; counted as non-working | OG-CAG26 pp. 62, 88 | primary |
| OG-036 | NRTU Foundation | NRTU | CAG activity "Others" | Railway Company | not stated | [P] "under liquidation"; footnote 38: "ceased its operations and is under liquidation from January 2024" | OG-CAG26 pp. 62, 88 | primary |
| OG-037 | Railway Sports Promotion Board | RSPB | Promotes sports; "a company registered as 'Company limited by Guarantee' with no share capital" | Ministry of Railways (Railway Company #17) | not stated | [P] working | OG-CAG26 p. 62 fn 37, p. 88 | primary |
| OG-038 | CONCOR Air Limited | | CAG activity "Others" | Subsidiary; parent not stated by CAG | not stated | [P] listed as at 31 Mar 2024 | OG-CAG26 p. 88 | primary |
| OG-039 | Fresh and Healthy Enterprises Limited | | Logistics | Subsidiary; parent not stated by CAG | not stated | [P] listed | OG-CAG26 p. 88 | primary |
| OG-040 | Punjab Logistics Infrastructure Limited | | Logistics | Subsidiary; parent not stated by CAG | not stated | [P] listed | OG-CAG26 p. 88 | primary |
| OG-041 | Sidcul Concor Infra Company Limited | | Logistics | CAG lists it as a Subsidiary. Wikipedia's Ministry page calls it "a JV of SIDCUL and CONCOR" | not stated | [P] listed | OG-CAG26 p. 88; OG-WP-MOR | primary |
| OG-042 | Ircon Gurgaon Rewari Highway Limited | | Construction (highway) | Subsidiary; parent not stated by CAG (name suggests IRCON) | not stated | [P] listed | OG-CAG26 p. 88 | primary |
| OG-043 | Ircon PB Tollway Limited | | Construction | Subsidiary; parent not stated by CAG | not stated | [P] listed | OG-CAG26 p. 88 | primary |
| OG-044 | Ircon Shivpuri Guna Tollway Limited | | Construction | Subsidiary; parent not stated by CAG | not stated | [P] listed | OG-CAG26 p. 88 | primary |
| OG-045 | Ircon Davanagere Haveri Highway Limited | | Construction | Subsidiary; parent not stated by CAG | not stated | [P] listed | OG-CAG26 p. 88 | primary |
| OG-046 | Ircon Vadodra Kim Expressway Limited (spelling as printed) | | Construction | Subsidiary; parent not stated by CAG | not stated | [P] listed | OG-CAG26 p. 88 | primary |
| OG-047 | Ircon Infrastructure & Services Limited | IISL | Construction; AR 2019-20: provides project-management consultancy for the Paletwa-Zorinpui road in Myanmar | "100% owned subsidiary" of IRCON (AR 2019-20) | not stated | [P] listed; declared a dividend in 2023-24 (CAG p. 67) | OG-AR1920 p. 113-114; OG-CAG26 pp. 67, 88 | primary |
| OG-048 | Ircon Ludhiana Rupnagar Highway Limited | | Construction | Subsidiary; parent not stated by CAG | not stated | [P] listed | OG-CAG26 p. 88 | primary |
| OG-049 | Ircon Haridwar Bypass Limited | | Construction | Subsidiary; parent not stated by CAG | not stated | [P] listed | OG-CAG26 p. 88 | primary |
| OG-050 | Ircon Akloli - Shirsad Expressway Limited | | Construction | Subsidiary; parent not stated by CAG | not stated | [P] listed | OG-CAG26 p. 88 | primary |
| OG-051 | Ircon Bhoj Morbe Expressway Limited | | Construction | Subsidiary; parent not stated by CAG | not stated | [P] listed | OG-CAG26 p. 89 | primary |
| OG-052 | Ircon Renewable Power Limited | | Construction | Subsidiary; the Wikipedia Ministry page lists it as "IRCON Renewable Power Limited" | not stated | [P] listed | OG-CAG26 p. 89; OG-WP-MOR | primary |
| OG-053 | HSRC Infra Services Limited | | Construction | Subsidiary; parent not stated by CAG. AR 2019-20 names a different body, "High Speed Rail Corporation of India Ltd. (HSRC)", as a fully owned RVNL subsidiary incorporated July 2012; I cannot tell whether these are one company | not stated | [P] listed | OG-CAG26 p. 89; OG-AR1920 p. 129 | primary |
| OG-054 | RailTel Enterprises Limited | REL | Telecom | "A wholly owned subsidiary company of RailTel Corporation of India ltd." (AR 2019-20) | not stated | [P] listed | OG-AR1920 p. 123; OG-CAG26 p. 89 | primary |
| OG-055 | REMC Limited (erstwhile Railway Energy Management Company Limited) | REMC | Consultancy; declared a dividend in 2023-24 (CAG p. 67) | Subsidiary; parent not stated by CAG | not stated | [P] listed | OG-CAG26 pp. 67, 89 | primary |
| OG-056 | Masakani Paradeep Road Vikas Limited (also printed "Masakani Paradip Railway Company Ltd.") | | Construction | Subsidiary; parent not stated by CAG | not stated | [P] "Incorporated in 2022-23" (CAG ratio table) | OG-CAG26 p. 89 | primary |
| OG-057 | Braithwaite NACOF Solar Project Limited (annexure spelling; footnote prints "Braithwaite NCOF Solar Project Limited") | | CAG activity "Others" | Subsidiary of Braithwaite & Company Limited (CAG footnote 40) | not stated | [P] incorporated 5 January 2023 | OG-CAG26 pp. 62, 89 | primary |
| OG-058 | IRCTC Payments Limited | | Not described | Subsidiary of IRCTC (CAG footnote 40); **not counted** in the 47 | not stated | [P] incorporated February 2024; its financial statements for 31 Mar 2024 were not prepared | OG-CAG26 p. 62 fn 40 | primary |
| OG-059 | Indian Railway Stations Development Corporation Limited | IRSDC | Station redevelopment; CAG lists it as Joint Venture #38, activity "Others" | JV of IRCON and RLDA (AR 2019-20; Rs 100 crore authorised capital); press says RLDA 50%, IRCON 26%, RITES 24% | New Delhi (Wikipedia) | [P] listed in CAG as at 31 Mar 2024. [S] Wikipedia: founded 12 Apr 2012, "Defunct 18 October 2021 ... Dissolved". [S] Deccan Herald and Construction World: Railway Board ordered closure, stations to go to zonal railways. **Sources disagree; see Conflicts** | OG-CAG26 p. 89; OG-AR1920 p. 130; OG-DH-IRSDC; OG-WP-OTH | unconfirmed |
| OG-060 | Surat Integrated Transportation Development Corporation Limited | | CAG activity "Others" | Joint Venture (CAG) | not stated | [P] listed | OG-CAG26 p. 89 | primary |
| OG-061 | SAIL RITES Bengal Wagon Industries Limited (CAG also prints "...Industry Private Limited" on p. 67) | | Wagon building | Joint Venture (CAG) | not stated | [P] listed; declared a dividend in 2023-24 | OG-CAG26 pp. 67, 89 | primary |
| OG-062 | National High Speed Rail Corporation Limited | NHSRCL | Finances, builds, maintains and manages the High Speed Rail corridor | "Special Purpose Vehicle in the joint sector" with equity from the Central Government through Ministry of Railways, the Government of Gujarat and the Government of Maharashtra | not stated in the text I read | [P] incorporated 12 February 2016 under the Companies Act 2013 | OG-NHSRCL; OG-CAG26 p. 89 | primary |
| OG-063 | Maharashtra Rail Infrastructure Development Corporation Limited | | Construction | Joint Venture (CAG) | not stated | [P] listed | OG-CAG26 p. 89 | primary |
| OG-064 | High Speed Rail Corporation of India Limited | HSRC | High-speed rail feasibility studies | "Fully owned subsidiary" of RVNL, incorporated "with the approval of the President of India" | not stated | [P] incorporated July 2012 (AR 2019-20). Not named in CAG's list under that title | OG-AR1920 p. 129 | primary |
| OG-065 | Kinet Railway Solutions Ltd | | SPV to sign a manufacturing-cum-maintenance agreement with the Ministry (Wikipedia, not further dated) | Private company incorporated by RVNL | not stated | [U] not in CAG's list | OG-WP-OTH (RVNL page) | secondary |
| OG-066 | Kyrgyzindustry-RVNL | | Rail, road and other infrastructure in Kyrgyzstan | 50:50 JV of RVNL and Kyrgyzindustry | not stated | [S] RVNL informed SEBI on 10 Dec 2022; not in CAG's list | OG-WP-OTH (RVNL page) | secondary |
| OG-067 | Central Railside Warehouse Company | CRWC | The brief asks whether it merged into RLDA | | | UNSOURCED: Wikipedia has no article (fetch returned the "does not exist" stub); CRWC is absent from the CAG list of 49 names as at 31 Mar 2024; no document I opened mentions a merger | OG-CAG26 p. 88-89 | UNSOURCED |

Status of the other bodies the brief asked about: **Burn Standard and Bharat Wagon are closed** (OG-032, OG-033, dates from CAG); **IRSDC** see OG-059; **BWEL** in the brief means Braithwaite (OG-031), which is a Railway Company and not closed as at 31 Mar 2024.
| OG-123 | Container Corporation of India Limited | CONCOR | Logistics (CAG activity) | Railway Company under the Ministry of Railways (CAG) | not stated | [P] listed on the stock exchanges since May 1997 | OG-CAG26 §3.3.3.3 (PDF p89), Annexure 3.1; read by me 2026-11-23 | primary |
| OG-124 | RITES Limited | RITES | Consultancy (CAG activity) | Railway Company under the Ministry of Railways (CAG) | not stated | [P] listed since July 2018 | OG-CAG26 §3.3.3.3 (PDF p89), Annexure 3.1; read by me 2026-11-23 | primary |
| OG-125 | IRCON International Limited | IRCON | Construction (CAG activity) | Railway Company under the Ministry of Railways (CAG) | not stated | [P] listed since September 2018 | OG-CAG26 §3.3.3.3 (PDF p89), Annexure 3.1; read by me 2026-11-23 | primary |
| OG-126 | Rail Vikas Nigam Limited | RVNL | Construction (CAG activity) | Railway Company under the Ministry of Railways (CAG) | not stated | [P] listed since April 2019 | OG-CAG26 §3.3.3.3 (PDF p89), Annexure 3.1; read by me 2026-11-23 | primary |
| OG-127 | Indian Railway Catering and Tourism Corporation Limited | IRCTC | Catering, hospitality and tourism (CAG activity) | Railway Company under the Ministry of Railways (CAG) | not stated | [P] listed since October 2019 | OG-CAG26 §3.3.3.3 (PDF p89), Annexure 3.1; read by me 2026-11-23 | primary |
| OG-128 | RailTel Corporation of India Limited | RailTel | Communication and network (CAG activity) | Railway Company under the Ministry of Railways (CAG) | not stated | [P] listed since February 2021 | OG-CAG26 §3.3.3.3 (PDF p89), Annexure 3.1; read by me 2026-11-23 | primary |
| OG-129 | Indian Railway Finance Corporation Limited | IRFC | Financing (CAG activity); funds the railway's assets since its inception in 1987 | Railway Company under the Ministry of Railways (CAG) | not stated | [P] listed since January 2021 | OG-CAG26 §3.3.3.3 (PDF p89), Annexure 3.1; read by me 2026-11-23 | primary |
| OG-130 | Konkan Railway Corporation Limited | KRCL | Runs the Konkan line; a Railway Company in CAG's list | Ministry of Railways (CAG) | Navi Mumbai (data/zones.js, secondary) | [P] in CAG's list as at 31 Mar 2024 | OG-CAG26 §3.3.3.3 (PDF p89), Annexure 3.1; read by me 2026-11-23 | primary |
| OG-131 | Mumbai Railway Vikas Corporation Limited | MRVC | A Railway Company in CAG's list | Ministry of Railways (CAG) | not stated | [P] in CAG's list as at 31 Mar 2024 | OG-CAG26 §3.3.3.3 (PDF p89), Annexure 3.1; read by me 2026-11-23 | primary |

### G5. Statutory and quasi-judicial bodies, recruitment, protection

**Railway Claims Tribunal.** Official page: set up under the Railway Claims Tribunal Act, 1987, "which came into force from 8th November 1989. The Tribunal has 21 benches at 18 major cities". The table below follows the page's own list of 18 bench headquarters; the bracketed number after Kolkata (3) and New Delhi (2) is the bench count the page prints, and 16 + 3 + 2 = 21.

| ID | Name | Abbrev | What it does (one line) | Parent / owner | HQ or city | Founded / status | Source | Conf |
|---|---|---|---|---|---|---|---|---|
| OG-068 | Railway Claims Tribunal | RCT | Decides claims for rail accident and untoward-incident compensation, and for lost, damaged or undelivered goods, and refunds; claimant may file at the bench covering residence, ticket purchase, accident place or destination; circuit benches sit where pendency is high | Statutory tribunal under the Railway Claims Tribunal Act 1987 (Ministry of Railways pages carry it) | 21 benches at 18 cities (official page); New Delhi postal address 13/15 Mall Road | [P] Act in force 8 Nov 1989. Bench count differs by source; see Conflicts | OG-RCT-OFF; OG-PIB-RCT17 | primary |
| OG-069 | RCT bench: Ahmedabad | | Jurisdiction: Gujarat, Union Territory of Diu | RCT | Ahmedabad | [P] 1 bench | OG-RCT-OFF | primary |
| OG-070 | RCT bench: Bangalore | | Karnataka | RCT | Bangalore | [P] 1 bench | OG-RCT-OFF | primary |
| OG-071 | RCT bench: Bhopal | | Madhya Pradesh | RCT | Bhopal | [P] 1 bench | OG-RCT-OFF | primary |
| OG-072 | RCT bench: Bhubaneswar | | "Orissa" (as printed) | RCT | Bhubaneswar | [P] 1 bench | OG-RCT-OFF | primary |
| OG-073 | RCT bench: Mumbai | | Districts of Mumbai, Thane, Raigad, Pune, Nasik, Ahmednagar, Satara, Ratnagiri, Sindhudurg, Kolhapur, Sangli, Solapur, Dhule, Aurangabad, Beed; Dadra, Daman and Nagar Haveli; Goa | RCT | Mumbai | [P] 1 bench | OG-RCT-OFF | primary |
| OG-074 | RCT bench: Nagpur | | All Maharashtra districts except those under Mumbai | RCT | Nagpur | [P] 1 bench | OG-RCT-OFF | primary |
| OG-075 | RCT bench: Chandigarh | | Punjab, Haryana, Himachal Pradesh, Jammu and Kashmir, Union Territory of Chandigarh | RCT | Chandigarh | [P] 1 bench | OG-RCT-OFF | primary |
| OG-076 | RCT bench: Kolkata | | West Bengal, Andaman and Nicobar Islands | RCT | Kolkata (2, Esplanade East) | [P] 3 benches | OG-RCT-OFF | primary |
| OG-077 | RCT bench: Guwahati | | Assam, Sikkim, Mizoram, Arunachal Pradesh, Tripura, Manipur, Meghalaya, Nagaland | RCT | Guwahati | [P] 1 bench | OG-RCT-OFF | primary |
| OG-078 | RCT bench: Ernakulam | | Kerala, Lakshadweep | RCT | Ernakulam (Cochin) | [P] 1 bench | OG-RCT-OFF | primary |
| OG-079 | RCT bench: Gorakhpur | | 15 Uttar Pradesh districts incl. Gorakhpur, Deoria, Ballia, Varanasi | RCT | Gorakhpur | [P] 1 bench | OG-RCT-OFF | primary |
| OG-080 | RCT bench: Lucknow | | Uttar Pradesh and "Utranchal" (as printed) except the Gorakhpur and Ghaziabad districts | RCT | Lucknow | [P] 1 bench | OG-RCT-OFF | primary |
| OG-081 | RCT bench: Jaipur | | Rajasthan | RCT | Jaipur | [P] 1 bench | OG-RCT-OFF | primary |
| OG-082 | RCT bench: New Delhi | | Union Territory of Delhi | RCT | New Delhi | [P] 2 benches | OG-RCT-OFF | primary |
| OG-083 | RCT bench: Patna | | Bihar | RCT | Patna | [P] 1 bench | OG-RCT-OFF | primary |
| OG-084 | RCT bench: Chennai | | Tamil Nadu, Pondicherry | RCT | Chennai | [P] 1 bench | OG-RCT-OFF | primary |
| OG-085 | RCT bench: Secunderabad | | "Andhra Pradesh" (as printed; the page predates the 2014 split) | RCT | Secunderabad | [P] 1 bench | OG-RCT-OFF | primary |
| OG-086 | RCT bench: Ghaziabad | | Agra, Bulandshahar, Moradabad, Bijnor, Mathura, Ghaziabad, Meerut, Aligarh, Saharanpur; Haridwar and Dehradun | RCT | Ghaziabad | [P] 1 bench | OG-RCT-OFF | primary |
| OG-087 | Railway Rates Tribunal | RRT | Hears rate and fare complaints; "There shall be a Tribunal, to be called the Railway Rates Tribunal" under Railways Act 1989, s. 33 | Statutory tribunal | Chennai (one bench, per a parliamentary-committee snippet that may be dated) | [U] constituted by Central Act 65 of 1948, in force 4 Apr 1949; chairman plus two members. All from search excerpts; I opened no Act text | OG-WS-RRT | unconfirmed |
| OG-088 | Railway Recruitment Control Board | RRCB | Coordinates policy for, and monitors, the Railway Recruitment Boards | Railway Board, Ministry of Railways | Rail Bhavan, New Delhi | [S] formed 27 April 1998 | OG-WP-OTH | secondary |
| OG-089 | Railway Recruitment Boards (the set of 21) | RRBs | "functions under the Ministry of Railways ... primarily responsible for recruiting the group 'C' staff"; each has a Chairman, a Member Secretary, an Assistant Secretary and supporting non-gazetted staff | Ministry of Railways | 21 cities, rows OG-090 to OG-110 | [P] "There are 21 RRBs in the country" (27 Jan 2022) | OG-PIB-RRB | primary |
| OG-090 | RRB Ahmedabad | | One of the 21 boards | RRCB | Ahmedabad | [S] city list is from Wikipedia, which cites rrcb.gov.in; I could not open rrcb.gov.in or `rrbcdg.gov.in/other-rrb.php` | OG-WP-OTH (RRCB) | secondary |
| OG-091 | RRB Ajmer | | One of the 21 boards | RRCB | Ajmer | same as OG-090 | OG-WP-OTH | secondary |
| OG-092 | RRB Prayagraj | | One of the 21 boards (older name Allahabad) | RRCB | Prayagraj | same as OG-090 | OG-WP-OTH | secondary |
| OG-093 | RRB Bangalore | | One of the 21 boards | RRCB | Bangalore | same as OG-090 | OG-WP-OTH | secondary |
| OG-094 | RRB Bhopal | | One of the 21 boards | RRCB | Bhopal | same as OG-090 | OG-WP-OTH | secondary |
| OG-095 | RRB Bhubaneswar | | One of the 21 boards | RRCB | Bhubaneswar | same as OG-090 | OG-WP-OTH | secondary |
| OG-096 | RRB Bilaspur | | One of the 21 boards | RRCB | Bilaspur | same as OG-090 | OG-WP-OTH | secondary |
| OG-097 | RRB Chandigarh | | One of the 21 boards | RRCB | Chandigarh | same as OG-090 | OG-WP-OTH | secondary |
| OG-098 | RRB Chennai | | Recruits for Chennai, Salem and Tiruchirappalli divisions, Southern Railway HQ and ICF Chennai (board's own page: "Railway Recruitment Board (RRB), Madras (now Chennai)") | RRCB | Chennai | [S] list membership as OG-090; the scope text is from `rrbchennai.gov.in/rrcb.htm`, read | OG-WP-OTH; rrbchennai.gov.in | secondary |
| OG-099 | RRB Gorakhpur | | One of the 21 boards | RRCB | Gorakhpur | same as OG-090 | OG-WP-OTH | secondary |
| OG-100 | RRB Guwahati | | One of the 21 boards | RRCB | Guwahati | same as OG-090 | OG-WP-OTH | secondary |
| OG-101 | RRB Jammu and Kashmir (a Oct 2026 PIB snippet writes "Jammu-Srinagar") | | One of the 21 boards | RRCB | Jammu | same as OG-090; name differs by source | OG-WP-OTH | secondary |
| OG-102 | RRB Kolkata | | One of the 21 boards | RRCB | Kolkata | same as OG-090 | OG-WP-OTH | secondary |
| OG-103 | RRB Malda | | One of the 21 boards | RRCB | Malda | same as OG-090 | OG-WP-OTH | secondary |
| OG-104 | RRB Mumbai | | One of the 21 boards | RRCB | Mumbai | same as OG-090 | OG-WP-OTH | secondary |
| OG-105 | RRB Muzaffarpur | | One of the 21 boards | RRCB | Muzaffarpur | same as OG-090 | OG-WP-OTH | secondary |
| OG-106 | RRB Patna | | One of the 21 boards | RRCB | Patna | same as OG-090 | OG-WP-OTH | secondary |
| OG-107 | RRB Ranchi | | One of the 21 boards | RRCB | Ranchi | same as OG-090 | OG-WP-OTH | secondary |
| OG-108 | RRB Secunderabad | | One of the 21 boards | RRCB | Secunderabad | same as OG-090 | OG-WP-OTH | secondary |
| OG-109 | RRB Siliguri | | One of the 21 boards | RRCB | Siliguri | same as OG-090 | OG-WP-OTH | secondary |
| OG-110 | RRB Thiruvananthapuram | | One of the 21 boards | RRCB | Thiruvananthapuram | same as OG-090 | OG-WP-OTH | secondary |
| OG-111 | Railway Recruitment Cells | RRCs | Zone-level bodies that recruit Level-1 (formerly Group D) staff; count unclear: 16 in one snippet, "about 21" in another | Zonal railways | one per zone (snippet) | [U] I opened no RRC page and no PIB release lists them | OG-WS-RRC | unconfirmed |
| OG-112 | Railway Protection Special Force | RPSF | Armed battalions inside the Railway Protection Force; PIB names "3rd Battalion RPSF, Lucknow". Wikipedia's RPF page lists RPSF ranks (Sr. Commandant, DIG, IG RPSF) | Railway Protection Force, Ministry of Railways | battalions in several cities; one at Lucknow [P] | [P] the "3rd Battalion RPSF, Lucknow" exists in 2022. [U] raised 1962-65 (two dates in snippets: renamed RPSF in 1965, or established 1963 with the first battalion at Lumding); [U] "12 battalions", "over 9,000 personnel" (snippet) | OG-PIB-RPF; OG-WP-OTH (RPF); OG-WS-RPSF | primary |
| OG-113 | Government Railway Police | GRP | Law and order, crime prevention and detection on railway premises and in running trains | "Branches of the state police forces"; state governments govern it, the state Home Department oversees it; not under the Ministry of Railways | state-wise | [S] constituting instrument Railways Act 1989; formed 1887 (Wikipedia infobox). The Wikipedia RPF page repeats that GRP "is part of the respective State Police Force" | OG-WP-OTH (GRP, RPF) | secondary |

### G6. Non-government and joint-venture railway companies (SPVs)

Names and the count come from the CAG list (seven SPVs, OG-CAG26 p. 89). Line, length and shareholding come from the RVNL Wikipedia page unless a row says otherwise. The 2019-20 Annual Report names a sixth RVNL SPV, Dighi Port Railway Company, that CAG does not list.

| ID | Name | Abbrev | What it does (one line) | Parent / owner | HQ or city | Founded / status | Source | Conf |
|---|---|---|---|---|---|---|---|---|
| OG-114 | Pipavav Railway Corporation Limited | PRCL | Surendranagar-Rajula-Pipavav Port gauge conversion and new line; has "concessionaire rights to construct, operate and maintain this project line for 33 years"; "the first railway infrastructure project executed through private sector participation" | "flagship Joint Venture Company of Ministry of Railways and Gujarat Pipavav Port Limited"; has "the status of a non-Government Railway Administration enumerated in the Railways Act, 1989" | not stated | [P] incorporation 2001 (AR list); 18 pairs of passenger trains between Surendranagar and Botad in 2019-20; listed by CAG as SPV #48 | OG-AR1920 pp. 111, 127-128; OG-CAG26 p. 89 | primary |
| OG-115 | Kutch Railway Company Limited | KRCL (not Konkan) | Gauge conversion of Palanpur-Gandhidham, 301 km | RVNL owns 50% equity (Wikipedia). AR 2019-20 calls it an RVNL SPV, "fully functional" | not stated | [P] listed by CAG as SPV #46 | OG-CAG26 p. 89; OG-AR1920 p. 128; OG-WP-OTH (RVNL) | primary |
| OG-116 | Bharuch Dahej Railway Company Limited | BDRCL | Gauge conversion Bharuch-Samni-Dahej, 63 km | RVNL largest stakeholder, 35.46% (Wikipedia) | not stated | [P] listed by CAG as SPV #44; fully functional (AR 2019-20) | OG-CAG26 p. 89; OG-AR1920 p. 128; OG-WP-OTH (RVNL) | primary |
| OG-117 | Haridaspur Paradip Railway Company Limited | HPRCL | New line Haridaspur-Paradip Port, 82 km | RVNL largest shareholder, 30% (Wikipedia) | Bhubaneswar (printed in CAG) | [P] listed as SPV #43; [S] commercial route operational 30.07.2020 | OG-CAG26 p. 89; OG-WP-OTH (RVNL) | primary |
| OG-118 | Krishnapatnam Railway Company Limited | KRCL (not Konkan) | New line Obulavaripalli-Krishnapatnam port, 113.2 km | RVNL largest stakeholder, 49.76% (Wikipedia); Wikipedia's Ministry page says JV of RVNL, Sagarmala Development Company, NMDC, Govt of Andhra Pradesh | not stated | [P] listed as SPV #45; [S] complete connectivity June 2019 | OG-CAG26 p. 89; OG-WP-OTH | primary |
| OG-119 | Angul Sukinda Railway Limited | ASRL | New line Angul-Sukinda Road: 102.42 km (RVNL page text) or 98.7 km (same page, project table) | RVNL largest stakeholder, 32.16% (Wikipedia) | not stated | [P] listed as SPV #47. The Wikipedia text says the line was "80% complete"; AR 2019-20 says the first four SPVs are fully functional and ASRL is the fifth | OG-CAG26 p. 89; OG-WP-OTH | primary |
| OG-120 | Hassan Mangalore Rail Development Company Limited | HMRDC | Purpose not found in any document I opened | not stated | not stated | [P] listed as SPV #49 and "Construction" | OG-CAG26 p. 89 | primary |
| OG-121 | Dighi Port Railway Company Limited | | AR 2019-20: one of six RVNL project SPVs, not one of the "first four ... fully functional" | RVNL SPV (AR); the RVNL Wikipedia project table lists "Dighi Port-Roha (33.76 km) New Line" | not stated | [U] absent from CAG's 49 names; status unknown | OG-AR1920 p. 128; OG-WP-OTH | secondary |
| OG-122 | Indian Port Rail Corporation Limited | IPRCL (printed "IRPCL" in Wikipedia) | Rail connectivity to ports, SPV "under the Ministry of Shipping" | RVNL (10% equity, Rs 10 crore) and 12 major ports (AR 2019-20) | not stated | [U] absent from CAG's 49 names, which fits it being a Ministry of Shipping company | OG-AR1920 p. 128; OG-WP-OTH | primary |

### Conflicts

1. **IRSDC: closed or still listed?** Wikipedia: "Defunct 18 October 2021 ... Dissolved". Deccan Herald and Construction World: Railway Board ordered closure (second after IROAF on 7 Sep 2021). CAG Report 3 of 2026 still lists IRSDC as Joint Venture #38 as on 31 March 2024 and counts it in the 47. Wikipedia's "List of railway companies in India" also still lists it under "Current railway companies". I read no Board closure order. Print IRSDC as "closure ordered Oct 2021; CAG still lists it at 31 Mar 2024", or leave it out.
2. **Railway Claims Tribunal bench count.** Official RCT page: 21 benches at 18 cities (undated page). Search snippets: 21 in a March 2015 Lok Sabha reply; 23 in a December 2024 Rajya Sabha reply; "20" in a ThePrint report; a 2025 High Court notice says "23 regional Benches at 21 locations". I opened none of those four.
3. **NAIR founding.** Elets: established 1952. Wikipedia infobox: 1930. NAIR "merged into GSV": no source says so; see OG-012.
4. **IRICEN dates.** Wikipedia infobox "Established 1988"; same page text says it began in 1959. Also IRISET 1958 (Wikipedia) versus 1957 (snippets).
5. **Kutch and Krishnapatnam share the abbreviation "KRCL" with Konkan Railway Corporation.** Print full names for the SPVs.
6. **Braithwaite spelling inside CAG:** annexure "Braithwaite NACOF Solar Project Limited", footnote 40 "Braithwaite NCOF Solar Project Limited".
7. **HSRC.** AR 2019-20 names "High Speed Rail Corporation of India Ltd." (RVNL fully owned subsidiary, July 2012); CAG names "HSRC Infra Services Limited". One company or two: not established.
8. **Sidcul Concor Infra:** CAG lists it as a CONCOR-group subsidiary; Wikipedia's Ministry page says "a JV of SIDCUL and CONCOR".
9. **SPV count.** AR 2019-20: six RVNL SPVs (Kutch, Krishnapatnam, Bharuch Dahej, Haridaspur Paradip, Angul Sukinda, Dighi Port). CAG (31 Mar 2024): seven SPVs, including Pipavav and Hassan Mangalore, with no Dighi Port.
10. **Angul Sukinda line length** is 102.42 km and 98.7 km in two places on the same Wikipedia page.
11. **Wagon India:** annexure says "under winding up"; footnote 38 says "ceased its operations"; Table 3.1 counts it non-working.
12. **Production-unit chart.** The 2019-20 and 2020-21 charts print the PUs and "Rail Wheel Factory, Yelahanka"; PIB 2022 prints "Rail Wheel Factory (RWF) at Bengaluru". These are the same unit on the page already. The 2019-20 chart also notes "South Coast" as "New Zone approved by the Cabinet. Preparatory work is in process" and prints 17 zones plus it; the 2020-21 chart prints 17 zones. The page already holds 17 zones; I did not research further.
13. **Contradicting what is already on the page: nothing found.** The 2019-20 and 2020-21 charts print 16 numbered zonal railways plus Metro as 17 in 2020-21, and "BCL, BSCL, BWEL" as separate bodies; CAG 2026 (31 Mar 2024) lists BSCL and BWEL as dissolved in 2022. If the page shows BSCL or BWEL as live, it is wrong.

### Not found

- **Railway Board's own list of attached and subordinate offices:** `indianrailways.gov.in` returned 403 on `view_section.jsp` and 404 "Site Under Construction" on every uploaded PDF I tried, including the Annual Report 2022-23 and 2023-24. The 2019-20 and 2020-21 Annual Reports (mirror copies) have an organisation chart but no "attached/subordinate offices" list.
- **Annual Report 2022-23 org tables** (CORE, COFMOW, "other units", autonomous bodies): a search summary says they exist; I could not open the PDF.
- **Indian Railways Year Book:** no copy found.
- **A Railway Board or Ministry list of centralised training institutes with cities:** none opened. Cities come from Wikipedia (secondary) except Lucknow for the RPF academy (PIB).
- **IRITM and IRIFM official pages:** timed out or 403.
- **Full text of the Rajya Sabha reply of 8 Dec 2023 (PQ 262) on NAIR and GSV:** URL returned an HTML shell.
- **Parents of 20 CAG-listed subsidiaries:** not stated by CAG; only IISL, REL, Braithwaite NACOF and (partly) HSRC have a parent named in an opened document.
- **Parts of G4 the brief named with no document:** CRWC (OG-067); RITES subsidiaries (AR says only "through its subsidiary", unnamed); Burn Standard and BWEL after dissolution (nothing further needed).
- **Purpose of Hassan Mangalore Rail Development Company** (OG-120).
- **Railway Recruitment Cells list**, **Railway Rates Tribunal current status**, and **RPSF raising date and battalion count**: only search excerpts.
- **A Sonipat wheel plant** (OG-029): no source.
- **Whether the Metropolitan Transport Project and CAMTECH are attached offices**: no opened document says so.

### OM · Rail operators outside Indian Railways' own zones

**Read:** 2026-11-23 (IST). Wikipedia text below is the live 2026 revision as served that day; revision ids are in the Sources table.
**Scope:** metro, RRTS, high-speed, monorail, tram systems that "Urban rail transit in India" (OM-WP-URT) enumerates, plus Metro Railway Kolkata (flagged as an Indian Railways zone). Suburban rail (Mumbai, Kolkata, Chennai, Delhi, Hyderabad, Pune, Lucknow, K-RIDE), Kochi Water Metro, funicular, ropeway and Metro Neo are left out: the brief names metro, RRTS, high-speed, monorail and tram only. Defunct tram systems (Chennai, Delhi, Mumbai, Kanpur, Nashik, Kochi, Patna, Bhavnagar) and the scrapped Skybus Metro Madgaon are not rows; OM-WP-URT lists them.
**Method:** (1) fetched OM-WP-URT with `obscura fetch --dump text` and as raw wikitext; (2) fetched each system's own Wikipedia article as raw wikitext (`action=raw`), because the rendered fetch hit obscura's 45 s hard timeout on 12 big pages and returned 0 bytes; no `--stealth` was needed for Wikipedia; (3) tried each operator's own site (obscura, then once with `--stealth` for the empties, then WebFetch); (4) downloaded the DMRC Annual Report 2024-25 PDF with curl and read it with `pdftotext`. Downloads sit in `dl-metros/` and were parsed with `python3 -I` scripts kept outside it.
**Conf column covers Owner and Operator.** `primary` = both read on the operator's own site or in its own filed report, at the cited place. Opened / route-km / stations come from OM-WP-URT unless the Source cell names another document; Wikipedia is always `secondary`. WebSearch result summaries are model-written digests, not the page, so they count as snippet only.
**Wikipedia "as of" dates:** the OM-WP-URT systems table is headed "As of 13 November 2026"; the in-development tables "As of 31 July 2026" and "As of 26 February 2026". The operator-site pages carry no "as of" date unless stated.
**Refusals / failures (no row rests on these):** UPMRC upmetrorail.com (Cloudflare 522 via obscura, 403 via WebFetch); Jaipur Metro jaipurmetrorail.in (connection refused); Noida Metro nmrcnoida.com (invalid HTTP header, obscura and WebFetch); NCRTC main domain www.ncrtc.in (DNS failure; ncrtc.in without www opened); Kochi kochimetro.org (connection refused / timeout; corporate.kochimetro.org opened); mtp.indianrailways.gov.in (obscura navigation deadline 30 s; WebFetch opened only the home page; deep pages 404); Kolkata WBTC wbtc.co.in (connection refused); MMRDA mmrda.maharashtra.gov.in (certificate error, empty); L&T Metro ltmetro.com (empty); Patna patnametro.bihar.gov.in via WebFetch (expired certificate; obscura opened it); DMRC delhimetrorail.com (JavaScript app: obscura returned only menu text, no ownership statement). `--stealth` retried once on jmrc, kmrl, kolkata, ltmetro, mmopl, mmrda, ncrtc, nmrc, wbtc, upmrc, dmrc-about: still empty or failing, same causes.

### Sources

| ID | Document | Status |
|---|---|---|
| `OM-WP-URT` | "Urban rail transit in India", Wikipedia, revision 1387117495 (2026-11-22T17:04:18Z), https://en.wikipedia.org/wiki/Urban_rail_transit_in_India | read (rendered text and raw wikitext) |
| `OM-WP-DEL` | "Delhi Metro", Wikipedia, rev 1386638516 (2026-11-19T17:20:07Z), https://en.wikipedia.org/wiki/Delhi_Metro | read (raw wikitext; rendered fetch timed out) |
| `OM-WP-KOL` | "Kolkata Metro", Wikipedia, rev 1386873096 (2026-11-21T03:57:55Z), https://en.wikipedia.org/wiki/Kolkata_Metro | read (rendered and raw) |
| `OM-WP-RMG` | "Rapid Metro Gurgaon", Wikipedia, rev 1385914418 (2026-11-15T23:09:40Z), https://en.wikipedia.org/wiki/Rapid_Metro_Gurgaon | read (raw) |
| `OM-WP-GUR` | "Gurugram Metro", Wikipedia, rev 1386364621 (2026-11-18T03:53:16Z), https://en.wikipedia.org/wiki/Gurugram_Metro | read (rendered and raw) |
| `OM-WP-BLR` | "Namma Metro", Wikipedia, rev 1386904712 (2026-11-21T09:06:54Z), https://en.wikipedia.org/wiki/Namma_Metro | read (raw) |
| `OM-WP-CHE` | "Chennai Metro", Wikipedia, rev 1386359295 (2026-11-18T03:13:57Z), https://en.wikipedia.org/wiki/Chennai_Metro | read (raw) |
| `OM-WP-HYD` | "Hyderabad Metro", Wikipedia, rev 1386360109 (2026-11-18T03:20:38Z), https://en.wikipedia.org/wiki/Hyderabad_Metro | read (raw) |
| `OM-WP-KOC` | "Kochi Metro", Wikipedia, rev 1386360529 (2026-11-18T03:24:14Z), https://en.wikipedia.org/wiki/Kochi_Metro | read (raw) |
| `OM-WP-MUM` | "Mumbai Metro", Wikipedia, rev 1386897850 (2026-11-21T07:49:12Z), https://en.wikipedia.org/wiki/Mumbai_Metro | read (raw) |
| `OM-WP-MON` | "Mumbai Monorail", Wikipedia, rev 1386392078 (2026-11-18T07:14:39Z), https://en.wikipedia.org/wiki/Mumbai_Monorail | read (raw) |
| `OM-WP-PUN` | "Pune Metro", Wikipedia, rev 1387000769 (2026-11-21T22:58:57Z), https://en.wikipedia.org/wiki/Pune_Metro | read (raw) |
| `OM-WP-NAG` | "Nagpur Metro", Wikipedia, rev 1386361645 (2026-11-18T03:33:03Z), https://en.wikipedia.org/wiki/Nagpur_Metro | read (rendered and raw) |
| `OM-WP-AMD` | "Ahmedabad Metro", Wikipedia, rev 1387107975 (2026-11-22T15:57:12Z), https://en.wikipedia.org/wiki/Ahmedabad_Metro | read (raw) |
| `OM-WP-JAI` | "Jaipur Metro", Wikipedia, rev 1386753128 (2026-11-20T09:39:14Z), https://en.wikipedia.org/wiki/Jaipur_Metro | read (rendered and raw) |
| `OM-WP-LKO` | "Lucknow Metro", Wikipedia, rev 1386641875 (2026-11-19T17:45:16Z), https://en.wikipedia.org/wiki/Lucknow_Metro | read (rendered and raw) |
| `OM-WP-KNP` | "Kanpur Metro", Wikipedia, rev 1386360876 (2026-11-18T03:26:59Z), https://en.wikipedia.org/wiki/Kanpur_Metro | read (rendered and raw) |
| `OM-WP-AGR` | "Agra Metro", Wikipedia, rev 1386362510 (2026-11-18T03:39:50Z), https://en.wikipedia.org/wiki/Agra_Metro | read (raw) |
| `OM-WP-BHO` | "Bhoj Metro", Wikipedia, rev 1386361448 (2026-11-18T03:31:17Z), https://en.wikipedia.org/wiki/Bhoj_Metro (redirect target of "Bhopal Metro") | read (raw) |
| `OM-WP-IND` | "Indore Metro", Wikipedia, rev 1386361519 (2026-11-18T03:31:57Z), https://en.wikipedia.org/wiki/Indore_Metro | read (rendered and raw) |
| `OM-WP-PAT` | "Patna Metro", Wikipedia, rev 1386819448 (2026-11-20T20:16:44Z), https://en.wikipedia.org/wiki/Patna_Metro | read (rendered and raw) |
| `OM-WP-NOI` | "Noida Metro", Wikipedia, rev 1386361991 (2026-11-18T03:36:04Z), https://en.wikipedia.org/wiki/Noida_Metro | read (rendered and raw) |
| `OM-WP-NMM` | "Navi Mumbai Metro", Wikipedia, rev 1386898364 (2026-11-21T07:56:35Z), https://en.wikipedia.org/wiki/Navi_Mumbai_Metro | read (rendered and raw) |
| `OM-WP-MRT` | "Meerut Metro", Wikipedia, rev 1386362683 (2026-11-18T03:40:57Z), https://en.wikipedia.org/wiki/Meerut_Metro | read (rendered and raw) |
| `OM-WP-RRT` | "Delhi–Meerut Regional Rapid Transit System", Wikipedia, rev 1384816874 (2026-11-10T04:44:24Z), https://en.wikipedia.org/wiki/Delhi%E2%80%93Meerut_Regional_Rapid_Transit_System | read (rendered and raw) |
| `OM-WP-HSR` | "Mumbai–Ahmedabad high-speed rail corridor", Wikipedia, rev 1386834334 (2026-11-20T22:15:57Z), https://en.wikipedia.org/wiki/Mumbai%E2%80%93Ahmedabad_high-speed_rail_corridor | read (rendered and raw) |
| `OM-WP-TRM` | "Trams in Kolkata", Wikipedia, rev 1386871217 (2026-11-21T03:45:51Z), https://en.wikipedia.org/wiki/Trams_in_Kolkata | read (raw) |
| `OM-WP-SUR` | "Surat Metro", Wikipedia, rev 1386361750 (2026-11-18T03:33:58Z), https://en.wikipedia.org/wiki/Surat_Metro | read (rendered and raw) |
| `OM-WP-THN` | "Thane Metro", Wikipedia, rev 1383721427 (2026-11-04T11:22:20Z), https://en.wikipedia.org/wiki/Thane_Metro | read (rendered and raw) |
| `OM-WP-LMS` | "List of metro systems in India", Wikipedia, https://en.wikipedia.org/wiki/List_of_metro_systems_in_India | read: redirect to OM-WP-URT, no separate content |
| `OM-DMRC-AR` | Delhi Metro Rail Corporation Ltd, Annual Report 2024-2025 (English), DMRC, https://backend.delhimetrorail.com/documents/9862/Annual-Report-2024-2025-English.pdf | read (252-page PDF, `pdftotext`; §1.4, §2.1, §3.7, §3.8, §6.5, secretarial audit para 5) |
| `OM-NCRTC` | "Overview", National Capital Region Transport Corporation, https://ncrtc.in/about-us-overview/ (undated page) | read |
| `OM-NHSRCL` | "About NHSRCL" on the home page, National High-Speed Rail Corporation Limited, https://www.nhsrcl.in/ (undated; carries a media brief about 20 November 2026) | read |
| `OM-MAHA` | Home page, Maharashtra Metro Rail Corporation Limited (Maha-Metro), https://www.mahametro.org/ (undated, "© 2026") | read |
| `OM-GMRL` | Home page, Gurugram Metro Rail Limited, https://www.gmrl.org.in/ (undated) | read |
| `OM-CMRL` | "About Us", Chennai Metro Rail Limited, https://chennaimetrorail.org/about-us/ (undated) | read |
| `OM-KMRL` | "about us", Kochi Metro Rail Ltd, https://corporate.kochimetro.org/about-us (undated) | read |
| `OM-MPMRCL` | "About us", Madhya Pradesh Metro Rail Corporation Ltd, https://www.mpmetrorail.com/about-us (undated; text speaks of Bhopal opening "December-2024" as future, so the text predates the 21 Dec 2025 opening) | read |
| `OM-BMRCL` | "About us" (served in Kannada), Bangalore Metro Rail Corporation Limited, https://english.bmrc.co.in/about-us/ (undated) | read |
| `OM-GMRC` | Home page, Gujarat Metro Rail Corporation (GMRC), https://www.gujaratmetrorail.com/ (undated) | read: project-overview counters only, no ownership statement |
| `OM-MTP` | Home page, Metro Railway Kolkata, Indian Railways, https://mtp.indianrailways.gov.in/ ("Last Reviewed 08-06-2026", "Last Updated On 25-09-2026") | read via WebFetch: says only "journey commencing right from 1984"; no zone, length or station figures |
| `OM-CTC` | "History", Calcutta Tramways Company, http://calcuttatramways.com/history/ (undated) | read |
| `OM-MMOPL` | Home page, Mumbai Metro One (Reliance Mumbai Metro), https://www.reliancemumbaimetro.com/ | read: name, "Versova-Andheri-Ghatkopar", 12 stations; no ownership statement |
| `OM-MMMOCL` | Home page, Maha Mumbai Metro Operation Corporation Ltd, https://www.mmmocl.co.in/ | read (Marathi): company name, MMRDA logo; no ownership statement |
| `OM-MMRCL` | Home page, Mumbai Metro Rail Corporation (Line 3 / Aqua Line), https://mmrcl.com/ | read: Aqua Line notices only, no ownership statement |
| `OM-HMRL` | Home page, Hyderabad Metro Rail Limited, https://hmrl.co.in/ | read: HMRL news items (Oct 2026), no ownership statement |
| `OM-PMRCL` | Home page, Patna Metro Rail Corporation Limited, http://patnametro.bihar.gov.in/ | read (obscura): name, two corridors, no ownership statement |
| `OM-THANE` | Home page, thanemetrorail.com/Home | read: "Important Link" list names Government of India, Maharashtra Government, MoUD; no ownership statement |
| `OM-CIDCO` | Home page (Marathi), CIDCO, https://cidco.maharashtra.gov.in/ | read: no Navi Mumbai Metro content |
| `OM-WS-DMRC` | WebSearch digest for DMRC ownership (delhimetrorail.com results) | snippet only: "50:50 joint venture of Government of India and Government of NCT of Delhi; incorporated May 1995" |
| `OM-WS-NHSRCL` | WebSearch digest for NHSRCL ownership (nhsrcl.in results) | snippet only: "50% GoI through Ministry of Railways, 25% Maharashtra, 25% Gujarat; authorised capital Rs 20,000 crore" |
| `OM-WS-MTP` | WebSearch digest for Metro Railway Kolkata (mtp.indianrailways.gov.in results) | snippet only: "on 29 December 2010 Metro Railway was conferred the status of a zonal railway"; "first stretch 24 October 1984, Esplanade–Bhowanipur 3.4 km" |
| `OM-WS-BMRCL` | WebSearch digest for BMRCL | snippet only; confirms JV wording, no 50:50 ratio found |
| `OM-WS-PIB` | WebSearch for PIB / Parliament city list of metros | did not open: results were PIB backgrounders with totals (1,095 km / 26 cities Mar 2026; 1,155 km Jun 2026), no per-system operator list |
| `OM-UPMRC / OM-JMRC / OM-NMRC / OM-WBTC / OM-MMRDA / OM-LTM / OM-KOCHI` | operator sites of UPMRC, JMRC, NMRC, WBTC, MMRDA, L&T Metro, kochimetro.org | did not open: see Refusals in the header |

### Operators

| ID | System | City | Operator (abbrev) | Owner | Opened | Route-km / stations (as of) | Status | Source | Conf |
|---|---|---|---|---|---|---|---|---|---|
| OM-001 | Delhi Metro | Delhi NCR (Delhi, Faridabad, Gurugram, Ghaziabad, Noida, Bahadurgarh, Ballabhgarh) | Delhi Metro Rail Corporation Limited (DMRC) | DMRC is a "Government Company with 50:50 joint venture of State (Government of NCT of Delhi) and Central Government (MoH&UA)"; equity allotted "in equal proportion" to GoI and GNCTD (FY2024-25) | 24 December 2002 (OM-WP-URT table); OM-WP-DEL lead says the first section opened 25 December 2002 — see Conflicts | 374.47 km, 271 stations, 10 lines (OM-WP-URT, as of 13 Nov 2026); under construction 61.93 km. DMRC's own larger count is OM-002 | operational | Owner and operator: OM-DMRC-AR §1.4, secretarial audit para 5. Opened and km: OM-WP-URT, OM-WP-DEL | primary |
| OM-002 | Delhi Metro, DMRC's own network count | Delhi NCR | DMRC | as OM-001 | — | "about 394.25 km with 289 stations (including 29 interchange stations) spread across 12 lines, 18 depots and 2 stabling yards", "as on date" in the FY2024-25 report (year ended 31 Mar 2025; report undated). The figure includes the 29.16 km NMRC Aqua Line and the 12.85 km HMRTC Rapid Metro | operational | OM-DMRC-AR §2.1 and p.1 summary | primary |
| OM-003 | Metro Railway Kolkata ("Kolkata Metro") — an Indian Railways zone | Kolkata metropolitan area | Metro Railway, Kolkata (zone of Indian Railways); OM-WP-KOL infobox operator "Metro Railway, Kolkata" | Indian Railways / Ministry of Railways ("completely owned and funded by the Ministry of Railways"; became the 17th zone on 29 December 2010 per OM-WP-KOL) | 24 October 1984 (OM-WP-URT; OM-MTP says only "1984") | 73.42 km, 58 stations, 5 lines (OM-WP-URT, as of 13 Nov 2026); OM-WP-KOL lead says 55 operational stations; under construction 30.80 km | operational | OM-WP-URT, OM-WP-KOL. OM-MTP opened but gives only the year 1984. Zonal date also in OM-WS-MTP (snippet only) | secondary |
| OM-004 | Kolkata Metro Green Line (East–West Metro) | Kolkata | Kolkata Metro Rail Corporation (KMRC) is named as an owner-operator beside Metro Railway Kolkata | KMRC "formed with 50-50 shares" of GoI (then Ministry of Urban Development) and Government of West Bengal (OM-WP-KOL); the same article says it is now under Indian Railways control — see Conflicts | 13 February 2020 (Green Line, OM-WP-URT line table) | 16.60 km, 12 stations (OM-WP-URT line table, as of 13 Nov 2026) | operational | OM-WP-URT line table; OM-WP-KOL | secondary |
| OM-005 | Namma Metro | Bengaluru | Bangalore Metro Rail Corporation Limited (BMRCL) | Joint venture of Government of India and Government of Karnataka, a special-purpose vehicle (the 50:50 split is not stated in the opened text) | 20 October 2011 | 103.60 km, 4 lines, 91 stations counting interchanges / 88 without (OM-WP-URT table, OM-WP-BLR); OM-BMRCL says services run on "103.6 km" (undated) | operational | Owner and km: OM-BMRCL (Kannada text, first paragraph and km list); opened: OM-WP-URT | primary |
| OM-006 | Chennai Metro | Chennai | Chennai Metro Rail Limited (CMRL) | Joint venture of Government of India and Government of Tamil Nadu "with equal equity holding"; incorporated 03.12.2007 as a Tamil Nadu SPV | 29 June 2015 | 68.74 km, 3 lines, 52 stations (OM-WP-URT table, as of 13 Nov 2026); OM-WP-CHE infobox 68.8 km | operational | Owner, operator, incorporation: OM-CMRL. Opened, km: OM-WP-URT | primary |
| OM-007 | Hyderabad Metro | Hyderabad Metropolitan Region | L&T Metro Rail (Hyderabad) Limited (L&TMRHL), the PPP concessionaire (OM-WP-HYD); the same article says Hyderabad Metro Rail Limited (HMRL) "fully acquired LTMRHL" in April 2026 | Public-private partnership: private concessionaire with a state minority stake per OM-WP-HYD (infobox owner field: "Hyderabad Metro Rail Limited (HMRL)"); no ownership statement on OM-HMRL | 29 November 2017 (OM-WP-URT); OM-WP-HYD says inaugurated 28 November 2017 | 69.20 km, 3 lines, 59 stations (OM-WP-URT, as of 13 Nov 2026); OM-WP-HYD says 57 stations | operational | OM-WP-URT, OM-WP-HYD. OM-HMRL read: HMRL name and Oct 2026 news only | secondary |
| OM-008 | Kochi Metro | Kochi | Kochi Metro Rail Limited (KMRL) | "50–50 joint venture between the Government of India and the Government of Kerala"; incorporated 12 July 2011 | 17 June 2017 | 28.12 km, 1 line, 25 stations (OM-WP-URT, as of 13 Nov 2026) | operational | Owner and incorporation: OM-KMRL. Opened, km: OM-WP-URT | primary |
| OM-009 | Mumbai Metro — Line 1 (Blue Line, Versova–Ghatkopar) | Mumbai | Mumbai Metro One Private Limited (MMOPL) | JV of Reliance Infrastructure (74%) and MMRDA (26%) per OM-WP-MUM; not stated on OM-MMOPL | 8 June 2014 (OM-WP-URT line table) | 11.40 km, 12 stations (OM-WP-URT line table); OM-MMOPL confirms "12 stations", undated | operational | OM-WP-MUM, OM-WP-URT; OM-MMOPL for name and 12 stations | secondary |
| OM-010 | Mumbai Metro — MMRDA-built elevated lines (Yellow 2A/2B, Red 7/9 and others) | Mumbai Metropolitan Region | Maha Mumbai Metro Operation Corporation Ltd (MMMOCL) | Mumbai Metropolitan Region Development Authority (MMRDA) through MMMOCL (OM-WP-MUM infobox) | Yellow Line 2 April 2022 (OM-WP-URT line table); Red Line date not in the extracted table row | System total 91.48 km, 4 lines, 77 stations (OM-WP-URT table, as of 13 Nov 2026) | operational | OM-WP-MUM, OM-WP-URT; OM-MMMOCL confirms the company name only | secondary |
| OM-011 | Mumbai Metro — Line 3 (Aqua Line) | Mumbai | Operation and maintenance: Delhi Metro Rail Corporation under a 10-year contract (+3 years) from Mumbai Metro; owner-agency is Mumbai Metro Rail Corporation Ltd (MMRCL) | MMRCL, "a joint venture between the state government and the Union government" (quoted in OM-WP-MUM, from an MMRDA official) | 5 October 2024 (OM-WP-URT line table; latest extension 8 October 2025) | 33.50 km, 27 stations (OM-WP-URT line table, as of 13 Nov 2026). DMRC's report: line "total length of 33.5 km", "22.03 km with 16 stations is already operational" as on date, FY2024-25 | operational | O&M contract and 33.5 km: OM-DMRC-AR §6.5. MMRCL ownership: OM-WP-MUM. OM-MMRCL read: Aqua Line notices, no ownership text | secondary |
| OM-012 | Mumbai Monorail | Mumbai | MMRDA (OM-WP-MON lead: "operated by the Mumbai Metropolitan Region Development Authority"); OM-WP-MON infobox names MMMOCL — see Conflicts | MMRDA ("Line 1 is owned and operated by the MMRDA") | 2 February 2014 (OM-WP-URT table); OM-WP-MON text says inaugurated 1 February 2014 | 19.53 km, 17 stations (OM-WP-URT monorail table); 19.54 km and 27 stations in the OM-WP-URT summary box; 18 stations in the OM-WP-MON infobox | Wikipedia disagrees: OM-WP-URT calls it "the only operational monorail"; OM-WP-MON says all operations were suspended on 20 September 2025 and "remain suspended as of August 2026" | OM-WP-URT, OM-WP-MON | unconfirmed |
| OM-013 | Pune Metro (Lines 1 and 2) | Pune Metropolitan Region | Maharashtra Metro Rail Corporation Limited (Maha-Metro) | Maha-Metro is "a 50:50 jointly owned company of Government of India and Government of Maharashtra" | 6 March 2022 | 56.30 km, 3 lines, 46 stations (OM-WP-URT table, as of 13 Nov 2026) | operational | Owner: OM-MAHA (Pune Metro listed on the page). Opened, km: OM-WP-URT. Operator = Maha-Metro per OM-WP-PUN infobox | primary |
| OM-014 | Pune Metro Line 3 (Pink Line, Hinjewadi–Shivajinagar) | Pune | Pune IT City Metro Rail Limited (PITCMRL), a Tata Projects–Siemens JV, for PMRDA on a PPP basis (OM-WP-PUN) | PMRDA (Pune Metropolitan Region Development Authority) concession | 3 November 2026 (OM-WP-URT line table, "Pink Line", 23.20 km, 17 stations) | 23.20 km, 17 stations (OM-WP-URT line table). OM-WP-PUN, same revision window, still says Line 3 is "under construction" | Wikipedia disagrees: opened per OM-WP-URT; under construction per OM-WP-PUN | OM-WP-URT, OM-WP-PUN | unconfirmed |
| OM-015 | Nagpur Metro (Majhi Metro) | Nagpur | Maha-Metro | Maha-Metro (50:50 GoI and Government of Maharashtra, as in OM-013) | 8 March 2019 | 38.22 km, 2 lines, 37 stations (OM-WP-URT table, as of 13 Nov 2026); under construction 43.00 km | operational | Owner: OM-MAHA (Nagpur Metro listed on the page). Opened, km: OM-WP-URT, OM-WP-NAG | primary |
| OM-016 | Navi Mumbai Metro | Navi Mumbai | Maha-Metro (OM-WP-NMM infobox operator field) | City and Industrial Development Corporation of Maharashtra (CIDCO): "All the phases of Line 1 will be constructed and funded by CIDCO" (OM-WP-NMM) | 17 November 2023 | 11.10 km, 1 line, 11 stations (OM-WP-URT table, as of 13 Nov 2026) | operational | OM-WP-URT, OM-WP-NMM. OM-CIDCO read: no metro content, so no confirmation | secondary |
| OM-017 | Thane Metro (Integral Ring Metro) | Thane | Maha-Metro assigned as implementing agency (OM-WP-THN); operator not stated | Maharashtra Metro Rail Corporation Limited per OM-WP-THN infobox owner field; OM-THANE lists Government of India / Maharashtra Government / MoUD links only | not open (construction began 2025, planned opening 2029 per OM-WP-URT) | 29.5 km planned/under construction, 22 stations (OM-WP-URT in-development table, as of 31 Jul 2026; OM-WP-THN) | under construction | OM-WP-URT, OM-WP-THN | secondary |
| OM-018 | Ahmedabad Metro | Ahmedabad, Gandhinagar, GIFT City | Gujarat Metro Rail Corporation Limited (GMRC) (OM-WP-AMD infobox) | GMRC (infobox owner); the equity structure is not stated in OM-WP-AMD or on OM-GMRC | 4 March 2019 | 68.23 km, 4 lines, 53 stations (OM-WP-URT table, as of 13 Nov 2026). OM-GMRC counters add to 68.28 km (Phase 1: 40.03 km, 31 stations; Phase 2: 28.25 km, 22 stations), undated | operational | OM-WP-URT, OM-WP-AMD; OM-GMRC for the km and station counters | secondary |
| OM-019 | Surat Metro | Surat | GMRC (implementing agency) | GMRC; financing "planned through equal equity contributions from the central and Gujarat governments" (OM-WP-SUR) | not open; planned 2027 (OM-WP-URT); OM-WP-SUR says completion "expected by December 2026" | 41.93 km under construction (OM-WP-URT in-development table, as of 31 Jul 2026); OM-WP-SUR 40.35 km; 38 stations (OM-GMRC Surat Phase-1 counter "38 Total Stations", undated) | under construction | OM-WP-URT, OM-WP-SUR; OM-GMRC for 38 stations | secondary |
| OM-020 | Jaipur Metro | Jaipur | Jaipur Metro Rail Corporation Ltd (JMRC) | State-owned company ("a state-owned company that operates the Jaipur Metro", created 1 January 2010, OM-WP-JAI) | 3 June 2015 | 11.98 km, 1 line, 11 stations (OM-WP-URT table, as of 13 Nov 2026); line table 11.97 km | operational | OM-WP-URT, OM-WP-JAI (operator site did not open) | secondary |
| OM-021 | Lucknow Metro | Lucknow | Uttar Pradesh Metro Rail Corporation (UPMRC) | UPMRC ("owned and operated by" UPMRC, OM-WP-LKO); the equity structure of UPMRC was not found | 5 September 2017 | 22.90 km, 1 line, 21 stations (OM-WP-URT table, as of 13 Nov 2026) | operational | OM-WP-URT, OM-WP-LKO (UPMRC site did not open) | secondary |
| OM-022 | Kanpur Metro | Kanpur | UPMRC | UPMRC (OM-WP-KNP: "owned and operated by" UPMRC) | 28 December 2021 | 16.00 km, 1 line, 14 stations (OM-WP-URT table, as of 13 Nov 2026) | operational | OM-WP-URT, OM-WP-KNP | secondary |
| OM-023 | Agra Metro | Agra | UPMRC | UPMRC (OM-WP-AGR: "owned and operated by" UPMRC) | 6 March 2024 | 5.20 km, 1 line, 6 stations open (OM-WP-URT table, as of 13 Nov 2026); 24.47 km under construction | operational (first section); rest under construction | OM-WP-URT, OM-WP-AGR | secondary |
| OM-024 | Meerut Metro | Meerut | operator not stated in the sources read (OM-WP-MRT infobox gives only an owner) | National Capital Region Transport Corporation (NCRTC) per OM-WP-MRT infobox | 22 February 2026 | 23.60 km, 1 line, 13 stations (OM-WP-URT table); OM-WP-URT line table and OM-WP-MRT say 12 stations (one under construction) | operational | OM-WP-URT, OM-WP-MRT. OM-NCRTC names only the "Delhi-Ghaziabad-Meerut" corridor | secondary |
| OM-025 | Noida Metro (Aqua Line) | Noida and Greater Noida | Operating arrangement disputed — see Conflicts: Noida Metro Rail Corporation (NMRC) per OM-WP-URT / OM-WP-NOI lead; DMRC "manage[s]" the line per its own report | Noida Metro Rail Corporation Ltd (NMRC), "a state-owned corporation" that "built and owns the system" (OM-WP-NOI) | 25 January 2019 (OM-WP-URT table, OM-WP-NOI); OM-WP-URT summary box says 29 December 2019 | 29.70 km, 1 line, 21 stations (OM-WP-URT table); DMRC's report: "29.16 km long NOIDA-Greater NOIDA metro corridor of NMRC" | operational | OM-WP-URT, OM-WP-NOI. DMRC statement: OM-DMRC-AR §3.7 ("continues to manage ... since 26th January, 2019") | unconfirmed |
| OM-026 | Bhoj Metro (Bhopal Metro) | Bhopal | Madhya Pradesh Metro Rail Corporation Limited (MPMRCL) | "50:50 Joint Venture (JV) between the GoI and GoMP" in August 2019 | 21 December 2025 (priority corridor) | 6.22 km, 1 line, 8 stations (OM-WP-URT table, as of 13 Nov 2026); 21.68 km under construction | operational (priority corridor) | Owner: OM-MPMRCL (names Bhopal and Indore). Opened, km: OM-WP-URT, OM-WP-BHO. Operator = MPMRCL per OM-WP-URT summary box | primary |
| OM-027 | Indore Metro | Indore | MPMRCL | as OM-026 | 31 May 2025 | 17.05 km, 1 line, 16 stations (OM-WP-URT table, as of 13 Nov 2026); line table 18.30 km; summary box 16.21 km | operational | Owner: OM-MPMRCL. Opened, km: OM-WP-URT, OM-WP-IND | primary |
| OM-028 | Patna Metro | Patna | Patna Metro Rail Corporation Limited (PMRCL) per OM-PMRCL and OM-WP-PAT ("owned and operated by the state-run Patna Metro Rail Corporation"); OM-WP-PAT infobox operator field says DMRC | PMRCL, "state-run" (OM-WP-PAT); no ownership text on OM-PMRCL | 6 October 2025 (OM-WP-URT table, OM-WP-PAT); OM-WP-URT summary box says 7 October 2025 | 6.10 km, 1 line, 4 stations (OM-WP-URT table); line table 6.20 km; OM-WP-PAT says "five stations" operational; 31.11 km under construction | operational (first section); rest under construction | OM-WP-URT, OM-WP-PAT, OM-PMRCL (name only) | secondary |
| OM-029 | Rapid Metro Gurugram (Gurugram Metro, existing line) | Gurugram | Delhi Metro Rail Corporation (DMRC) operates and maintains it "on behalf of" HMRTC; the first concessionaire was Rapid Metro Gurgaon Ltd (IL&FS group, OM-WP-RMG) | Haryana Mass Rapid Transport Corporation Limited (HMRTC) and Haryana Shehri Vikas Pradhikaran (HSVP) | 14 November 2013 | 12.85 km (DMRC report); OM-WP-URT table 12.10 km, 1 line, 11 stations (as of 13 Nov 2026) | operational | Operator, owner, 12.85 km: OM-DMRC-AR §3.8: "continues to Operate & Maintain 12.85 km long Rapid Metro, Gurugram since 23rd October, 2019 on behalf of Haryana Mass Rapid Transport Corporation Limited (HMRTC) and Haryana Shehri Vikas Pradhikaran (HSVP)". Opened, stations: OM-WP-URT. Handover to GMRL: see Conflicts | primary |
| OM-030 | Gurugram Metro, Line 2 (Millennium City Centre to Cyber City, spur to Dwarka Expressway) | Gurugram | Gurugram Metro Rail Limited (GMRL) | "a Joint Venture (JV) Company of Government of India (GoI) and Government of Haryana (GoH) ... 50:50 equity contributions" | not open | 28.5 km sanctioned, "27 Elevated Stations and one Depot" (OM-GMRL, undated); OM-WP-URT: 28.50 km under construction | under construction | Owner, length, stations: OM-GMRL | primary |
| OM-031 | Delhi–Meerut RRTS (Namo Bharat; "RapidX") | Delhi, Ghaziabad, Meerut (NCR) | NCRTC is the implementing company; OM-WP-RRT names "DB RRTS Operations India Private Limited" (a Deutsche Bahn subsidiary) as the operator; OM-WP-URT lists NCRTC in its "Operator(s)" column | NCRTC: "a joint venture company of Govt of India and States of Delhi, Haryana, Rajasthan and U.P, under the administrative control of Ministry of Housing and Urban Affairs"; incorporated 21 August 2013 | 20 October 2023 (priority corridor); full corridor 22 February 2026 | 82.15 km, 15 stations (OM-WP-URT regional table, as of 13 Nov 2026); OM-WP-RRT infobox 16 stations | operational | Owner and incorporation: OM-NCRTC. Operator name: OM-WP-RRT (secondary). Km, opened: OM-WP-URT | primary |
| OM-032 | Delhi–Alwar RRTS | Delhi NCR to Alwar | not stated in OM-WP-URT | not stated in OM-WP-URT (NCRTC is the RRTS agency per OM-031; this corridor's owner is not in a document read) | not open; planned opening 2031 | 199 km, 22 stations (OM-WP-URT in-development table, as of 26 Feb 2026) | under construction or planned (the table's legend does not say which) | OM-WP-URT | UNSOURCED |
| OM-033 | Delhi–Panipat RRTS | Delhi NCR to Panipat | not stated in OM-WP-URT | not stated in OM-WP-URT | not open; planned opening 2030 | 103 km, 15 stations (OM-WP-URT, as of 26 Feb 2026) | under construction or planned (legend does not say) | OM-WP-URT | UNSOURCED |
| OM-034 | Mumbai–Ahmedabad High-Speed Rail corridor | Mumbai to Ahmedabad (Maharashtra, Dadra and Nagar Haveli, Gujarat) | National High-Speed Rail Corporation Limited (NHSRCL) | "Special Purpose Vehicle in the joint sector with equity participation by Central Government through Ministry of Railways and two State Governments viz. Government of Gujarat and Government of Maharashtra"; incorporated 12 February 2016. The 50:25:25 split appears only in a search digest (OM-WS-NHSRCL), not on the opened page. OM-WP-HSR calls NHSRCL "a wholly owned subsidiary of Indian Railways" — see Conflicts | not open (NHSRCL media brief: "First Section ... to be Energised on 20 November 2026") | 12 stations (OM-NHSRCL "12 stations on the Bullet Train Corridor"); 508.18 km line length in the OM-WP-HSR infobox, 508.09 km in its text | under construction | Owner, incorporation, 12 stations: OM-NHSRCL. Length: OM-WP-HSR | primary |
| OM-035 | Kolkata Tram (Calcutta Tramways) | Kolkata | West Bengal Transport Corporation (WBTC), after Calcutta Tramways Company (CTC) "was merged with WBTC" (OM-WP-TRM). OM-CTC, the operator-linked site, still presents itself as Calcutta Tramways Company, selling tram and CTC bus tickets | Government of West Bengal (OM-WP-TRM infobox) | 24 February 1873 (OM-CTC: "the first tram which rolled out in the tracks way back in Feb 24th 1873"); OM-WP-URT summary box also 24 Feb 1873; OM-WP-URT table gives the year 1873 | 14 km, 2 lines (OM-WP-URT tram table; "just 14 kilometres of tramline is operational", OM-WP-URT text) | operational (heritage service) | Opened: OM-CTC. Operator and owner: OM-WP-TRM. See Conflicts | secondary |
| OM-036 | Visakhapatnam Metro | Visakhapatnam | not stated in OM-WP-URT | not stated | not open; construction 2026, planned 2029 | 76.9 km planned (OM-WP-URT in-development table, as of 31 Jul 2026) | under construction (construction year given as 2026 in the table) | OM-WP-URT only; operator and owner not searched beyond it | UNSOURCED |
| OM-037 | Vijayawada Metro | Vijayawada | not stated in OM-WP-URT | not stated | not open; construction 2026, planned 2029 | 75 km planned (OM-WP-URT, as of 31 Jul 2026) | under construction (table gives construction year 2026) | OM-WP-URT only; not searched beyond it | UNSOURCED |
| OM-038 | Bhubaneswar Metro | Bhubaneswar | not stated in OM-WP-URT | not stated | not open; construction TBD, planned 2028 | 26.024 km planned (OM-WP-URT, as of 31 Jul 2026) | planned | OM-WP-URT only; not searched beyond it | UNSOURCED |
| OM-039 | Rajkot Metro | Rajkot | not stated in OM-WP-URT | not stated | not open; TBD | 38 km planned (OM-WP-URT, as of 31 Jul 2026) | planned | OM-WP-URT only; not searched beyond it | UNSOURCED |
| OM-040 | Vadodara Metro | Vadodara | not stated in OM-WP-URT | not stated | not open; TBD | 40 km planned (OM-WP-URT, as of 31 Jul 2026) | planned | OM-WP-URT only; not searched beyond it | UNSOURCED |
| OM-041 | Kozhikode Metro | Kozhikode | not stated in OM-WP-URT | not stated | not open; TBD | 44 km planned (OM-WP-URT, as of 31 Jul 2026) | planned | OM-WP-URT only; not searched beyond it | UNSOURCED |
| OM-042 | Thiruvananthapuram Metro | Thiruvananthapuram | not stated in OM-WP-URT | not stated | not open; TBD | 42.1 km planned (OM-WP-URT, as of 31 Jul 2026) | planned | OM-WP-URT only; not searched beyond it | UNSOURCED |
| OM-043 | Coimbatore Metro | Coimbatore | not stated in OM-WP-URT | not stated | not open; TBD | 40 km planned (OM-WP-URT, as of 31 Jul 2026) | planned | OM-WP-URT only; not searched beyond it | UNSOURCED |
| OM-044 | Madurai Metro | Madurai | not stated in OM-WP-URT | not stated | not open; TBD | 32 km planned (OM-WP-URT, as of 31 Jul 2026) | planned | OM-WP-URT only; not searched beyond it | UNSOURCED |
| OM-045 | Prayagraj Metro | Prayagraj | not stated in OM-WP-URT | not stated | not open; TBD | 44 km planned (OM-WP-URT, as of 31 Jul 2026) | planned | OM-WP-URT only; not searched beyond it | UNSOURCED |
| OM-046 | Jammu Metro (light rail) | Jammu | not stated in OM-WP-URT | not stated | not open; TBD | 43.50 km, 2 lines, 40 stations (OM-WP-URT light-rail table, undated) | listed under "Under construction / Planned"; legend does not say which | OM-WP-URT only; not searched beyond it | UNSOURCED |
| OM-047 | Srinagar Metro (light rail) | Srinagar | not stated in OM-WP-URT | not stated | not open; TBD | 25 km, 2 lines, 24 stations (OM-WP-URT light-rail table, undated) | as OM-046 | OM-WP-URT only; not searched beyond it | UNSOURCED |
| OM-048 | Chennai Light Rail | Chennai | not stated in OM-WP-URT | not stated | not open; TBD | 15.50 km, 1 line (OM-WP-URT light-rail table, undated) | as OM-046 | OM-WP-URT only; not searched beyond it | UNSOURCED |
| OM-049 | Gorakhpur Metro (light rail) | Gorakhpur | not stated in OM-WP-URT | not stated | not open; TBD | 27.41 km, 2 lines, 27 stations (OM-WP-URT light-rail table, undated) | as OM-046 | OM-WP-URT only; not searched beyond it | UNSOURCED |
| OM-050 | Ahmedabad–Dholera SIR Monorail | Dholera and Ahmedabad | not stated in OM-WP-URT | not stated | not open; opening "TBD" | 40.3 km, 1 line, 7 stations (OM-WP-URT monorail table, undated) | planned | OM-WP-URT only; not searched beyond it | UNSOURCED |

Row count 50. Metro Railway Kolkata (OM-003) is an Indian Railways zone: OM-WP-KOL says so and OM-WP-URT says "the Kolkata Metro (which has its own zone under Indian Railways)". OM-WP-URT also counts "Mumbai Monorail" as an Indian "monorail" and names no tram except Kolkata as operational.

### Conflicts

1. **Delhi Metro opening day.** OM-WP-URT table: 24 December 2002; OM-WP-DEL lead: Shahdara to Tis Hazari "opened on 25 December 2002"; OM-WP-URT line table: Red Line commencement 25 December 2002. OM-DMRC-AR does not give the date. Not resolved; print 24 December only with "inaugurated".
2. **Delhi Metro network length.** OM-WP-URT: 374.47 km, 271 stations (as of 13 Nov 2026). OM-WP-URT summary box: 348.12 km, 243 stations. OM-DMRC-AR: 394.25 km, 289 stations, but that count includes the Noida Aqua Line (29.16 km) and Rapid Metro (12.85 km). Not resolved; the DMRC figure counts a larger scope and an earlier date (FY2024-25).
3. **Who operates Noida Metro.** OM-WP-URT / OM-WP-NOI lead: operated by NMRC. OM-WP-NOI body: "operations and maintenance of Noida Metro lies with Delhi Metro Rail Corporation". OM-DMRC-AR §3.7: DMRC "continues to manage" the NMRC corridor since 26 January 2019. Opening date also differs: 25 January 2019 (table) vs 29 December 2019 (summary box). Length: 29.70 km (OM-WP-URT) vs 29.16 km (OM-DMRC-AR).
4. **Who operates Rapid Metro Gurugram.** OM-DMRC-AR (FY2024-25): DMRC operates since 23 October 2019 on behalf of HMRTC and HSVP. OM-WP-RMG: Haryana took over operations on 22 October 2019 and DMRC was entrusted; "In September 2025, HMRTC initiated the process of transferring" operation to GMRL. OM-WP-GUR: operations "were transferred from DMRC to GMRL in 2024". The two Wikipedia articles disagree, and OM-DMRC-AR (to 31 March 2025) says DMRC still operates. OM-029 follows OM-DMRC-AR.
5. **Kolkata Metro owner.** OM-WP-KOL says Metro Railway Kolkata is "completely owned and funded by the Ministry of Railways" (zone since 29 December 2010) and also that KMRC (Green Line) was formed with 50-50 shares of GoI and West Bengal; the zone date is also in OM-WS-MTP (snippet only). OM-MTP (opened) states only "1984". Station count: 58 (OM-WP-URT) vs 55 (OM-WP-KOL lead).
6. **Hyderabad Metro.** OM-WP-HYD: PPP with L&T concessionaire and a 10% state stake in one passage; an April 2026 acquisition of L&TMRHL by HMRL elsewhere; infobox owner field "HMRL". Stations: 59 (OM-WP-URT) vs 57 (OM-WP-HYD). Opening: 29 November 2017 (OM-WP-URT) vs 28 November 2017 (OM-WP-HYD).
7. **Mumbai Monorail status and counts.** OM-WP-URT: "the only operational monorail system". OM-WP-MON: suspended 20 September 2025, still suspended as of August 2026. Stations: 17 (OM-WP-URT table), 27 (OM-WP-URT summary), 18 (OM-WP-MON). Operator: MMRDA (OM-WP-MON lead) vs MMMOCL (infobox). Opening: 1 February 2014 (OM-WP-MON, OM-WP-URT text) vs 2 February 2014 (OM-WP-URT table and monorail section).
8. **Pune Metro Line 3.** OM-WP-URT line table lists a Pink Line (23.20 km, 17 stations) opened 3 November 2026; OM-WP-PUN calls Line 3 "under construction" while its lead says three lines operate "as of November 2026".
9. **NHSRCL ownership wording.** OM-NHSRCL (the company): joint-sector SPV of Ministry of Railways, Gujarat and Maharashtra. OM-WP-HSR: "a wholly owned subsidiary of Indian Railways, the Ministry of Railways, and the Government of India". OM-034 follows the company.
10. **Kolkata tram operator.** OM-WP-TRM: operated by WBTC since CTC merged into it. OM-CTC (the CTC site) still presents the tram and CTC buses under Calcutta Tramways Company. The WBTC site did not open. First-tram date 24 February 1873 agrees across OM-CTC, OM-WP-TRM and OM-WP-URT.
11. **Patna Metro.** Operator: PMRCL (OM-WP-PAT body) vs DMRC (infobox operator field). Opening 6 October 2025 (table) vs 7 October 2025 (summary box). Length 6.10 km vs 6.20 km vs "5 stations" vs 4 stations.
12. **Ahmedabad Metro length.** OM-WP-URT 68.23 km; OM-GMRC counters sum to 68.28 km (40.03 + 28.25). OM-WP-AMD adds a note that interchange stations change the count (53 vs 56).
13. **Meerut Metro stations.** 13 (OM-WP-URT table) vs 12 (OM-WP-URT line table, OM-WP-MRT).
14. **Indore Metro length.** 17.05 km (OM-WP-URT table) vs 18.30 km (line table) vs 16.21 km (summary box) vs 33.53 km in the OM-WP-IND infobox (full Yellow Line).
15. **Systems-table totals.** OM-WP-URT text says "21 metro systems" and "1,126.23 km" in one place and "1,133.73 km ... 21 cities" in another. PIB digests (OM-WS-PIB, not opened) give 1,095 km (March 2026) and 1,155 km (June 2026), including RRTS. No total is printed from this ledger.

#### OM-C · Historic railway companies

| ID | Document | Status |
|---|---|---|
| `OM-WP-LRC` | Wikipedia, "List of railway companies in India", revision revid 1367642207, 2026-08-04T08:29:07Z (parent 1306725476); read 2026-11-23 via action=raw and rendered page. | Read 2026-11-23 from the wikitext and the rendered page; names copied as printed. `secondary`. |


| ID | Claim | Source | Conf |
|---|---|---|---|
| OM-C01 | The "Defunct railway companies" section of Wikipedia's "List of railway companies in India" names 216 companies, and its current section 7; names only, no years or successors. Revision 1367642207 of 4 Aug 2026. | OM-WP-LRC, read 2026-11-23 | secondary |

---

## Chapter XV — Permanent way and works: engineering indicators (`GSR-WR`, `GSR-SCR`, `GSR-CR`)

**Why three zones, and none of them Southern.** The `GSR-SR` PDF and its
extracted text were no longer on disk on 2026-10-29, so this chapter is read
from the three copies listed in Sources. A General Rule is the same on every
zone, so a GR row is `primary` whichever copy it was read in, and the source
cell names a second copy where the wording was compared. A Subsidiary Rule is
zone law: rows from one say "On WR", "On SCR" or "On CR". None of these
claims may be shown as Southern Railway's rule.

**GR 15.09(4) leaves the shapes and sizes of the indicators to special
instructions**, so each zone draws its own (XV-B). The page should draw one
zone's set and name the zone, not average the three.

### XV-A · GR 15.09, protecting a work site

| ID | Claim | Source | Conf |
|---|---|---|---|
| C15-01 | Whenever a line under repair or any other obstruction means the Loco Pilot must stop or run at restricted speed, the prescribed signals are shown, with detonators where prescribed: on double line in the direction trains approach from, on single line in each direction. | GSR-WR GR 15.09(1) p417; same text GSR-SCR p288 | primary |
| C15-02 | Stop required, restriction for a day or less: a banner flag at 600 m (BG) or 400 m (MG and NG), and three detonators 10 m apart at 1200 m (BG) or 800 m (MG and NG). Stop hand signals are shown at 30 m from the obstruction, at the banner flag, and 45 m from the detonators. The railway servant at the obstruction gives the Proceed hand signal when normal speed may be resumed. | GSR-WR GR 15.09(1)(a) p418; same text GSR-SCR p289 | primary |
| C15-03 | Stop required, restriction for more than a day: a Stop indicator at 30 m from the obstruction and a Caution indicator at 1200 m (BG) or 800 m (MG and NG), plus Termination indicators where normal speed may be resumed. | GSR-WR GR 15.09(1)(b) p418; same text GSR-SCR p289 | primary |
| C15-04 | No stop, restriction for a day or less: Proceed with caution hand signals at 30 m and again at least 800 m from the obstruction, the 800 m to be increased by special instructions where needed. | GSR-WR GR 15.09(1)(c) p418; same text GSR-SCR p289 | primary |
| C15-05 | No stop, restriction for more than a day: a Speed indicator at 30 m and a Caution indicator at least 800 m from the obstruction, the 800 m increased by special instructions where needed, plus Termination indicators. The 800 m is the same on every gauge; only the Stop case (C15-03) splits 1200/800 m by gauge. | GSR-WR GR 15.09(1)(d) p418; same text GSR-SCR p289 | primary |
| C15-06 | So duration picks the equipment (a day or less: people with flags and detonators; more than a day: fixed indicators), and stop-or-not picks Stop or Speed. | Reading of C15-02 to C15-05 | primary |
| C15-07 | Inside station limits, sub-rule (1) may be dispensed with if the affected line is isolated by setting and securing points, or by securing the manually worked Stop signals at "on". Approach signals then stay "on" until the train has stopped at the first Stop signal, unless the Loco Pilot got a Caution Order about the obstruction at a station in rear. | GSR-WR GR 15.09(2) p418–419; same text GSR-SCR p289–290 | primary |
| C15-08 | In Automatic territory, if the obstruction is less than 1200 m (BG) or 800 m (MG) beyond the Automatic signal that admits trains to the section, and that signal is secured at "on": the banner flag and detonators may go at 90 m and 180 m, and the Caution indicator may be dispensed with. | GSR-WR GR 15.09(3) p419; same text GSR-SCR p290 | primary |
| C15-09 | The shapes and sizes of the Caution, Stop, Speed and Termination indicators may be prescribed by special instructions. | GSR-WR GR 15.09(4) p419; same text GSR-SCR p290 | primary |
| C15-10 | The three copies disagree on a GR in this chapter: gang equipment under GR 15.12(b) includes "ten detonators" in `GSR-WR` but "twelve detonators" in `GSR-SCR` and `GSR-CR`. Which is current was not settled; it needs the Railway Board correction slip. | GSR-WR GR 15.12(b) p424; GSR-SCR p297; GSR-CR p772 (checked against page image) | UNCONFIRMED |

### XV-B · The indicators as each zone draws them

**The three zones' sizes differ, and none is wrong** (C15-09). SCR's figures
are imperial sizes written in metric: 1.371 m is 4 ft 6 in, 0.381 m is 15 in,
0.914 m is 3 ft, 2.133 m is 7 ft. That is arithmetic, not a claim any copy
makes. WR and CR use rounded metric.

| ID | Claim | Source | Conf |
|---|---|---|---|
| C15-11 | On WR, the engineering indicators are Caution, Speed, Stop and Termination, drawn in figs 1–5. | GSR-WR SR 15.09(2)(B) p420 | primary |
| C15-12 | On WR, the Caution indicator (fig 1) is a yellow horizontal board 1400 × 400 mm, fish-tailed at one end and pointed at the other, with two black triangles meeting at the centre. It carries two 130 mm yellow lights (white back lights) and stands 2000 mm above rail level on a post painted in 300 mm white and black bands. | GSR-WR fig 1 p421 (drawing) | primary |
| C15-13 | On WR, the Stop indicator (fig 2) is a 1400 × 400 mm board in red and white vertical bands (235/230/470/230/235 mm) with two 130 mm red lights (white back lights), 2000 mm above rail level. | GSR-WR fig 2 p421 (drawing) | primary |
| C15-14 | On WR, the Speed indicator (fig 3) is a yellow equilateral triangle of 1000 mm sides with the speed in black figures 300 mm high and 40 mm thick. It is lit at night by a lamp on a bracket and stands 2000 mm above rail level. | GSR-WR fig 3 p420 (drawing) | primary |
| C15-15 | On WR, the Termination indicator (figs 4–5) is a yellow disc 1000 mm across, lettered "T/P" (passenger) or "T/G" (goods) in black, 250 mm high and 40 mm thick, split by a black diagonal. It is lit at night, with its centre 1650 mm above rail level. | GSR-WR figs 4–5 p421 (drawing) | primary |
| C15-16 | On SCR, the Caution indicator is a horizontal board 1.371 m wide and 0.381 m deep, fish-tailed at one end. It is used for permanent and temporary restrictions; a temporary one shows two horizontal yellow lights at night, a permanent one none. It stands at least 1200 m (BG) or 800 m (MG) before the restriction. | GSR-SCR SR 15.09.1 para 1.2.1 p290 | primary |
| C15-17 | On SCR, the Speed indicator is a yellow equilateral triangle of 0.914 m sides bearing black figures 0.305 m high. A temporary one is lit by a lamp in front; a permanent one is not lit. | GSR-SCR SR 15.09.1 para 1.2.2 p290 | primary |
| C15-18 | On SCR, a black-on-yellow plate reading "goods trains only" under the Caution and Speed indicators marks a restriction for continuous falling gradients. On MG, goods trains are held to 30 km/h on falling gradients of 1 in 200 or steeper running 2 km or more. | GSR-SCR SR 15.09.1 para 1.2.2 Note (i)–(ii) p290–291 | primary |
| C15-19 | On SCR, the Stop indicator is a 1.371 × 0.381 m board painted in red and white vertical stripes, showing two red lights in a horizontal line at night. | GSR-SCR SR 15.09.1 para 1.2.3 p291 | primary |
| C15-20 | On SCR, the Termination indicator is a 1 m yellow disc with black "T/P" or "T/G" 250 mm high and 40 mm thick. T/P stands one longest-passenger-train length past the restriction, T/G one longest-goods-train length; each marks where normal speed may be resumed. Where the restriction is for poor sighting of the first Stop signal, it stands where that signal can be seen. | GSR-SCR SR 15.09.1 para 1.2.4 p291 | primary |
| C15-21 | On SCR, a Loop Line Clearance Board, a yellow disc reading "T" over "LOOP", stands 720 m beyond the loop-line crossover (added by AS No. 9, 17.07.2011). | GSR-SCR SR 15.09.1 para 1.2.5 p291 + Diagram E p294 (drawing) | primary |
| C15-22 | On SCR, the drawings (Diagrams A–D) put every indicator on a black-and-white banded post 2.133 m high. The Speed indicator has an oil lamp on a bracket. The Stop board prints pink in this scan; the text (C15-19) says red. | GSR-SCR Diagrams A–D p294 (drawing) | primary |
| C15-23 | On CR, these indicators sit under SR 4.08-1, not Ch XV. All are retro-reflective, for permanent and temporary restrictions alike. | GSR-CR SR 4.08-1(a) p268 (checked against page image) | primary |
| C15-24 | On CR, the Caution indicator is 1400 × 400 mm (700 + 700 mm), yellow with a black centre and two 130 mm discs, on a 2 m post with 300 mm bands. | GSR-CR Diagram A p270 (drawing) | primary |
| C15-25 | On CR, a Continuous Down Gradient indicator stands at the start of a long continuous falling gradient, warning the Loco Pilot to keep the train under control. It is a 91 cm yellow disc with a black "C" and a downward arrow. | GSR-CR SR 4.08-1(b)(ii) p268 (checked against page image) + Diagram B p270 (drawing) | primary |
| C15-26 | On CR, the Speed indicator is a yellow equilateral triangle of 1.0 m sides with 300 × 40 mm figures, 2.0 m above rail level. The Stop indicator is 1400 × 400 mm, red, with two red discs in bands 235/230/470/230/235 mm. | GSR-CR Diagrams C–D p270 (drawing) | primary |
| C15-27 | On CR, the Termination indicators are 1.0 m yellow discs, "T/P" and "T/G" in 250 mm letters 40 mm thick, with a 25 mm black band, centred 1650 mm above rail level. | GSR-CR Diagrams E, E-1 p271 (drawing) | primary |
| C15-28 | On CR, for a suburban EMU the Guard gives the bell code "O pause O" when the restricted length is over, and the Motorman acknowledges it. | GSR-CR SR 4.08-1(b)(v) p268 (checked against page image) | primary |
| C15-29 | On CR, for temporary restrictions on trains descending the Bhore, Thull, Chinchonda, Navegaon and Maramjhiri ghats, the Caution indicator goes 900 m before the Speed indicator and 1300 m before the Stop indicator. | GSR-CR SR 15.09-1 Note p768 (checked against page image) | primary |

### XV-C · Working past the indicators

| ID | Claim | Source | Conf |
|---|---|---|---|
| C15-30 | On WR, outside station limits: for Stop Dead, Caution at least 1200 m (BG) or 800 m (MG and NG) and Stop at 30 m; for Reduced Speed, Caution at least 800 m and Speed at 30 m. In both cases Termination indicators stand one longest-passenger and one longest-goods-train length beyond the work. | GSR-WR SR 15.09(2)(B)(i) p422 | primary |
| C15-31 | On WR, the Caution indicator means "reduce speed and be prepared to stop", or proceed at the speed shown, according to whether a Stop or a Speed indicator follows. | GSR-WR SR 15.09(2)(B) p422 | primary |
| C15-32 | On WR, on Metre Gauge high-speed routes where the maximum is above 75 km/h, the Caution indicator stands 1000 m before the obstruction. | GSR-WR SR 15.09(2)(B) Note p422 | primary |
| C15-33 | On WR, a Stop Dead restriction also gets a red banner flag stretched across the track, day and night, about 3 m in rear of the Stop indicator. | GSR-WR SR 15.09(2)(C) p422 | primary |
| C15-34 | On WR, indicators normally stand on the left of the line as seen by the Loco Pilot, and on both sides of the obstruction on single line. Non-reflective temporary indicators are lit at night by a hand signal lamp; reflective ones need not be lit. SCR says the same about reflective ones. | GSR-WR SR 15.09(2)(C) p422–423; GSR-SCR SR 15.09.1 para 1.5 p291 | primary |
| C15-35 | On WR and SCR alike, at a Stop indicator the train stops dead. The Loco Pilot signs the flagman's restriction book (date, train number, time), gets a Proceed with caution hand signal, then runs at no more than 8 km/h until the whole train has cleared the restricted length. A light engine or single railcar resumes normal speed once it has cleared it. | GSR-WR SR 15.09(2)(F)(i) p423–424; GSR-SCR SR 15.09.1 para 3 p292 (form ER 7) | primary |
| C15-36 | On SCR, a goods train resumes normal speed when the engine passes T/G and a passenger train when it passes T/P. A passenger train shorter than the longest resumes earlier only on the Guard's "All right" signal, acknowledged with a short whistle. A light engine, single railcar or electric train resumes after clearing the restricted length. | GSR-SCR SR 15.09.1 para 5.1 p293 | primary |
| C15-37 | On WR, for one-day work with no stop, the farther Proceed with caution hand signal is at least 1200 m (BG) or 800 m (MG and NG), where GR 15.09(1)(c) itself says at least 800 m on any gauge. | GSR-WR SR 15.09(1)(B) p420 vs GR 15.09(1)(c) p418 | primary |
| C15-38 | On SCR, during major work such as relaying or regirdering, adjoining lines in the zone of obstruction get a 50 km/h restriction if necessary, with the prescribed indicators. | GSR-SCR SR 15.09.1 para 6 p293 | primary |
| C15-39 | On SCR, back-to-back restrictions: if the next one is more restrictive, at least 200 m must lie under the first, or only one Speed board is put up, at the stricter value. If the next one is less restrictive, its board goes one longest-goods-train length after the end of the first zone. | GSR-SCR SR 15.09.7.1 p295 | primary |
| C15-40 | On WR, an engineering employee protecting an emergency obstruction plants a danger signal at the spot. He places one detonator at 600 m (BG) or 400 m (MG and NG), and three detonators 10 m apart at least 1200 m (BG) or 800 m (MG and NG) out, then stands 45 m beyond them showing danger. | GSR-WR SR 15.17(1)(A) p425 | primary |
| C15-41 | On WR, rail dollies on the line are announced by movable whistle boards. A Loco Pilot who sees one whistles continuously until the dollies are off the track. | GSR-WR SR 15.17(3)(B)(D) p426 | primary |
| C15-42 | WR's fig 3 draws the Speed indicator apex up, on a post painted in 300 mm black and white bands, lettered "10". | GSR-WR fig 3 p420 (drawing) | primary |

### XV-D · LC approach boards (zone SRs under GR 4.50 and Ch XVI)

**Ch XV holds no level-crossing board in any of the three copies.** The board
on an LC approach that faces the Loco Pilot is the whistle board, which each
zone defines under SR 4.50 or SR 16.03. The ledger already has Southern's
version (C4-40, C4-41). Road-side LC signs (for drivers on the road) are not
described in any G&SR read: see C16-04.

| ID | Claim | Source | Conf |
|---|---|---|---|
| C4-47 | On SCR, whistle boards stand 600 m before every unmanned LC, and before manned LC gates outside station limits that lack a clear view of the line. For unmanned LCs on single line with clear visibility the distance is 350 m. Drivers sound intermittent long whistles from the board until past the LC (AS No. 12, 22.07.2014). | GSR-SCR SR 4.50.3 p157 | primary |
| C4-48 | On SCR, a repeater whistle board may stand 250 m before an unmanned LC; from it the Loco Pilot whistles continuously. The code list carries both: intermittent for approaching an LC, continuous from a repeater board. | GSR-SCR SR 4.50.3 p157 + SR 4.50 code 9(a), 9(h) p156 | primary |
| C4-49 | On CR, the Whistle Indicator is a 0.61 m square yellow board bearing a black "W" 0.304 m high, 2.133 m above rail level. | GSR-CR SR 4.50-1(b) p422 (checked against page image) | primary |
| C4-50 | On CR, the drawing titled "Details of whistle board on the approach of a level crossing" shows a 600 mm yellow board lettered "W/L" with a diagonal, under a Hindi board of the same size, the lower edge 2000 mm above rail. No CR text describes this board; it rests on the drawing alone, and the Hindi legend is not transcribed here. | GSR-CR p422 (drawing) | primary |
| C16-01 | On WR, whistle boards stand 600 m before every unmanned LC and before manned LC gates outside station limits (the clear-view condition SCR adds is not in WR's text). From the board the Loco Pilot whistles intermittently up to the LC. | GSR-WR SR 16.03(3)(A)(B) p472 (replaced by CS No. 42, 14.09.2016) | primary |
| C16-02 | On WR and SCR, a non-interlocked manned LC whose normal position is changed to "open to road traffic" must have whistle boards. WR adds speed breakers and rumble strips to standard design. | GSR-WR SR 16.03(1)(A)(f) p472; GSR-SCR Appendix II para 1.6(vii) p380 | primary |
| C16-03 | On WR, while such a gate stays open to road traffic, a red flag by day or red light by night faces approaching trains on both sides. | GSR-WR SR 16.03(1)(A)(e) p472; GSR-SCR Appendix II para 1.6(vi) p380 | primary |
| C16-04 | Road-side LC boards are named only as blanks in the LC inspection form: "Speed breaker indication board" (item 30), "Length of rumble strip/speed breakers" (item 28). No copy describes or draws them. | GSR-WR Ch XVI Appendix A p476; GSR-SCR Appendix II p376 | UNSOURCED |

### XV-E · Fouling marks and height gauges (GR 1.02, 4.56, 4.58, 16.11)

| ID | Claim | Source | Conf |
|---|---|---|---|
| C1-01 | A fouling mark is "the mark at which the infringement of fixed standard dimensions occurs, where two lines cross or join one another". | GSR-WR GR 1.02(23) p29; same text GSR-SCR GR 1.02(22) p26 (the item number differs by copy) | primary |
| C4-51 | When a train stops at a station, the Guard sees that the last vehicle has cleared the fouling marks of all points and crossings, and the Loco Pilot sees the same for the engine. If either is not clear, they tell the Station Master at once and show a Stop hand signal to stop movement on the fouled line. | GSR-WR GR 4.56 p206, GR 4.58 p207 | primary |
| C4-52 | On WR, if the last vehicle is foul, the Guard shows Proceed with caution so the Loco Pilot can draw up. If it is still foul, he shows Stop and writes "fouling mark is not clear", in bold and underlined, in the Train Intact Register. | GSR-WR SR 4.56(1) p206 | primary |
| C16-05 | Height gauges stand on either side of the overhead (or other) equipment at every level crossing, set so that anything passing under the gauge also clears the equipment with adequate clearance, the clearance sanctioned under approved special instructions. A vehicle that cannot pass the gauge without touching it may pass the equipment only under special instructions. | GSR-WR GR 16.11 p475; same text GSR-SCR p323 | primary |
| C16-06 | None of the three copies describes what a fouling mark looks like on the ground, or any kilometre, gradient or curve post. CR's Continuous Down Gradient indicator (C15-25) is a warning board, not a gradient post. | Search of all three texts, 2026-10-29 | UNSOURCED |

---

## Chapter VIII — The Absolute Block System (`GSR-WR`, checked against `GSR-SCR`)

**Read in `GSR-WR`, the copy with the latest correction slips.** GR wording
was compared against `GSR-SCR` for every rule below. It matches except where
a row says otherwise, and the one real difference is CS No. 90 (C8-17). The
station classes (A, B, C) are defined in GR 1.03, read in section ST-A (ST-02 to ST-12).
These rows use the class letters as the rules do.

**This chapter is the simulator's oracle for the absolute-block station
layout**, the way GR 9.16 is for the automatic section (IX-D).

### VIII-A · Essentials (GR 8.01)

| ID | Claim | Source | Conf |
|---|---|---|---|
| C8-01 | Under the Absolute Block System, no train leaves a block station until Line Clear has been received from the block station in advance. | GSR-WR GR 8.01(1)(a) p294; same text GSR-SCR p207 | primary |
| C8-02 | On double line, Line Clear is given only if the line is clear up to the first Stop signal of the station giving it and for an adequate distance beyond. | GSR-WR GR 8.01(1)(b) p294 | primary |
| C8-03 | On single line, the same, plus the line must be clear of trains running toward the station to which Line Clear is given. | GSR-WR GR 8.01(1)(c) p294 | primary |
| C8-04 | Unless approved special instructions say otherwise, that adequate distance is at least 400 m with two-aspect signalling (lower-quadrant or colour-light) and at least 180 m with multiple-aspect or modified lower-quadrant signalling. Compare 120 m in automatic territory on double line (C9-04). | GSR-WR GR 8.01(2) p294; same figures GSR-SCR p207 | primary |

### VIII-B · Conditions for granting Line Clear (GR 8.02–8.04)

| ID | Claim | Source | Conf |
|---|---|---|---|
| C8-05 | Class A station, single or double line: Line Clear only when (a) the last train has arrived complete, (b) all signals are back at "on" behind it, (c) the receiving line is clear up to the Starter, and (d) all points are set and facing points locked for it. | GSR-WR GR 8.02 p294 | primary |
| C8-06 | Class B station, double line: the last train complete, the necessary signals back at "on", and the line clear up to the Home with two-aspect signalling. With multiple-aspect or modified lower-quadrant signalling it must be clear up to the outermost facing points, or the Block Section Limit Board if there is one. | GSR-WR GR 8.03(1) p296 | primary |
| C8-07 | Class B station, single line: the line must be clear up to the Shunting Limit Board or Advanced Starter at the end nearest the expected train. With two-aspect signalling and neither fitted, up to the Home, and failing that the outermost facing points. With multiple-aspect or modified lower-quadrant signalling and neither fitted, up to the outermost facing points. | GSR-WR GR 8.03(2) p296–297 | primary |
| C8-08 | At a class B single-line station a train may be received directly from one side while Line Clear stands to the other, without a Shunting Limit Board or Advanced Starter. The condition: the gap from the Outer (two-aspect) or Home (multiple-aspect, modified lower-quadrant) to the outermost facing points must be at least the GR 8.01 adequate distance plus the GR 3.40 distance for taking the Home "off". | GSR-WR GR 8.03 Note p297 | primary |
| C8-09 | Class C station: Line Clear only when the last train has passed complete at least 400 m beyond the Home and is continuing, and every signal taken "off" for it is back at "on". On single line the line must also be clear of opposing trains running "towards the block hut" (the rule's words). | GSR-WR GR 8.04 p298–299 | primary |
| C8-10 | On WR, the Station Master confirms complete arrival by seeing the tail board by day or tail lamp by night on the last vehicle, and by the Guard's signature in the Train Intact Register (form T/1410). | GSR-WR SR 8.02(1)(A)(B) p294–295 | primary |
| C8-11 | On WR, once the last vehicle is clear of all fouling marks, the Guard signals complete arrival by moving a green flag (day) or green light (night) in a circle three times. Exception: between Churchgate and Virar he signs the register only when asked. | GSR-WR SR 8.02(1) p295 | primary |
| C8-12 | On WR, the Station Master may close the block section and grant Line Clear on that hand signal, but takes no approach signal "off" until he holds the signed register. | GSR-WR SR 8.02(1) p295 | primary |
| C8-13 | On WR, when fog, storm or dust hides the visibility test object, Line Clear is not granted unless a competent railway servant is posted at least 270 m outside the first Stop signal. | GSR-WR SR 8.02(6) p295, SR 8.03(7) p298, SR 8.04(6) p299 | primary |
| C8-14 | On WR, at a class C station the Station Master must personally see the tail board or tail lamp of the last vehicle. | GSR-WR SR 8.04(2) p299 | primary |

### VIII-C · Obstruction on double line (GR 8.05–8.06)

| ID | Claim | Source | Conf |
|---|---|---|---|
| C8-15 | Class A, double line: once Line Clear is given, nothing may obstruct the line outside the Home, or the receiving line up to its Starter. | GSR-WR GR 8.05(1) p300 | primary |
| C8-16 | Class B, double line: once Line Clear is given, nothing may obstruct the line outside the station section, but shunting inside the station section may go on continuously with the necessary signals at "on". | GSR-WR GR 8.05(2) p300 | primary |
| C8-17 | With signals "off" for an incoming train onto a line that is not isolated, no shunting may move toward points the train will pass. WR's text adds "except as permitted by rule 5.16" (CS No. 90, 02.08.2023). The older `GSR-SCR` (2015) and `GSR-CR` (2020) have no exception. | GSR-WR GR 8.05(3) p300, GR 8.10(2) p302; GSR-SCR p209, p211; GSR-CR p596 (checked against page image) | primary |
| C8-18 | GR 5.16 as amended by CS No. 90 allows that shunting by special instructions only at identified stations with frequent shunting, where those points are protected by a Stop or Shunt signal. Conditions: an authorised competent railway servant supervises, the rake is fully on air brake, and speed stays at or below 15 km/h. CR already had a matching SR (SR 8.10-1), which also accepts protection by a Stop Board. | GSR-WR GR 5.16 p234–235; GSR-CR SR 8.10-1 p596 (checked against page image) | primary |
| C8-19 | Double line, block section in rear: once Line Clear is given, no obstruction. Shunting into it only if it is clear and blocked back. Into the block section in advance only if it is clear and blocked forward, or behind a train travelling away under special instructions weighing speed, weight, brake power and gradients; it is then blocked forward if still obstructed when that train arrives. | GSR-WR GR 8.06 p300 | primary |
| C8-20 | On WR, the Station Master issues a Shunting Order on form T/806 before any shunt into the block section; the form can authorise passing a named signal at "on". | GSR-WR SR 8.06(1) p300; form T/806 p313 | primary |

### VIII-D · Obstruction on single line (GR 8.07–8.13)

| ID | Claim | Source | Conf |
|---|---|---|---|
| C8-21 | Class A, single line: once Line Clear is given, nothing may obstruct the line outside the Home, or the receiving line up to the Starter that controls the train. | GSR-WR GR 8.07 p301 | primary |
| C8-22 | Class A, single line: the block section may be obstructed for shunting only if (a) Line Clear has been received from the other end, or (b) the section is blocked back, or (c) it is occupied by a train travelling away and special instructions allow it (blocked back when that train arrives). In every case the Loco Pilot must also have distinct orders from the Station Master (d). | GSR-WR GR 8.08 p301 | primary |
| C8-23 | **GR 8.09.** At a class B single-line station, the line outside the Home (two-aspect) or the outermost facing points (multiple-aspect, modified lower-quadrant) may be obstructed toward a train that has Line Clear only where a Shunting Limit Board or Advanced Starter exists. Special instructions must weigh speed, weight and brake power, the gradients, where the first Stop signal is, and how far off the Loco Pilot can see it. | GSR-WR GR 8.09 p302; same text GSR-SCR p210, GSR-CR p596 (checked against page image) | primary |
| C8-24 | On WR, those special instructions are a joint note by the Sr DOM or DOM with the divisional engineering, mechanical and S&T officers, embodied in the Station Working Rules. WR's SR 8.09 provides no board. | GSR-WR SR 8.09 p302 | primary |
| C8-25 | On SCR, every station where GR 8.09 obstruction is allowed is named in its Station Working Rules. "A Board" is provided in rear of the Outer or Home signal to warn approaching Loco Pilots that such shunting is permitted. The SR gives the board no name, shape, colour or legend. | GSR-SCR SR 8.09.1(1)–(2) p211 | primary |
| C8-26 | On SCR, such shunting follows the precautions of GR 5.20, and every restriction is written into the Station Working Rules. | GSR-SCR SR 8.09.1(3)–(4) p211 | primary |
| C8-27 | Class B, single line, inside the station section: shunting may go on with the necessary signals at "on", provided GR 8.09 is complied with for shunting up to the Shunting Limit Board or Advanced Starter. On WR and SCR, not in fog or dust impairing visibility once Line Clear is given. | GSR-WR GR 8.10(1) + SR 8.10(1) p302; GSR-SCR SR 8.10 p211 | primary |
| C8-28 | Class B, single line, two-aspect, outside the station section up to the Outer: only with a railway servant appointed by the Station Master in charge, and either (a) the block section clear of approaching trains with signals at "on", or (b) an approaching train standing dead at the Outer, which the Station Master has personally confirmed. Never under (b) in fog or storm, and only where special instructions authorise it. | GSR-WR GR 8.11 p303; same text GSR-SCR p211 | primary |
| C8-29 | On SCR, clause (b) of GR 8.11 is also barred at night. | GSR-SCR SR 8.11.1 p211 | primary |
| C8-30 | On WR, shunting outside the station section needs a Shunting Token, shaped differently for the Up and Down ends and kept in an original and a sealed duplicate. The Station Master must hold the token before granting Line Clear. In tokenless block territory a Shunt Key from the block instrument (codes SHK, SKB, SH) does the same job. | GSR-WR SR 8.11(3)–(5) p303–304 | primary |
| C8-31 | Class B, single line, manually worked multiple-aspect: outside the station section up to the first Stop signal only with an appointed railway servant in charge and the block section clear of approaching trains. | GSR-WR GR 8.12 p305 | primary |
| C8-32 | Class B, single line: outside the first Stop signal only when the line is blocked back. | GSR-WR GR 8.13 p305 | primary |
| C8-52 | No rule of GR 8.05 to 8.13 names class C. GR 8.05(1), 8.07 and 8.08 name class A; GR 8.05(2) and 8.09 to 8.13 name class B; GR 8.05(3) and 8.06 name no class. In Chapter VIII, class C appears only in GR 8.04 and in GR 8.16 (read 2026-12-11). | GSR-WR GR 8.05–8.13 p300–305, GR 8.04 p298–299, GR 8.16 p305–312 | primary |

### VIII-E · General provisions and the diagrams (GR 8.14–8.16)

| ID | Claim | Source | Conf |
|---|---|---|---|
| C8-33 | Blocking back and blocking forward follow special instructions; on WR the procedure is in the Block Working Manual. | GSR-WR GR 8.14 + SR 8.14 p305 | primary |
| C8-34 | The Loco Pilot's authority to shunt in a block section is one of: a shunting arm under the last Stop signal on the same post, a token of prescribed design, or written permission (form T/806 on WR). | GSR-WR GR 8.15 + SR 8.15 p305 | primary |
| C8-35 | GR 8.16's diagrams, "not drawn to scale", show class A, B and C stations on single and double line in two-aspect, multiple-aspect and modified lower-quadrant territory. There are 16 layouts. | GSR-WR GR 8.16 p305–312 (captions) | primary |
| C8-36 | Class B double-line station, multiple-aspect: on the line drawn with a Block Section Limit Board, the order in the train's direction is Distant, Home, BSLB, then the station's points, Starter and Advanced Starter. The block section ends at the BSLB and the station section runs on to the Advanced Starter. The other line has no board, and its block section runs on past the Home to the loop's facing points. The two copies draw the lines the other way round: `GSR-WR` puts the one crossover at the left-hand end and the board on the upper line, where the crossover's trailing end comes before the loop's facing points; `GSR-SCR` puts the crossover at the right-hand end and the board on the lower line, where the crossover's trailing end and the loop's facing points meet the line at one point. | GSR-WR GR 8.16 p308 (drawing); GSR-SCR p215 (drawing) | primary |
| C8-37 | GR 8.16, p306, first drawing: "Class 'A' Double Line Station in Two Aspect Signalling Territory with Warner, Home, Starter And Advanced Starter Signals". Each way, in the train's direction: Warner, Home, a Starter on the main line and one on the loop, Advanced Starter. Drawn: a loop outside each main line, a crossover between the main lines near each end, and a dead-end spur ending in an unlabelled stippled block off one end of each loop. The legend has only "BLOCK SECTION", in red: on each main line from the approach end, past the Warner and the Home, up to the Starter, and again beyond the Advanced Starter. The main line between the Starter and the Advanced Starter, the loops and the crossovers are black. No station section is drawn. On the line drawn left to right (the upper one in both copies), the order is the signals named, with the loop's facing points between the Home and the Starters and its trailing points between the Starters and the Advanced Starter; read on `GSR-WR` p306 and `GSR-SCR` p213 (checked 2026-12-11). | GSR-WR GR 8.16 p306 (drawing); GSR-SCR p213 draws the same | primary |
| C8-38 | GR 8.16, p306, second drawing: "Class 'A' Single Line Station in Two Aspect Signalling Territory with Warner, Home and Starter Signals". Each way: Warner, Home, a Starter on the main line and one on the loop; no Advanced Starter. Drawn: one loop, with points at each end and a dead-end spur ending in a stippled block off each end. The legend has only "BLOCK SECTION", in red along the whole main line from end to end; the loop is black. No station section is drawn. | GSR-WR GR 8.16 p306 (drawing); GSR-SCR p213 draws the same | primary |
| C8-39 | GR 8.16, p307, first drawing: "Class 'B' Double Line Station in Two Aspect Signalling Territory with Warner, Outer, Home, Starter and Advanced Starter Signals". Each way: the Outer and the Warner on one post (labelled "OUTER WARNER"), Home, a Starter on the main line and one on the loop, Advanced Starter. Drawn: a loop outside each main line, a crossover near each end, and a dead-end spur with a stippled block off one end of each loop. Legend: red "BLOCK SECTION" on each main line up to the Home and again beyond the Advanced Starter; green "STATION SECTION" from the Home to the Advanced Starter, loops and crossovers included. On the line drawn left to right (the upper one in both copies), the order is the signals named, with the loop's facing points between the Home and the Starters and its trailing points between the Starters and the Advanced Starter; read on `GSR-WR` p307 and `GSR-SCR` p214 (checked 2026-12-11). | GSR-WR GR 8.16 p307 (drawing); GSR-SCR p214 draws the same | primary |
| C8-40 | GR 8.16, p307, second drawing: "Class 'B' Single Line Station in Two Aspect Signalling Territory with Outer and Home Signals". Each way: Outer, Home; no Starter. Drawn: one loop, its points just inside each Home. Legend: red up to each Home; green from Home to Home, the loop included. | GSR-WR GR 8.16 p307 (drawing); GSR-SCR p214 draws the same | primary |
| C8-41 | GR 8.16, p308, first drawing: "Class 'B' Single Line Station in Two Aspect Signalling Territory with Warner, Outer, Home, Starter and Advanced Starter Signals / Shunting Limit Boards". Each way: the Outer and the Warner on one post, Home, a Starter on each of the three lines, then an Advanced Starter or a Shunting Limit Board, drawn as alternatives. Drawn: a loop on each side of the main line, each with a dead-end spur and stippled block off both ends. Each direction's Advanced Starter or board stands at the far end between the opposing Outer and Home. Legend: red up to the opposing Advanced Starter or board at each end, so the red stops short of each Home; green between the two, both loops included. | GSR-WR GR 8.16 p308 (drawing); GSR-SCR p215 draws the same | primary |
| C8-42 | GR 8.16, p309, first drawing: "Class 'B' Double Line Station in Modified Lower Quadrant Signalling Territory with Distant, Warner, Home, Starter, Advanced Starter Signals and Block Section Limit Board". Each way: Distant; Home with a Warner on the same post; a Starter on the main line and one on the loop; Advanced Starter. Drawn: a loop outside each main line, one crossover, at the left-hand end, and a dead-end spur with a stippled block off one end of each loop. A Block Section Limit Board stands on the upper line only, just past its Home; after it come the crossover's trailing end, then the loop's facing points. Legend: on the upper line, red up to the board; on the lower line, which has no board, red past the Home up to the loop's facing points; green from there to the Advanced Starter on each line, loops and crossover included; red again beyond each Advanced Starter. | GSR-WR GR 8.16 p309 (drawing); GSR-SCR p216 draws the same | primary |
| C8-43 | GR 8.16, p309, second drawing: "Class 'B' Single Line Station in Multiple Aspect Signalling Territory with Distant, Home, Starter and Advanced Starter Signals / Shunting Limit Boards". Each way: Distant, Home, a Starter on the main line and one on the loop, then an Advanced Starter or a Shunting Limit Board, drawn as alternatives. Drawn: one loop, no spurs. Each direction's Advanced Starter or board stands at the far end between the opposing Home and the loop's points. Legend in `GSR-WR`: red up to the opposing Advanced Starter or board at each end, so each Home stands in the red; green between the two, the loop included. `GSR-SCR` p216 differs at its left-hand end only, where the red runs on past the opposing Advanced Starter or board almost to the loop's points. | GSR-WR GR 8.16 p309 (drawing); GSR-SCR p216 (drawing) | primary |
| C8-44 | GR 8.16, p309, third drawing: "Class 'B' Single Line Station in Modified Lower Quadrant Signalling Territory with Distant, Warner, Home, Starter and Advanced Starter Signals / Shunting Limit Boards". Each way: Distant; Home with a Warner on the same post; a Starter on the main line and one on the loop; then an Advanced Starter or a Shunting Limit Board, drawn as alternatives. Drawn: one loop, no spurs. Each direction's Advanced Starter or board stands at the far end between the opposing Home and the loop's points. Legend: red up to the opposing Advanced Starter or board at each end, so each Home stands in the red; green between the two, the loop included. | GSR-WR GR 8.16 p309 (drawing); GSR-SCR p217 draws the same | primary |
| C8-45 | GR 8.16, p310, first drawing: "Class 'C' Double Line Station in Two Aspect Signalling Territory with Warner and Home Signals". Each way: Warner, Home. Drawn: two plain lines, with no points, loop or other signal. The legend has only "Block Section", in red along both lines from end to end. | GSR-WR GR 8.16 p310 (drawing); GSR-SCR p217 draws the same | primary |
| C8-46 | GR 8.16, p310, second drawing: "Class 'C' Double Line Station in Multiple Aspect Signalling Territory with Distant and Home Signals". Each way: Distant, Home. Drawn: two plain lines, no points. The legend has only "Block Section", in red along both lines from end to end. | GSR-WR GR 8.16 p310 (drawing); GSR-SCR p218 draws the same | primary |
| C8-47 | GR 8.16, p310, third drawing: "Class 'C' Single Line Station in Two Aspect Signalling Territory with Warner and Home Signals". Each way: Warner, Home. Drawn: one plain line, no points. The legend has only "Block Section", in red from end to end. `GSR-SCR` p218 draws the line in red too but prints no legend under it, and its caption reads "Waner". | GSR-WR GR 8.16 p310 (drawing); GSR-SCR p218 (drawing) | primary |
| C8-48 | GR 8.16, p311, first drawing: "Class 'C' Single Line Station in Multiple Aspect Signalling Territory with Distant and Home Signals". Each way: a fishtail arm, then a square-ended arm, the symbols that `GSR-SCR` p219 labels Distant and Home. Drawn: one plain line, no points, red "Block Section" from end to end. `GSR-WR` labels only the first signal, and labels it "Warner", though the caption names a Distant and the symbol lacks the small circle that the p310 Warners carry; the other three signals have no label. `GSR-SCR` p219 labels all four: Distant, Home, Home, Distant. | GSR-WR GR 8.16 p311 (drawing); GSR-SCR p219 (drawing) | primary |
| C8-49 | GR 8.16, p311, second drawing, under the same caption as C8-40: "Class 'B' Single Line Station in Two Aspect Signalling Territory with Outer and Home Signals". Each way: Outer, Home. Drawn: one loop. Dimension arrows at each end mark 400 m from the Outer to the Home and 180 m from the Home to the loop's points. Legend: red up to each Home; green from Home to Home, the loop included. `GSR-SCR` p219 draws the same and prints "(Note to Rule 8.03 refers)" under the caption; `GSR-WR` prints no such line. | GSR-WR GR 8.16 p311 (drawing); GSR-SCR p219 (drawing) | primary |
| C8-50 | GR 8.16, p311, third drawing: "Class 'B' Single Line Station in Multiple Aspect Signalling Territory with Distant, Home and Starter Signals". Each way: Distant, Home, a Starter on the main line and one on the loop; no Advanced Starter or Shunting Limit Board. Drawn: one loop. Two dimension arrows, 180 m and 120 m, span the gap between each Home and the loop's points. At the left-hand end both copies put the 180 m next to the Home and the 120 m next to the points; at the right-hand end `GSR-WR` puts the 180 m next to the points and `GSR-SCR` p220 next to the Home. Legend: red past each Home up to the loop's points; green between the points, the loop included. `GSR-SCR` p220 draws the rest the same, with "(Note to Rule 8.03 refers)" under the caption. | GSR-WR GR 8.16 p311 (drawing); GSR-SCR p220 (drawing) | primary |
| C8-51 | GR 8.16, p312: "Class 'B' Single Line Station in Modified Lower Quadrant Signalling Territory with Distant, Warner, Home and Starter Signals". Each way: Distant; Home with a Warner on the same post; a Starter on the main line and one on the loop. Drawn: one loop. Arrows of 180 m and 120 m span the gap between each Home and the loop's points, with the same difference at the right-hand end as in C8-50: `GSR-WR` puts the 180 m next to the points, `GSR-SCR` p220 next to the Home. Legend: red past each Home up to the loop's points; green between the points, the loop included. `GSR-SCR` p220 draws the rest the same, with "(Note to Rule 8.03 refers)" under the caption. | GSR-WR GR 8.16 p312 (drawing); GSR-SCR p220 (drawing) | primary |

### VIII-F · Worked cases (index.html section 4, B4 of PLAN-expansion.md)

Written 2026-12-11. The situations are the page's own; no rulebook prints them. Each row applies the rows it names to one situation at one class, on double line with two-aspect signals, and the page cites it beside them.

| ID | Claim | Source | Conf |
|---|---|---|---|
| C8-53 | Situation 1, class A: the last train has arrived complete and every signal behind it is back at "on"; a shunt is working on the line the next train is to be received on, past the Home but less than 400 m past it, and short of the Starter. Line Clear may not be given: GR 8.02 needs that line clear up to the Starter (C8-05), GR 1.03 needs it clear for at least 400 m beyond the Home or up to the Starter (ST-03), and neither holds. | GSR-WR GR 8.02 (C8-05), GR 1.03(2) (ST-03), applied | derived |
| C8-54 | Situation 1, class B: Line Clear may be given. GR 8.03(1) needs the line clear only up to the Home (C8-06); the shunt is inside the station section, which runs from the Home (C1-12), and once Line Clear is given shunting there may go on with the necessary signals at "on" (C8-16). | GSR-WR GR 8.03(1) (C8-06), GR 1.02(54) (C1-12), GR 8.05(2) (C8-16), applied | derived |
| C8-55 | Situation 2, class A: the last train stands complete at the main-line Starter, every signal behind it back at "on", and the loop is clear. Line Clear may be given to receive the train on the loop, once all points are set and facing points locked for it (C8-05). | GSR-WR GR 8.02 (C8-05), applied | derived |
| C8-56 | Situation 2, class B: Line Clear may be given, because the line is clear up to the Home (C8-06). | GSR-WR GR 8.03(1) (C8-06), applied | derived |
| C8-57 | Situation 3, class C: the tail of the last train is 300 m past the Home, the train continuing its journey, every signal taken "off" for it back at "on". Line Clear may not be given: the whole of the last train must have passed complete at least 400 m beyond the Home (C8-09). | GSR-WR GR 8.04 (C8-09), applied | derived |
| C8-58 | Situation 4, class C: as situation 3, with the whole of the last train 400 m past the Home. Line Clear may be given (C8-09). | GSR-WR GR 8.04 (C8-09), applied | derived |

## Chapters VII and X to XIV — Systems of working and block working (`GSR-WR`, checked against `GSR-SCR` and `GSR-CR`)

**Read in `GSR-WR` on 2026-12-12 (PLAN-block-working.md B1), and each General
Rule's wording found again in `GSR-SCR` and `GSR-CR` by a distinctive phrase.**
A row cites a copy only where the phrase was found in it. A Subsidiary Rule row
names its zone. Chapters X to XIII are read only as far as each system's
essentials; their other rules are not in this ledger.

**The order in which two stations exchange the bell codes is not in these
rulebooks.** GR 14.05 gives the codes, GR 14.06 the acknowledgement and GR 14.10
the closing of the section; WR's SR 14.01(2), SR 14.15 and SR 14.26 put the rest
in the Block Working Manual, which was not read (G-30). C14-44 is therefore
`derived`.

### VII · Systems of working (GR 7.01–7.02)

| ID | Claim | Source | Conf |
|---|---|---|---|
| C7-01 | All trains working between stations are worked on one of six systems: (a) the Absolute Block System, (b) the Automatic Block System, (c) the Following Trains System, (d) the Pilot Guard System, (e) the Train-staff and Ticket System, or (f) the One Train Only System. | GSR-WR GR 7.01(1) p292; same text GSR-SCR p206, GSR-CR p584 | primary |
| C7-02 | "The Absolute Block and Automatic Block System alone shall be used on every railway", except a railway or part of one on which another system of sub-rule (1) is sanctioned under special instruction, subject to that system's conditions in these rules. | GSR-WR GR 7.01(2) p292; same text GSR-SCR p206, GSR-CR p584 | primary |
| C7-03 | On WR, the systems of working used are shown in the Working Time Table in force. | GSR-WR SR 7.01 p292 | primary |
| C7-04 | All rules referring to the working of signals and trains also apply to every system of working, except where otherwise provided. | GSR-WR GR 7.02 p292 | primary |

### X–XIII · The other four systems: their essentials (GR 10.01, 11.01, 12.01–12.02, 13.01–13.02)

| ID | Claim | Source | Conf |
|---|---|---|---|
| C10-01 | Following Trains System: trains may be despatched from one station to the next, following each other in succession in the same direction on the same line, at intervals of time prescribed by special instructions. | GSR-WR GR 10.01(1) p366; same text GSR-SCR p249, GSR-CR p682 | primary |
| C10-02 | Trains are not worked on it unless the Station Master of the block station in advance has exchanged messages about his readiness to receive them, and has assured that no train will leave his station for the despatching station until all the following trains have arrived and he has received permission to send trains the other way. | GSR-WR GR 10.01(2) p366; same text GSR-SCR p249, GSR-CR p682 | primary |
| C11-01 | Pilot Guard System: a railway servant, the Pilot Guard, is specially deputed to pilot trains, and no train leaves a station except under the Pilot Guard's personal authority. | GSR-WR GR 11.01 p372; same text GSR-SCR p253, GSR-CR p690 | primary |
| C12-01 | Train-staff and Ticket System: a single Train-staff is kept at one of the two stations, and no train starts from either unless the Train-staff is at the station it starts from and has been handed or shown to the Loco Pilot by the Station Master. | GSR-WR GR 12.01 p374; same text GSR-SCR p258, GSR-CR p694 | primary |
| C12-02 | It is used only where the line is single, and only between stations declared Train-staff stations by special instructions. | GSR-WR GR 12.02 p374; same text GSR-SCR p258, GSR-CR p694 | primary |
| C13-01 | One Train Only System: used only on short terminal branches on single line. | GSR-WR GR 13.01 p378; same text GSR-SCR p262, GSR-CR p704 | primary |
| C13-02 | Only one train is on the section worked on it at one and the same time. | GSR-WR GR 13.02 p378; same text GSR-SCR p262, GSR-CR p704 | primary |
| C13-03 | On WR, three sections of Vadodara (BRC) division are permitted One Train Only working round the clock: Nadiad–Modasa, Vasad–Kathana and Ankleshwar–Rajpipla. | GSR-WR SR 13.01(3) p378 | primary |

### XIV-A · Means of Line Clear, instruments, competency (GR 14.01–14.04)

| ID | Claim | Source | Conf |
|---|---|---|---|
| C14-01 | Line Clear is granted or obtained by (a) electrical block instruments of token or tokenless type, (b) track circuits, (c) axle counters, or (d) electrical communication instruments. | GSR-WR GR 14.01 p386; same text GSR-SCR p265, GSR-CR p708 | primary |
| C14-02 | On WR, besides the block instruments, track circuits or axle counters and the block telephones attached to the instruments, station-to-station fixed telephones, other fixed telephones, the control telephone and VHF sets may be provided; VHF sets shall not be the sole means of communication on sections where passenger trains run. | GSR-WR SR 14.01(1) p386 | primary |
| C14-03 | On WR, all rules of the Block Working Manual also apply to working trains by any of these means, and the manual is supplied to each station and block cabin. | GSR-WR SR 14.01(2) p386 | primary |
| C14-04 | Electrical communication instruments are provided at every station, except at class D stations, where special instructions may provide them; block and communication instruments are of a type approved by the Commissioner of Railway Safety and are not first brought into use until he has passed them. | GSR-WR GR 14.02 p386–387; same text GSR-SCR p265 | primary |
| C14-05 | No railway servant interferes with the block working equipment, for repairs or any other purpose, without the previous consent of the Station Master. | GSR-WR GR 14.03 p387; same text GSR-SCR p265, GSR-CR p708 | primary |
| C14-06 | No one operates the electrical block instruments without passing a test in their operation and holding a certificate of competency, valid for three years or a longer period laid down by special instructions. | GSR-WR GR 14.04 p387; same text GSR-SCR p266 | primary |
| C14-07 | On WR, staff are told that safe working is protected "by the correct use of code of Bell Signals and by the operation of the instruments being carried out in proper sequence", and that the block or control telephone does not do away with the bell signals. | GSR-WR SR 14.04(2) p387 | primary |

### XIV-B · The bell code and its acknowledgement (GR 14.05–14.06)

The codes, meanings, and the "How signalled" and "How acknowledged" columns are
the same in all three copies; only the notes differ (C14-22). In the code, "0" is
a stroke or beat and "—" a pause.

| ID | Claim | Source | Conf |
|---|---|---|---|
| C14-08 | For the signalling of trains the prescribed code of bell signals is used, and a copy is exhibited in each block station near the place where the block working equipment is operated. "0" indicates a stroke or beat and "—" a pause. | GSR-WR GR 14.05 p388; same text GSR-SCR p266, GSR-CR p712 | primary |
| C14-09 | Code 1, `0`, one stroke or beat: call attention, or attend telephone. | GSR-WR GR 14.05 p388; same text GSR-SCR p266, GSR-CR p712 | primary |
| C14-10 | Code 2, `00`, two: is line clear, or line clear enquiry. | GSR-WR GR 14.05 p388; same text GSR-SCR p266, GSR-CR p712 | primary |
| C14-11 | Code 3, `000`, three: train entering block section. | GSR-WR GR 14.05 p388; same text GSR-SCR p266, GSR-CR p712 | primary |
| C14-12 | Code 4, `0000`, four: (A) train out of block section; (B) obstruction removed. | GSR-WR GR 14.05 p388; same text GSR-SCR p266, GSR-CR p712 | primary |
| C14-13 | Code 5, `00000`, five: (A) cancel last signal; (B) signal given in error. | GSR-WR GR 14.05 p388; same text GSR-SCR p266, GSR-CR p712 | primary |
| C14-14 | Code 6(A), `000000`, six: obstruction danger signal (general). | GSR-WR GR 14.05 p388; same text GSR-SCR p266, GSR-CR p712 | primary |
| C14-15 | Code 6(B), `000000—0`, six pause one: stop and examine train. | GSR-WR GR 14.05 p388; same text GSR-SCR p266, GSR-CR p712 | primary |
| C14-16 | Code 6(C), `000000—00`, six pause two: train passed without tail lamp or tail board. | GSR-WR GR 14.05 p388; same text GSR-SCR p266, GSR-CR p712 | primary |
| C14-17 | Code 6(D), `000000—000`, six pause three: train divided. | GSR-WR GR 14.05 p388; same text GSR-SCR p266, GSR-CR p712 | primary |
| C14-18 | Code 6(E), `000000—0000`, six pause four: vehicles running away in wrong direction on double line, or into the block section on single line. | GSR-WR GR 14.05 p388; same text GSR-SCR p266, GSR-CR p712 | primary |
| C14-19 | Code 6(F), `000000—00000`, six pause five: vehicles running away in right direction on double line. | GSR-WR GR 14.05 p388; same text GSR-SCR p266, GSR-CR p712 | primary |
| C14-20 | Code 7, sixteen strokes: testing. | GSR-WR GR 14.05 p388; same text GSR-SCR p266, GSR-CR p712 | primary |
| C14-21 | Every code is acknowledged with the same code: the table's "How acknowledged" column repeats its "How signalled" column in every row. | GSR-WR GR 14.05 p388; same text GSR-SCR p266, GSR-CR p712 | primary |
| C14-22 | Codes 3 and 4 need not be exchanged in a section with block-proving axle counters, or with track circuits giving complete track circuiting of the station yard, excluding non-running lines, at either end. WR and CR also note that each signal is given slowly and distinctly; SCR's copy does not print that note. CR's SR 14.05-1 applies the axle-counter note to "UFSBI (Universal Fails Safe Block Instrument) only". | GSR-WR GR 14.05 notes (1)–(3) p388; GSR-SCR GR 14.05 notes (1)–(2) p266; GSR-CR GR 14.05 notes (1)–(3), SR 14.05-1 p712 | primary |
| C14-23 | Each signal received is acknowledged by its authorised acknowledgement; none is acknowledged until clearly understood; a signal is not complete until acknowledged; if there is no reply, it is repeated at intervals of not less than 20 seconds until there is. | GSR-WR GR 14.06 p388; same text GSR-SCR p266 | primary |

### XIV-C · Register, authority to proceed, closing the section, tokens (GR 14.07–14.12)

| ID | Claim | Source | Conf |
|---|---|---|---|
| C14-24 | A Train Signal Register is kept by or under the Station Master. Every signal sent or received on the electrical block instruments, with its time, is entered right after acknowledgement by the person working the instrument; times are actual, a part of a minute counted as one; entries are in ink; nothing is erased: a wrong entry is struck through so it can still be read, and the right one written above it. | GSR-WR GR 14.07 p389; same text GSR-SCR p267, GSR-CR p714 | primary |
| C14-25 | On WR, the register also records the number of each token or tablet given to or received from a train, and is kept for 12 months after it is completed. | GSR-WR SR 14.07(1)(A), (2) p389 | primary |
| C14-26 | The Loco Pilot does not take his train from a block station without an authority to proceed: on double line, the last Stop signal taken "off"; on single line, a token for the block section taken from an electrical block instrument, a Line Clear Ticket signed by the Station Master, a document prescribed by special instructions, or, on sections with tokenless instruments, track circuits or axle counters, the last Stop signal taken "off". | GSR-WR GR 14.08 p389; same text GSR-SCR p268, GSR-CR p714 | primary |
| C14-27 | The Loco Pilot makes sure the authority is the proper one under the system of working, refers to the block section he is about to enter and, if written, is complete and signed in full in ink; if not, he does not start until it is put right. | GSR-WR GR 14.09 p390; same text GSR-SCR p269, GSR-CR p716 | primary |
| C14-28 | When the block section has been cleared by the train's arrival or the removal of the cause of blocking, the block station in advance closes it by giving the prescribed bell code signal. Before giving it, the Station Master satisfies himself that the train has arrived complete, or the cause has been removed, and that the conditions for giving Line Clear are met. | GSR-WR GR 14.10(1)–(2) p390; same text GSR-SCR p269, GSR-CR p716 | primary |
| C14-29 | Where a block-proving axle counter, or continuous track circuiting between the block stations with complete track circuiting of the receiving station's station section, is working and clearly shows the section clear and the train arrived complete, that indication is taken as the Station Master's assurance of complete arrival. | GSR-WR GR 14.10(4) p390; same text GSR-SCR p269, GSR-CR p718 | primary |
| C14-30 | On WR, the Station Master keeps a Train Intact Register (Form T/1410) and has the Guard sign in it that the train has arrived complete, or the obstruction is cleared, before he closes the block section. | GSR-WR SR 14.10 p391 | primary |
| C14-31 | An authority to proceed is given only by the Station Master, or a railway servant appointed by special instructions, after the prescribed procedure; to a train waiting to cross another, only once the other has wholly arrived and is clear of its line; with two engines, to the Loco Pilot of the leading one. | GSR-WR GR 14.11 p391; same text GSR-SCR p270, GSR-CR p718 | primary |
| C14-32 | With electrical token instruments, only the Station Master works them; a stopping train's incoming token is surrendered before its outgoing token is handed over, and goes into the instrument at once; a token is taken out no earlier than needed, its number entered in the register, and kept in his custody until issued; at the block station in advance the Loco Pilot gives it up and it is placed in that station's instrument. | GSR-WR GR 14.12 p392; same text GSR-SCR p270, GSR-CR p722 | primary |

### XIV-D · Failure, stations without instruments, Line Clear Tickets (GR 14.13–14.26)

| ID | Claim | Source | Conf |
|---|---|---|---|
| C14-33 | If the electrical block instruments, track circuits or axle counters fail, Line Clear is obtained through the electrical communication instruments, an entry to that effect is made in the Train Signal Register, and the train goes on a written authority to proceed bearing that remark. | GSR-WR GR 14.13 p392; same text GSR-SCR p271, GSR-CR p722 | primary |
| C14-34 | On WR, a placard "Block Failed" is hung on the failed instrument; the other means are used in a fixed order of preference (block telephone, station-to-station fixed telephone, other fixed telephones, control telephone, VHF sets), the order is never to be broken, and every train entry in the Train Signal Register during the failure is made in red ink. | GSR-WR SR 14.13(1)–(3) p392–394 | primary |
| C14-35 | On WR, Line Clear over those means is worked by exchanging private numbers and checking the previous train's details in red ink in the register; on the control telephone the Section Controller hears every exchange as a witness and records the two Station Masters, the train, the private number and the previous three trains. | GSR-WR SR 14.13(4)(A)–(B) p394, p397 | primary |
| C14-36 | If the instruments, track circuits or axle counters either side of an Intermediate Block Post fail, its Intermediate Block Stop signal is treated as defective, the post is deemed closed, and the section between the stations either side becomes one block section. | GSR-WR GR 14.14 p398; same text GSR-SCR p272, GSR-CR p724 | primary |
| C14-37 | Where electrical block instruments are not provided, the signals prescribed by special instructions are sent over the electrical communication instruments, and the Train Signal Register is kept there too. On WR, the rules for that working are in the Block Working Manual. | GSR-WR GR 14.15, 14.16, SR 14.15 p398; same text GSR-SCR p273 | primary |
| C14-38 | Train-working messages and written authorities to proceed are written on forms provided by the administration and bound in books; each describes its train; every train has its own enquiry and reply; each is written in ink and signed, not before it is needed; no part is sent or acted on until the whole is written, except to prevent an accident; none is destroyed within one month of issue. | GSR-WR GR 14.17–14.21 p398–399; same text GSR-SCR p273, GSR-CR p724 | primary |
| C14-39 | On single line, once a Line Clear has been cancelled, no train leaves in the opposite direction until a message has been received acknowledging the cancellation and stating that the train it was given for is and will be detained. | GSR-WR GR 14.22 p399; same text GSR-SCR p274, GSR-CR p726 | primary |
| C14-40 | At block stations without electrical block instruments, the Loco Pilot does not start without a Line Clear Ticket signed by the Station Master in his possession, and is given no authority to proceed until the prescribed procedure has been followed. | GSR-WR GR 14.23–14.24 p399–400; same text GSR-SCR p274, GSR-CR p726 | primary |
| C14-41 | When the authority to proceed is a Line Clear Ticket, because the instruments have failed or are not provided, it is in a prescribed format, bears a serial number recorded in the Train Signal Register with Up and Down numbers kept apart, and is printed on white paper in blue, with a watermark arrow pointing up or down. | GSR-WR GR 14.25 p400; same text GSR-SCR p277, GSR-CR p736 | primary |
| C14-42 | The use and operation of electrical block instruments is governed by special instructions issued with the Railway Board's prior approval; on WR they are in the Block Working Manual. | GSR-WR GR 14.26, SR 14.26 p400; same text GSR-SCR p277, GSR-CR p736 | primary |
| C14-43 | WR's Paper Line Clear Ticket, Form T/C 1425 (Up), Annexure D: serial number; number and description of the train; date and time; from the Station Master, to the Loco Pilot of the train; "The line is clear and you are authorised to proceed to" a named station; the last train's number and the station at which it cleared the section; a private number in words and in figures; an authority to pass the Last Stop signal at danger where it is interlocked with the block instrument, struck out if not needed; the Station Master's signature and stamp. Form T/D 1425 (Down), Annexure E, is its Down twin. | GSR-WR SR 14.25, Annexures D and E p404–405 | primary |
| C14-44 | One train on double line with block instruments, in an order read from the codes' own names: the station in rear calls attention (code 1) and asks "is line clear" (code 2); the station in advance gives Line Clear only if GR 8.02 to 8.04 allow it; the train starts on the last Stop signal "off", and the station in rear sends "train entering block section" (code 3); when the train has arrived complete, the station in advance sends "train out of block section" (code 4), which closes the section. Every code is acknowledged by repeating it. The rulebooks give the codes, the acknowledgement and the closing (C14-11, C14-12, C14-21, C14-26, C14-28), not this order; the order is the Block Working Manual's, not read (G-30). | GSR-WR GR 14.05, 14.06, 14.08, 14.10, applied | derived |
| C14-45 | Neither WR's nor SCR's chapter XIV draws a block instrument or a token. Their only drawings are forms: WR's Train Intact Arrival Register and Paper Line Clear Tickets (Annexures A, D and E), SCR's Paper Line Clear Tickets, Up and Down. Every page was rendered at 30 dpi and looked at on 2026-12-12; CR's pages were not. | GSR-WR p386–405; GSR-SCR p265–280 | primary |

---

## Track, rolling stock and operations — sections 2, 4 and 5 (`T-*`, `RS-*`, `OP-*`)

Written 2026-10-29 for `index.html` sections 2, 4 and 5. Method: web search in
the order IRPWM, IRSEM, RDSO, Railway Board; each document found was
downloaded and read as text with `pdftotext`, and page numbers are PDF
indexes like the rest of this file. The rule chapters already on disk
(`GSR-WR`, `GSR-CR`) were read again for crew roles and speeds.

**The Railway Board site was down for this pass.** Every `indianrailways.gov.in/railwayboard/` URL tried, from the IRPWM index to the 2023-24 Annual Report and the IRSOD correction slips, returned a "Site Under Construction" page or HTTP 403. Railway Board documents below come from copies on RDSO, ICF and zonal Indian Railways domains, and each Sources row says where its copy lives. CAG PDFs came back as HTML too, so no audit report is cited.

**Local copies, saved 2026-12-03.** `sources/` holds IRICEN's IRPWM-2024 corrected up to ACS-16 (532 pages), its 16 correction slips in `sources/irpwm-2024-acs/`, and the two 2020 copies in `sources/irpwm-2020/`. PDFs are git-ignored, so these exist only on this disk; IRICEN's Codes & Manuals page is the place to fetch them again.

**IRSEM was not searched.** Nothing in this pass is signal engineering: signalling (section 3) rests on the G&SR chapters above.

**Confidence in this chapter.** `primary`: an Indian Railways manual or rulebook, an RDSO or Railway Board document, a production unit's own page, or a Government of India release, read in full text. `secondary`: Wikipedia, IRFCA, a training institute's slides, or an official text seen only through a reproduction or a summary. `UNSOURCED` as above.

### T-A · Gauge, route groups, track structure (`IRPWM-2024` Ch 2)

| ID | Claim | Source | Conf |
|---|---|---|---|
| T-01 | Indian Railways' nominal broad gauge is 1676 mm. The track recording car measures gauge as a variation from it. | IRPWM-2024 para 507(4) p262; the Schedule of Dimensions is titled "1676 mm Gauge (BG)" (p31) | primary |
| T-02 | The 2020 redraft of the IRPWM omits metre and narrow gauge. For those, the old IRPWM, last reprinted July 2019, still applies. | IRPWM-2024 foreword p7, preface p9 | primary |
| T-03 | Metre gauge 1000 mm, narrow gauge 762 mm and 610 mm: no manual read states these figures. They rest on IRFCA's gauge letters and the page's own conversions (L-02). | — | UNSOURCED |
| T-04 | BG lines fall into **four groups, A to D**, by future maximum permissible speed: A up to 160 km/h; B up to 130 km/h; C the suburban sections of Mumbai, Delhi, Chennai and Kolkata; D up to 110 km/h. | IRPWM-2024 para 201 p61 | primary |
| T-05 | "Group 'D Special' or 'E' appearing anywhere in IRPWM shall be read as Group 'D'." The manual still contains such references: para 417 gives vertical-curve radii for "Group C, D & E" (T-24). The 2020 copy introduced the same four-group list as "six groups 'A' to 'E'". **The plan's "route groups A–E" is out of date.** | IRPWM-2024 para 201 Note p61, para 417 p183; IRPWM-2020 para 201 p59 | primary |
| T-06 | Track structure for passenger speeds above 110 km/h: 60 kg 90 UTS rail and PSC sleepers at 1660/km in both bands, with wider, heavier PSC sleepers at renewal above 130 km/h. Ballast cushion 300 mm (110–130 km/h) or 350 mm (130–160 km/h), 150 mm of it clean. Thick web switches on all turnouts. Level crossings interlocked up to 130 km/h; above 130 km/h, no level crossings. Fencing all along the track. | IRPWM-2024 para 202 p61 | primary |
| T-07 | Flat-footed 60 kg/m and 52 kg/m rails, to RDSO's IRS-T-12, are the predominant sections. 52 kg: 66.15 cm² section, 51.89 kg/m. 60 kg (UIC 60): 76.86 cm², 60.34 kg/m. | IRPWM-2024 para 203(1) p62–63 | primary |
| T-08 | The UIC 60 profile has been replaced by 60 E1 (76.70 cm², 60.21 kg/m); only the rail head top differs. | IRPWM-2024 para 203(1) p63–64 | primary |
| T-09 | Standard rail lengths are 13 m and 26 m; 65, 130 and 260 m lengths may be supplied on order. | IRPWM-2024 para 204(5) p65 | primary |
| T-10 | Main-line track renewals, doubling, new lines and gauge conversions use 60 kg/m rail of at least 90 UTS. | IRPWM-2024 para 205(1) p65 | primary |
| T-11 | Wooden, cast-iron and steel trough sleepers are obsolete. Mono-block pre-stressed concrete (PSC) sleepers are used predominantly, to IRS T-39 (plain track) and T-45 (turnouts); composite sleepers are being introduced on girder bridges and at points and crossings. | IRPWM-2024 paras 207–208 p68 | primary |
| T-12 | Each PSC sleeper is resistance-tested at manufacture and painted "FTC" (fit for track circuiting) or "NFTC". | IRPWM-2024 para 208(3)(b) p68 | primary |
| T-13 | Minimum sleeper density: 1660 per km for main-line works and passenger running loops, and for sidings above 50 km/h; 1540 per km for other loops and sidings up to 50 km/h. | IRPWM-2024 para 209(2)(a) p68 | primary |
| T-14 | PSC fastenings: the Elastic Rail Clip (silico-manganese spring steel, IRS-T-31), the grooved rubber sole plate (IRS-T-47), and liners. Glass-filled nylon liners (IRS T-44) are generally used in track-circuited locations. | IRPWM-2024 para 210 p69 | primary |
| T-15 | Approved "modern fastenings" may replace ERC fastenings in a phased manner, factory-fitted at the sleeper plant, to category C of EN 13481. | IRPWM-2024 para 210(A) p69 | primary |
| T-16 | Ballast is crushed stone to IRS-GE-1 (June 2016). Ballastless track may be used in tunnels, on viaducts, in station yards and in deep cuttings. | IRPWM-2024 paras 211, 211(A) p70 | primary |
| T-17 | Minimum ballast cushion under the sleeper at the rail seat: 300 mm for track renewals (350 mm where possible), 350 mm for doubling, gauge conversion and new lines, 300 mm for passenger running loops, 250 mm for other loops. Clean cushion under PSC sleepers never below 150 mm. | IRPWM-2024 para 212(2) p70–71 | primary |
| T-18 | Minimum formation width for new works on straight track: 7850 mm single line, 13160 mm double line. | IRPWM-2024 para 212(1) Note (i) p70 | primary |
| T-19 | SWR: expands and contracts throughout its length with temperature. LWR: a welded rail whose central part does not move longitudinally with temperature. CWR: an LWR continued through station yards, points and crossings included. | IRPWM-2024 abbreviations and terminology (43) p30 | primary |

### T-B · Curves, cant, gradients (`IRPWM-2024` Ch 4, Ch 8; `IRPWM-2020` para 402)

| ID | Claim | Source | Conf |
|---|---|---|---|
| T-20 | Maximum design cant: 185 mm on Group A and B routes, 165 mm on other routes, and 140 mm on any track with turnouts. On existing A and B track, 185 mm is decided case by case by the Chief Track Engineer. | IRPWM-2024 para 404(1)(d) p174–175 | primary |
| T-21 | Maximum cant deficiency: 75 mm for ordinary stock. "Nominated" stock may run at 100, 115 or 150 mm once oscillation trials pass and RDSO's speed certificate says so. Stock cleared for 150 mm is held to 115 mm on turnouts with the crossing on the outer rail and on expansion devices. | IRPWM-2024 para 404(2) p175 | primary |
| T-22 | Cant excess may not exceed 75 mm for any stock, worked out from the booked speed of goods trains. | IRPWM-2024 para 404(3) p175 | primary |
| T-23 | Desirable transition length is the largest of 0.0056·Ca·Vm, 0.0056·Cd·Vm and 0.72·Ca (metres, from cant and deficiency in mm and speed in km/h), rounded up to 10 m. The first two assume 50 mm/s rate of change; the third, a cant gradient of 1 in 720. | IRPWM-2024 para 405(1) p175–176 | primary |
| T-24 | A vertical curve is provided where grades differ by 0.4% or more; minimum radius 4000 m on Group A, 3000 m on Group B, 2500 m on "Group C, D & E". | IRPWM-2024 para 417 p183 | primary |
| T-25 | Where gradient plus curve compensation exceeds the ruling gradient, the grade is eased by (70/R)%, about 0.04% per degree of curve. The manual's worked example: a 1 in 200 ruling gradient on a 583 m curve flattens to 1 in 264. | IRPWM-2024 para 416 p183 | primary |
| T-26 | A curve board stands at the tangent point on the outside of each approach, giving the curve's radius, length, transition length (m) and maximum cant (mm). Curves with a restriction get separate speed boards for nominated stock and for other stock. | IRPWM-2024 para 407(1) p179 (no text layer; read from the page image) | primary |
| T-27 | Rail posts on the inside of the curve mark the beginning and end of each transition, "painted in red and white colours respectively". | IRPWM-2024 para 407(2) p179 (page image) | primary |
| T-28 | Cant is painted on the inside face of the inner rail's web at every versine station, from zero at the start of the transition, and at most every 250 m along a long circular curve. | IRPWM-2024 para 407(3) p179 (page image) | primary |
| T-29 | On ghat sections a second engine may be attached to bank the load. (The manual says this of material trains.) | IRPWM-2024 para 855(1) p379 | primary |
| T-30 | On CR, the Mumbai division's ghat sections are the NE ghat, Kasara–Igatpuri, and the SE ghat, Karjat–Lonavala. | GSR-CR SR 4.23-1, Note p346 (checked against page image) | primary |
| T-31 | The Bhor ghat (Karjat–Lonavala) climbs at 1 in 37. No manual or rulebook read gives the figure; the Wikipedia article states it without a citation. | WP-PKP | secondary |
| T-42 | Cant, or super-elevation, "is the amount by which one of the rail is raised with reference to the other rail of a track". On a curve "the level of inner rail of any curve is taken as reference level. The super-elevation is provided by raising the outer rail." | IRPWM-2024 terminology (33) p29; para 402 p175 (IRICEN copy, ACS-16); same text in IRPWM-2020 | primary |

### T-C · Turnouts (`IRPWM-2024` para 408, 426; `IRPWM-2020` para 426, 429)

| ID | Claim | Source | Conf |
|---|---|---|---|
| T-32 | GR 4.10 as reproduced in the IRPWM: speed over non-interlocked facing points never above 15 km/h; over turnouts and crossovers 15 km/h unless approved special instructions permit more. Over interlocked facing points, the speed the standard of interlocking permits. | IRPWM-2024 para 408(1) p179 (page image) | primary |
| T-33 | Turnouts on running lines that receive or despatch passenger trains: 1 in 12 curved switch or flatter. | IRPWM-2024 para 408(2)(a) p179 (page image) | primary |
| T-34 | 1 in 8.5 turnouts: only exceptionally, from straight track, with PCE approval; for emergency crossovers laid in the trailing direction only; as symmetrical splits at snag dead ends. Never taken off the inside of a curve. | IRPWM-2024 para 408(2)(b)–(e) p180 | primary |
| T-35 | Permissible speeds on curved-switch turnouts, as correction slip 11 (26.02.2026) rewrote para 408(4): 1 in 8.5 curved switch (over-riding and thick web), 15 km/h; 1 in 8.5 thick-web curved switch on an emergency crossover, 25 km/h for freight stock not in the Exception List; 1 in 8.5 symmetrical split with curved switches, 30 km/h; 1 in 8.5 thick-web symmetrical split, 40 km/h; 1 in 12 curved switch, 30 km/h; 1 in 12 thick-web curved switch, 40 km/h. Both 40 km/h rows need para 408(5) complied with. Speeds above 15 km/h only on turnouts laid on PSC sleepers. The manual as first issued gave 50 km/h for the 1 in 12 thick-web switch. | IRPWM-2024 para 408(4)(b) p183 (IRICEN copy, ACS-16); slip 11 p3 (`sources/irpwm-2024-acs/`); first issue para 408(4)(a)(i) p181 | primary |
| T-36 | RDSO standard layouts on PSC sleepers exist for 1 in 8½, 1 in 12, 1 in 16 and 1 in 20 turnouts (1 in 16 and 1 in 20 on 60 kg rail only). The manual gives no speed for 1 in 16 or 1 in 20. | IRPWM-2024 para 427 table p192; p195 in the IRICEN copy (ACS-16), unchanged | primary |
| T-43 | A turnout "is a geometrical installation of track to allow movement of train from one track to another track". It consists of three sub-assemblies: the switch assembly, the lead assembly and the crossing assembly, in that order in the para 426 figure. Depending on the side to which the train is diverted, a turnout is called left or right hand. | IRPWM-2024 para 426(1) and its figure p194; terminology (38) p29 (IRICEN copy, ACS-16); same text in IRPWM-2020 | primary |
| T-44 | The lead curve, or turnout curve, begins (usually) at the toe of the curved switch and runs up to the toe of the crossing. The turn-in curve joins the turnout curve, after the heel of the crossing, to the adjoining track. | IRPWM-2024 terminology (22) p27, (37) p29; para 426(2) p194 (IRICEN copy, ACS-16) | primary |
| T-45 | The switch's tongue rail houses against its stock rail; both are fabricated in workshop to RDSO drawings. A tongue rail that is badly twisted or bent and does not house properly against the stock rail, leaving a gap of 5 mm or more at the toe, is classed as worn or damaged. | IRPWM-2024 para 429(2)(a), (c)(ii), (f) p196 (IRICEN copy, ACS-16) | primary |
| T-46 | The crossing assembly holds the nose of crossing and the wing rails. Damage to the nose may come from tight gauge or from excessive clearance at the check rail; to keep wheels from hitting the nose, the check-rail clearance is kept between 41 and 45 mm on a fan-shaped turnout. Vertical wear on wing rails or nose may not exceed 10 mm. The para 426 figure draws two short rails with flared ends inside the two outer rails, opposite the crossing; the text names check rails, the figure does not label them. | IRPWM-2024 para 429(3)(a), (b), (e) p197; para 426 figure p194 (IRICEN copy, ACS-16) | primary |
| T-47 | The crossing angle is the angle between the gauge lines of the crossing, usually given by the number of the crossing, which is the cotangent of the angle. | IRPWM-2024 terminology (14) p27 (IRICEN copy, ACS-16) | primary |
| T-48 | Para 408(5), added by correction slip 11 (26.02.2026): 40 km/h is permitted on 1 in 12 turnouts and 1 in 8.5 symmetrical split turnouts laid with thick-web curved switches on PSC sleepers, with at least 150 mm of clean ballast cushion and all rail joints welded (the CMS crossing's joints may be fishplated). A turnout taking off from curved track may be held below 40 km/h. Turn-in and connecting curves need a speed potential of at least 40 km/h. | IRPWM-2024 para 408(5) p183 (IRICEN copy, ACS-16); slip 11 p3 | primary |
| T-50 | The manual spells out CMS as cast manganese steel (CMS), the crossings of turnouts, and SEJ as switch expansion joint (SEJ). | IRPWM-2024 abbreviations p23; terminology (34) p29 (IRICEN copy, ACS-16) | primary |

### T-D · Lineside posts and fouling marks (`IRPWM-2024` Ch 6)

| ID | Claim | Source | Conf |
|---|---|---|---|
| T-37 | Kilometre and gradient posts are preferably RCC, set at right angles to the track on the cess, with figures, arrows and letters in black on white. | IRPWM-2024 para 643 p309 | primary |
| T-38 | Section limit boards mark the ends of divisions, sub-divisions, sections and gang beats, black on white, on the same side of the line throughout a division; a board at an exact kilometre stands beside the km post. | IRPWM-2024 para 642 p308–309 | primary |
| T-39 | On electrified sections the kilometrage is painted or plated on the OHE masts by the Electrical department, black on white. Single plates face alternately up and down at 45° to the track; in deep cuttings and tunnels the numbers are repeated at cess level. | IRPWM-2024 para 644 p309–310 | primary |
| T-40 | A fouling mark is placed where the track centres close to 4.265 m (existing works whose normal spacing is 4.265–4.725 m) or to 4.725 m (all other cases). The loop's clear standing length and its wagon capacity are marked on it. | IRPWM-2024 para 650(2)–(3) p311–312 | primary |
| T-41 | The fouling mark is a stone or concrete block about 1500 × 250 × 125 mm, top edge rounded, top whitewashed, laid level with the top of the ballast; or scrap rail pieces set in concrete and painted white. | IRPWM-2024 para 650(4) p312 | primary |
| T-49 | Para 642(2), marked as from correction slip 12 (07.05.2026): as far as possible, a whole bridge, level crossing, curve or set of points falls within one gang beat with at least 50 m of approach track; at least 100 m of track beyond an SEJ falls within the same beat; in station yards a whole turnout, crossover, turn-in curve and the loop's trap point fall to the same gang. | IRPWM-2024 para 642(2) p344 (IRICEN copy, ACS-16) | primary |

### T-E · Level-crossing classes and the TVU census (`IRPWM-2024` abbreviations, paras 902 and 917)

| ID | Claim | Source | Conf |
|---|---|---|---|
| T-51 | Para 902(1), as correction slip 6 (18.08.2025) replaced it, classes level crossings "based on the volume of rail and road traffic". Special, for roads: TVUs greater than 50,000. 'A' class, for roads: TVUs "from 50,000 & up to 30,000"; or "Line capacity utilization 80% (on single line)" and more than 1000 road vehicles. 'B' class, for roads: TVUs "less than 30,000 and up to 10,000" and more than 750 road vehicles, subdivided into B1 (TVUs less than 30,000 and up to 25,000) and B2 (TVUs less than 25,000 and up to 10,000). 'C' class, for roads: all other level crossings for road not covered by the classes above. | IRPWM-2024 para 902(1) p429 (IRICEN copy, ACS-16, marked "ACS – 6"); slip 6 p3 (`sources/irpwm-2024-acs/`) | primary |
| T-52 | Para 902(2): level crossings over colliery, factory and other similar sidings where railway traffic is light may be dealt with according to local conditions, subject to the Commissioner of Railway Safety approving, in each case, the measures adopted for the safe working of trains. Slip 6 replaced only sub-para 902(1). | IRPWM-2024 para 902(2) p429 (IRICEN copy, ACS-16); slip 6 p3 | primary |
| T-53 | TVU stands for Train Vehicle Unit. | IRPWM-2024 abbreviations p25 (IRICEN copy, ACS-16) | primary |
| T-54 | A census of traffic at every level crossing is taken once every three years, over 7 days, and the total TVUs per day are worked out as train units × road vehicle units. A train, a road vehicle, a bullock cart or a tonga counts as one unit, a cycle rickshaw or auto rickshaw as half a unit, and a motorised two-wheeler as 0.25 unit. | IRPWM-2024 para 917(1) p436 (IRICEN copy, ACS-16) | primary |

### RS-A · Locomotives and traction

| ID | Claim | Source | Conf |
|---|---|---|---|
| RS-01 | RDSO groups the nine electric classes in its haulage booklet by control type: WAG-5A, WAG-5H, WAG-7, WAM-4 and WAP-4 are "Tap Changer"; WAG-9, WAG-9H, WAP-5 and WAP-7 are "Three Phase". | RDSO-PUB0002 index p3, section heads p3, p10, p17, p24, p31, p38, p45, p52, p59 | primary |
| RS-02 | Locomotive weights used in RDSO's load tables: WAG-5 (TAO motors) 118.8 t, WAG-5H 126 t, WAG-7 123 t, WAG-9 123 t, WAG-9H 132 t, WAM-4 112.8 t, WAP-4 114 t, WAP-5 78 t, WAP-7 123 t. | RDSO-PUB0002 table headers p5, p12, p19, p26, p33, p40, p47, p54, p61 | primary |
| RS-03 | RDSO's load tables assume a freight train of 59 BOXN (CC+8+2 t) plus a brake van, 5400 t, and a passenger train of 30 ICF coaches at 55 t, 1650 t. Wet rail is taken as 20% less adhesion. RDSO adds that permissible loads should be fixed by zonal railways' own load trials. | RDSO-PUB0002 introduction p2 | primary |
| RS-04 | The class-code scheme (W/Y/Z/N gauge, D/C/A/CA traction, M/P/G/S duty): no RDSO or Railway Board document read states it. L-01 to L-07 stay `secondary`. | — | UNSOURCED |
| RS-05 | 25 kV AC traction network-wide: no document read says so. C17-14 is Southern's SR. A Railway Board slip to the 2022 Schedule of Dimensions (ACS No. 1, 18.10.2022) amends a chapter on "25 kV AC electric traction", seen only as a search excerpt. | search excerpt | secondary |

### RS-B · Coaches: ICF, LHB, multiple units, Vande Bharat

| ID | Claim | Source | Conf |
|---|---|---|---|
| RS-10 | ICF, Chennai, was inaugurated by Jawaharlal Nehru on 2 Oct 1955; its furnishing division opened on 2 Oct 1962. | ICF-ABOUT | primary |
| RS-11 | ICF began making stainless-steel shells in 2012 and switched over completely in 2018. The technology came from Linke Hofmann Busch (Germany) by transfer of technology. ICF calls LHB coaches longer (more passengers), lighter, safer and more durable than "the erstwhile ICF Corten Steel coaches". An LHB division opened in 2014. | ICF-SHELL | primary |
| RS-12 | ICF's output: a record 4166 coaches in 2019-20; 3007 in 2024-25, including 14 Vande Bharat rakes (280 coaches) and 1830 LHB coaches; 79,000+ since 1955, as of October 2025. | ICF-ABOUT | primary |
| RS-13 | ICF builds LHB main-line coaches, Vistadome coaches, wide-body EMUs, mainline EMUs (MEMU), metro coaches, DMUs, accident relief trains (SPART), inspection cars (SPIC) and Vande Bharat trainsets. | ICF-SHELL | primary |
| RS-14 | Self-propelled stock (EMU, MEMU, metro, trainsets) is "Distributed Propulsion Rolling Stock" to ICF, needing traction equipment, a Train Control & Management System and automatic doors fitted. ICF commissions it under its own 25 kV OHE. | ICF-SHELL | primary |
| RS-15 | ICF's despatch list names LHB types by code, among them LWACCW, LWACCN, LWSCN, LWSCZ, LWSCZAC, LWFCZAC, LWFAC, LWFCWAC, LWCBAC, LWLRRM, LSLRD, LS, and the Vistadome LWCTZAC. It gives no key to the letters. | ICF-OUTTURN | primary |
| RS-16 | What the letters mean: L LHB, W vestibuled, G self-generating, F first class, S second class, AC air-conditioned; CN three-tier sleeper, CW two-tier sleeper, CZ chair car, CB pantry or buffet car. So LWACCW is AC two-tier (52 berths), LWACCN AC three-tier (72), LWSCZAC AC chair car (78 seats), LWFCZAC AC executive chair car (56), LWFAC AC first class, LWLRRM luggage-cum-generator-cum-brake van. The slides call the non-AC sleeper "LSCN", where ICF's list has LWSCN. | IRIMEE-COACH | secondary |
| RS-17 | The first Vande Bharat Express was announced as "India's first Semi High Speed Train", flagged off from New Delhi on the New Delhi–Kanpur–Allahabad–Varanasi route on 15 Feb 2019. The release, dated 14 Feb, says "tomorrow". | PIB-188609; date restated in PIB-VB-2026 p3 | primary |
| RS-18 | That train: maximum speed 160 km/h; 16 air-conditioned coaches, 2 of them executive class; 1,128 seats, more than an equal-length Shatabdi rake because the electrical equipment sits under the coaches; regenerative braking "can save up to 30%" of energy; designed and built in-house by ICF in 18 months. | PIB-188609 | primary |
| RS-19 | Vande Bharat is a self-propelled trainset, not locomotive-hauled. Version 2.0 first ran on 30 Sep 2022, Gandhinagar–Mumbai Central, weighing about 392 t against 430 t, with Kavach. All trainsets are designed for 180 km/h and operate at 160 km/h, subject to route readiness. The same note says the original was "designed for a maximum speed of 160 kmph", so the two design figures conflict. | PIB-VB-2026 p2–4 | primary |
| RS-20 | 164 Vande Bharat services were running by December 2025. The note uses "trains" in its summary and "services" in its body. | PIB-VB-2026 p1, p3 | primary |
| RS-21 | The Vande Bharat Sleeper: 16 AC coaches (one AC First, four AC Two-tier, eleven AC Three-tier), about 823 passengers, trialled to 180 km/h on Kota–Nagda; first service planned Howrah–Guwahati, "scheduled for introduction in January 2026". | PIB-VB-2026 p5 | primary |
| RS-22 | Whether the Sleeper entered service in January 2026: no source read after that date. | — | UNSOURCED |
| RS-40 | RDSO's buffer-stop specification designs for a passenger train whose coaches are at most 24,000 mm long, 3,660 mm wide and 4,381 mm high. | RDSO-BS §(a) p5 | primary |
| RS-41 | Coupler projection from the end of the coach: LHB centre buffer coupler 230 mm; Vande Bharat "SPC" 450 mm (the spec does not expand SPC); EMU, MEMU and DMU side buffers 560 mm; ICF centre buffer coupler 480 mm. A broad-gauge locomotive's centre buffer coupler is 641 mm long and its side buffer 635 mm. | RDSO-BS coach types p5–6 | primary |
| RS-42 | The specification's design-case passenger train ("Case 2 (Ideal)") is 25 vehicles, 1302.89 t gross: 1 first AC, 4 two-tier AC, 4 three-tier AC, 8 three-tier sleeper, 1 pantry car, 4 general (GC), 2 SLR and 1 locomotive of 117 t. | RDSO-BS §(a) matrix p5 | primary |
| RS-43 | An LHB coach is 23,540 mm long over its body. The slide prints a second figure, 21,337 mm, in brackets with no label. Read for games/cabin (traffic-pool.md P-153) and not re-opened here. | IRIMEE-LHB "major features" slide | UNCONFIRMED |
| RS-44 | 23,540 mm plus two 230 mm couplers is 24,000 mm over couplers, exactly RS-40's maximum. Derived; it rests on RS-43, so it is no stronger. | IRIMEE-LHB with RDSO-BS (RS-41, RS-43) | UNCONFIRMED |

### RS-C · Wagons (`RB-WMM-2015` tables 1.1–1.7)

Speeds are printed "loaded/empty". Every row is the 2015 position; the manual
defers to RDSO's later instructions.

| ID | Claim | Source | Conf |
|---|---|---|---|
| RS-30 | BOXN, the bogie open wagon designed for iron ore and coal: 20.32 t axle load, Casnub 22 NLB bogie, 75/80 km/h. | RB-WMM-2015 table 1.1 p14, intro p20 | primary |
| RS-31 | BOXNHL: 22.9 t axle load, Casnub 22 HS bogie, 75/100 km/h, stainless-steel (IRS M44) body. | RB-WMM-2015 table 1.1 p14 | primary |
| RS-32 | BCN, the bogie covered wagon: 20.32 t, 75/80 km/h. BCNHL: 22.9 t, 58 wagons to a rake, printed as 75/70 km/h, the empty speed below the loaded one, which the manual does not explain. | RB-WMM-2015 table 1.2 p15 | primary |
| RS-33 | BTPN, the bogie tank wagon for petroleum products: 20.32 t, Casnub 22 NLB, printed "80/75 Kmph (Loaded)". | RB-WMM-2015 table 1.5 p17 | primary |
| RS-34 | BLCA/BLCB, bogie low-platform container flats: 20.32 t, LCCF 20(C) bogie, 100/100 km/h. Bogies modified in 2007 for double-stack containers made the BLCAM/BLCBM: 22 t, 90/100 km/h. | RB-WMM-2015 table 1.6 p17 | primary |
| RS-35 | 25 t axle-load wagons run slower: BOXNEL 50/65 km/h; BOYEL and BOBRNEL "45+5/60+5". | RB-WMM-2015 tables 1.1, 1.4 p14, p16 | primary |
| RS-36 | BVZI, the brake van on ICF bogies, designed in 2000: 100 km/h, 5 m longer than the four-wheeled BVZC. | RB-WMM-2015 table 1.7 p17 | primary |
| RS-37 | Wagon code letters: B bogie, O open, C covered, F flat, T tank, BV brake van, N air-braked, HS high speed, EL enhanced loading, R rapid (bottom) discharge, X high-sided, Y low or medium sides. HL is "Higher Pay Load" in one IRIMEE deck and "Heavy load" in another. | IRIMEE-WAG; IRIMEE-CODES | secondary |

### OP-A · Train numbering

| ID | Claim | Source | Conf |
|---|---|---|---|
| OP-01 | Five-digit train numbers took effect on 20 Dec 2010. Existing mail, express and superfast trains, Rajdhani, Shatabdi and Duronto included, kept their numbers with a "1" prefixed. Special trains take a "0" prefix, Full Tariff Rate specials included. | PIB-65917; PIB-68597 | primary |
| OP-02 | Passenger trains take "5" (conventional), "6" (MEMU) or "7" (DEMU) before their four-digit number. Suburban services begin "3" in Kolkata, "9" in Mumbai and "4" elsewhere. | PIB-67228 | primary |
| OP-03 | The stated reason: over 11,000 passenger-carrying trains a day, where four digits allow 9,999. The September release says "more than 10 thousand". | PIB-67228; PIB-65917 | primary |
| OP-04 | "2" is used for long-distance trains once the "1" series runs out; "8" was for Suvidha trains. The second digit is a zone code, except that 2 marks Superfast, Shatabdi and Jan Shatabdi trains regardless of zone. IRFCA's zone list is internally inconsistent: SWR appears under both 6 and 7, NCR and WCR under two digits each. | IRFCA-NUM | secondary |
| OP-05 | Up and down trains usually differ by 1, as an odd and even pair, with exceptions near zone and division boundaries. | IRFCA-NUM | secondary |

### OP-B · Crew and control

| ID | Claim | Source | Conf |
|---|---|---|---|
| OP-10 | "Loco Pilot" means the engine Loco Pilot or any other competent railway servant for the time being in charge of driving a train. | GSR-WR GR 1.02(19) p29 | primary |
| OP-11 | "Guard" means the railway servant in charge of a train, including a Brakesman or anyone else doing a Guard's duties. | GSR-WR GR 1.02(28) p30 | primary |
| OP-12 | "Station Master" means the person on duty responsible for traffic within station limits, including anyone in independent charge of signals and of working trains under the system in force. | GSR-WR GR 1.02(53) p31 | primary |
| OP-13 | "Controller" means the railway servant on duty responsible for regulating traffic on a section that has speech communication. On WR, crew-booking clocks are set by GPS time from the Section Controller, Deputy Controller or on-duty SM. | GSR-WR GR 1.02(16) p29; SR 4.03 p148 | primary |
| OP-14 | Assistant Loco Pilots obey the Loco Pilot's lawful orders. After the engine is attached, the Loco Pilot obeys the Guard on starting, stopping and moving the train for traffic purposes, and the Station Master's orders. | GSR-WR GR 4.38, 4.39 p198 | primary |
| OP-15 | Railway Board renamed Guards "Train Managers" by RBE No. 07/2022 of 13.01.2022: Assistant Guard → Assistant Passenger Train Manager; Goods Guard → Goods Train Manager; Senior Goods Guard, Senior Passenger Guard and Mail/Express Guard → Senior Goods, Senior Passenger and Mail/Express Train Manager. Pay level, duties, recruitment, seniority and promotion were unchanged. | RBE-07-2022 | secondary |
| OP-16 | The rulebook did not follow. `GSR-WR`, corrected to CS No. 91 of 03.08.2023, says "Guard" throughout and never "Train Manager". | Search of the full GSR-WR text, 2026-10-29 | primary |

### OP-C · Speeds, timetable, caution orders

| ID | Claim | Source | Conf |
|---|---|---|---|
| OP-20 | Every train runs within the speed sanctioned for each section by special instructions. Sectional speeds and permanent speed restrictions are printed in the Working Time Table. | GSR-WR GR 4.08(1)(a)(b) p149 (GR 4.08(1)(a) replaced by CS No. 74, 17.08.2022) | primary |
| OP-21 | If the speedometer fails (the one on an electric loco, or both on any other), the maximum permissible speed and booked speed of coaching trains drop by 10%. | GSR-WR GR 4.08(1)(c) p149 | primary |
| OP-22 | On WR, an official who sees a Loco Pilot exceed the sectional speed, the maximum permissible speed for his class of train, or a restriction tells him at the next stop and reports to the Sr DOM/DOM and the Sr DME/DME or Sr DEE/DEE. | GSR-WR SR 4.08(2) p149 | primary |
| OP-23 | The Working Time Table is supplied to every station, Guard, Loco Pilot and Inspector of Way or Works who needs it, and to the Commissioner of Railway Safety. | GSR-WR GR 4.07(1)–(2) p149 | primary |
| OP-24 | On double line every train runs on the left-hand line unless special instructions say otherwise. | GSR-WR GR 4.06(1) p148 | primary |
| OP-25 | A Caution Order gives the kilometres affected, the reason and the speed, and is handed to the Loco Pilot at the stopping station short of the spot. It is on white paper in blue or black, headed "CAUTION ORDER" in bold, signed in full. None is needed for long-continued repairs already protected by notified fixed signals. On WR the form is T/409. | GSR-WR GR 4.09(1)–(3) p150–151; SR 4.09(1)A p151 | primary |

### OP-D · SPAD

| ID | Claim | Source | Conf |
|---|---|---|---|
| OP-30 | The Railway Accident Manual counts a SPAD as an "indicative accident", Class H: H-1 a passenger train, H-2 any other train, running past a Stop signal at danger without proper authority. Indicative accidents (classes F, G and H) are "serious potential hazards", not accidents in real terms. The Accident Manual itself was not read. | IRIMEE-ACC p1, p4 | secondary |
| OP-31 | Kavach, the Automatic Train Protection system, is certified to SIL-4 and brakes the train automatically to prevent collisions, overspeeding and signal passing at danger. | PIB-VB-2026 p2 | primary |
| OP-32 | Railway Board and zonal SPAD circulars (a 15-day crew-alertness drive, July 2025; SCR Fly Leaf No. 02 of 2025 with a 32-point action plan) were seen only as search excerpts. The SCR file returned HTML and then HTTP 404. | — | UNSOURCED |

---

## Kavach — automatic train protection — section 3 (`KV-*`)

Read 2026-12-12 for `PLAN-kavach.md` B1, from the three PDFs in `sources/kavach/` and four PIB releases; `sources/kavach/NOTES.md` gives each file's URL, host, hash and what was read. **The specification says what Kavach must do; it is not evidence of what fitted units do.** The training module is one division's material for its traffic staff, written to that specification, and rows citing it say "the module". Every page number is the PDF page. The body of the specification numbers its chapters one above its contents from chapter 11 on (KV-21); rows cite the body.

### KV-A · What Kavach is, and where its rules stand

| ID | Claim | Source | Conf |
|---|---|---|---|
| KV-01 | The specification sets out requirements for "KAVACH, The Indian Railway Automatic Train Protection System (formerly known as Train Collision Avoidance System)". The module gives the earlier name as the "Cab-signalling Train Collision Avoidance System (TCAS)". | RDSO-KAVACH-SRS 1.1 p11; SCR-KAVACH-TM 1 p6 | primary |
| KV-02 | The module: Kavach "is only an additional safety aid to the Loco Pilot"; its provision "shall, in no way absolve the railway staff of their responsibilities" for speed restrictions and signal aspects, and its operation "shall, in no way infringe or override the rules" of the G&SR. | SCR-KAVACH-TM 2.1 p7 | primary |
| KV-03 | The module: Kavach is provided on sections with Multi Aspect Colour Light Signalling controlled by relay or electronic interlocking. It also says that above 140 km/h an ATP system with cab signalling for SPAD mitigation is compulsory under IRSEM para 7.8.9, table 3; IRSEM was not read for this. | SCR-KAVACH-TM 1 p6 | primary |
| KV-04 | The module, signed 26.12.2024: "As on date, no G&SR amendment has been issued regarding Kavach." | SCR-KAVACH-TM 5 p24 | primary |
| KV-05 | The rulebooks and manual on disk do not name Kavach as a train protection system: the text of GSR-WR, GSR-CR and IRPWM-2024 contains neither "Kavach" nor "TCAS" (searched 2026-12-12). GSR-SCR has the word only in its Station Working Rules template, which lists "Appendix 'C' Anti Collision Device (Raksha Kavach) (as and when brought into force)" (p482) and asks that the procedure for stations "provided with Train Protection and Warning System and Anti Collision Device" be described (p478). | GSR-WR, GSR-SCR p478, p482, GSR-CR, IRPWM-2024, text searched | primary |
| KV-06 | The module: the Station Master's working of the Kavach panel at a Kavach station goes in Appendix C of that station's Station Working Rules. | SCR-KAVACH-TM 3.1 p13, FAQ 2 p25 | primary |
| KV-63 | The module's basic functions of Kavach, which "vary depending on the operational modes": it "automatically applies brakes if the loco pilot violates speed restrictions or fails to act in time to prevent Signal Passed at Danger"; it supervises speed continuously against the sectional speed, permanent speed restrictions and loop line speeds, with temporary restrictions to follow once their management system works; it shows the approaching signal's aspect and the movement authority in the cab; it whistles at level crossing gates in certain conditions. | SCR-KAVACH-TM 2.1 p7 | primary |

### KV-B · Its parts

| ID | Claim | Source | Conf |
|---|---|---|---|
| KV-07 | Kavach comprises a trackside subsystem, the Onboard Kavach unit, a network monitoring system and a temporary speed restriction management system; the trackside subsystem is RFID tags, the Stationary Kavach unit, Remote Interface Units, and tower and antennae. It works in electrified and non-electrified territory. | RDSO-KAVACH-SRS 3.1, 3.2, 3.4.1 p14 | primary |
| KV-08 | RFID tags are fitted on the sleepers between the rails in stations and block sections, duplicated at every place; normal tags are no more than 1000 m apart. Other tags mark level crossing gates (optional), adjacent lines and junctions. The module adds a tag for each signal, signal approach and turnout in a station yard. | RDSO-KAVACH-SRS 3.4.2.1, 3.4.2.2, 3.4.2.5–3.4.2.7 p14–15; SCR-KAVACH-TM 2.4 p11 | primary |
| KV-09 | A tag's location accuracy is 5 m, and the odometry error allowed grows by 5% of the distance travelled since the last tag read; between tags the Onboard unit works out its place from the distance travelled. | RDSO-KAVACH-SRS 3.4.2.4(b) p15, 3.5.4.4 p24 | primary |
| KV-10 | Stationary Kavach is a vital computer, a radio unit and the Station Master Operation and Indication Panel (SM-OCIP). It builds its messages from the interlocking's inputs, the adjacent Stationary Kavach, the speed restriction system and the Onboard units; its vital computer is at least two-out-of-two. The module puts it in the relay room or electronic interlocking room. | RDSO-KAVACH-SRS 3.4.3, 3.4.4.1 p16; SCR-KAVACH-TM 2.2 p9 | primary |
| KV-11 | Radio is UHF, 406 to 470 MHz. Towers stand at block stations, interlocked level crossing gates, IB huts and mid-section for automatic signals, normally 40 m high. Stationary and Onboard Kavach exchange messages every 2 seconds. The longest permanent radio dark zone allowed in one stretch is 100 m. | RDSO-KAVACH-SRS 2.2.7 p12, 3.4.8.5 p19, 3.4.8.8(b) p20, 9.2 p45; SCR-KAVACH-TM 2.2 p9, 2.5 p12 | primary |
| KV-12 | Onboard Kavach is a vital computer (at least two-out-of-two), two RFID readers in hot standby, two radio modems in hot standby, two Loco Pilot Operation cum Indication Panels (LP-OCIP, also called the Driver Machine Interface, DMI) per locomotive, and a Brake Interface Unit (BIU). | RDSO-KAVACH-SRS 3.5.1, 3.5.2.1 p21 | primary |
| KV-13 | The Loco Pilot's panel shows the signal aspect, the train length, the mode, the current, permitted, target and section speeds, the movement authority and the target distance; it has SOS, Common/ACK and Cancel push buttons. Its functions are verified and validated to SIL-2. | RDSO-KAVACH-SRS 3.5.5.2, 3.5.5.4 p25 | primary |
| KV-14 | The module's acronym table: ATP Automatic Train Protection; RFID Radio Frequency Identification; SIL Safety Integrity Level; SOS Save Our Souls; TCAS Train Collision Avoidance System; UHF Ultra-High Frequency; LP-OCIP Loco Pilot's Operation Cum Indication Panel; SM-OCIP Station Master Operation Cum Indication Panel; MA Movement Authority; EoA End of Authority. | SCR-KAVACH-TM acronyms p4 | primary |

### KV-C · What it checks, function by function

Each row gives the function as the specification's body heading names it, the tag printed in that heading, and its first requirement. The contents (p9) print the same tags.

| ID | Claim | Source | Conf |
|---|---|---|---|
| KV-15 | Full Supervision movement authority handling, SIL-4. Stationary Kavach sends the approaching signal's aspect, distance and identity, the next signal's aspect when the approaching one is off, the movement authority ("the distance for which the train is authorized to travel"), the train length and the track profile. The On Sight movement authority is non-SIL. | RDSO-KAVACH-SRS 5, p42 | primary |
| KV-16 | Determination of speed, SIL-4. Two pulse generators, each with two channels; a fault in either puts the Onboard unit in System Failure mode. | RDSO-KAVACH-SRS 6, p42–43 | primary |
| KV-17 | Direction, SIL-4. Found once the train has passed two different sets of RFID tags; with the track identification number it tells whether two trains are approaching each other, following, or going apart. | RDSO-KAVACH-SRS 7.2, 7.6 p43 | primary |
| KV-18 | Train length assignment, non-SIL. Measured from two track circuits at the entry to the block section, to within 25 m either way. | RDSO-KAVACH-SRS 8, p43–44 | primary |
| KV-19 | Train location, SIL-4. The Onboard unit sends its location to Stationary Kavach every 2 seconds. | RDSO-KAVACH-SRS 9, p45 | primary |
| KV-20 | Track profile supervision, SIL-4 in its heading. The chapter's clauses did not extract from the PDF's text and were not read. | RDSO-KAVACH-SRS 10, p45 | primary |
| KV-21 | Track conditions, non-SIL, marked "(F)": informs the Loco Pilot of special conditions ahead. The contents (p9) omit this chapter, so from here the body's chapter numbers run one above the contents'. | RDSO-KAVACH-SRS 11, p46 | primary |
| KV-22 | Prevention of signal passing at danger, SIL-4. On any conflict between signal aspect, point position, berthing track, aspect sequence and track identification number, Stationary Kavach sends the most restrictive aspect and cuts the movement authority. It sends an off aspect and Full Supervision movement authority for the Last Stop signal only when that signal is off and Line Clear is available. | RDSO-KAVACH-SRS 12.1, 12.3 p46 | primary |
| KV-23 | Protection of roll back, non-SIL. Brakes and warns if the train rolls back more than 5 m (configurable). | RDSO-KAVACH-SRS 13.1 p47 | primary |
| KV-24 | Prevention of head-on and rear-end collisions, non-SIL. Head-on: the Onboard units of both trains brake at once, with a warning, in absolute or automatic block sections. Rear-end: only the rear train brakes, to stop 300 m (block section, configurable) short of the train ahead, which does not brake. In station sections Stationary Kavach prevents collisions "with the help of SPAD and TIN conflict". | RDSO-KAVACH-SRS 14.1–14.3, 14.6 p47 | primary |
| KV-25 | When Stationary Kavach detects two Onboard units moving towards each other on the same track identification number in a block section, it sends each an SOS, and both trains are stopped by automatic braking. | RDSO-KAVACH-SRS 14.7 p47–48 | primary |
| KV-26 | Auto whistling on approach to a level crossing gate, non-SIL and optional. Continuous whistling from 600 m before the gate, configurable; none at standstill or in Standby, Isolation, Non-Leading or System Failure mode; the Loco Pilot can cancel it with Common/ACK. | RDSO-KAVACH-SRS 15.1, 15.5, 15.7–15.9 p48 | primary |
| KV-27 | Track identification number, "Non SIL". Every track has one; each block section has a unique one, repeated only after 50 km. | RDSO-KAVACH-SRS 16.1, 16.2 p48 | primary |
| KV-28 | The module sorts the protections in two. Category I, against inadequate braking by the Loco Pilot of his own locomotive (collisions due to SPAD, over-speeding, roll back), needs only that locomotive's Onboard Kavach working, and "the protections are guaranteed as claimed". Category II, against causes outside his locomotive (a derailed train infringing, routing inconsistent with the aspect, an SOS): "Such protections and their level of protection are not guaranteed." | SCR-KAVACH-TM 2.1 p8 | primary |
| KV-29 | The module: protection from head-on, rear-end and side collisions "works only between trains with locomotives having functional on board Kavach". Without Stationary Kavach's signalling information, two trains are protected from each other only when both carry Kavach and the section has RFID tags. | SCR-KAVACH-TM 2.1 p7, FAQ 4 p25 | primary |

### KV-D · How it brakes

| ID | Claim | Source | Conf |
|---|---|---|---|
| KV-30 | Kavach gives three brake commands: Normal (not for EMUs and other self-propelled vehicles), Full-Service and Emergency; for a light engine it adds the locomotive's own brake. | RDSO-KAVACH-SRS 3.5.6.1, 3.5.6.2 p26 | primary |
| KV-31 | The Brake Interface Unit never reduces the braking the Loco Pilot has applied; Kavach may add to it. Traction is cut when Kavach brakes and is enabled only after Kavach withdraws its command; the Loco Pilot must then work the traction notch again. | RDSO-KAVACH-SRS 3.5.6.3(b), (d) p27 | primary |
| KV-32 | The stopping targets, set at installation, nominal and configurable: 300 m short of the train ahead for rear-end collision prevention; for head-on, stop at once on detection or within 5000 m, whichever is less; short of the signal at danger for SPAD prevention. | RDSO-KAVACH-SRS 3.5.6.4(c) p27 | primary |
| KV-33 | The static speed profile is the fixed speed restriction for a stretch of track, at 5 km/h resolution; the dynamic speed profile is the speed-distance curve the train must follow to the end of its movement authority, from its braking characteristics and length. The End of Authority is where the target speed is zero. The Loco Pilot selects the train configuration at the start, which gives Kavach the braking characteristics. | SCR-KAVACH-TM 2.5 p12; RDSO-KAVACH-SRS 3.5.6.4(a), (b) p27 | primary |

### KV-E · Modes of Onboard Kavach, Version 4.0 (the module)

| ID | Claim | Source | Conf |
|---|---|---|---|
| KV-34 | Standby: the default on power-up. Supervises standstill only and applies the emergency brake on any movement; the Loco Pilot cannot move the train. From it he selects Staff Responsible or Shunt. | SCR-KAVACH-TM 4.2.1 p17 | primary |
| KV-35 | Staff Responsible: selected to start the train. Kavach supervises only a ceiling speed, the locomotive's maximum permissible speed; the Loco Pilot moves the train on his own responsibility, obeying signals and speed boards. After two RFID tags and a message from Stationary Kavach it enters On Sight. | SCR-KAVACH-TM 4.2.2 p18 | primary |
| KV-36 | On Sight: entered from Staff Responsible as above, at up to the maximum sectional speed; after radio is restored; at 15 km/h when the Loco Pilot overrides to pass a signal at "on" (except a Last Stop or IB signal); when a Calling-on signal is taken off. Passing one stop signal that is off moves it to Full Supervision. The module says the mode "is under review". | SCR-KAVACH-TM 4.2.3 p18–19 | primary |
| KV-37 | Full Supervision: entered when the track profile is held for 3000 m or to the end of the movement authority, whichever is less, valid radio packets are arriving, the movement authority is valid, and the train has passed one stop signal that is off. Supervises against the dynamic speed profile. Falls back to Staff Responsible when radio and profile are both lost, three tags in a row are missed, the territory exit tag is read, or the direction is unknown. | SCR-KAVACH-TM 4.2.4 p19 | primary |
| KV-38 | Limited Supervision: from Full Supervision when no radio packet arrives for 30 s in absolute block or 10 s in automatic block (configurable) but the track profile is held up to 3000 m. Still supervises the dynamic speed profile, roll-away and reverse movement, and obeys a station's SOS within 3000 m. | SCR-KAVACH-TM 4.2.5 p20 | primary |
| KV-39 | Trip: entered when the train passes a stop signal at "on" or the end of authority; the emergency brake is held until the Loco Pilot acknowledges. Post Trip: selected at standstill; it releases the brake, the G&SR rules for a signal passed at danger apply and the authorities must be obtained, and the Loco Pilot then overrides into On Sight to start. | SCR-KAVACH-TM 4.2.6, 4.2.7 p20–21 | primary |
| KV-40 | Reverse: at standstill, only where the rules allow reversing without changing cab; defaults 25 km/h, 500 m, 300 s. Non-Leading: for a slave engine, no supervision. Shunt: at standstill, 15 km/h within the station section; Stationary Kavach raises an SOS if the train crosses the shunting limits. | SCR-KAVACH-TM 4.2.8–4.2.10 p21–22 | primary |
| KV-41 | System Failure: entered on a fault; the Loco Pilot then isolates Kavach. Isolation: selected by the Loco Pilot when Kavach malfunctions; Kavach is cut off from the brakes and supervises nothing, and the panel shows that it is isolated. | SCR-KAVACH-TM 4.2.11, 4.2.12 p23 | primary |
| KV-42 | Kavach is to be isolated to send a train onto the wrong line of a double line (temporary single line working), for shunting beyond the station section, and during non-interlocked working. | SCR-KAVACH-TM 5 p24 | primary |
| KV-43 | The module's table of features by mode gives the speed beyond which Kavach brakes: Standby and Trip standstill; Staff Responsible the locomotive's maximum permissible speed; Full and Limited Supervision the dynamic speed profile; Post Trip 15, Reverse 25 and Shunt 15 km/h; Non-Leading, System Failure and Isolation none. On Sight is "Under Review". | SCR-KAVACH-TM 4.4 p24 | primary |

### KV-F · SOS and the Station Master

| ID | Claim | Source | Conf |
|---|---|---|---|
| KV-44 | The Station Master's panel has an LCD, SOS and health lamps, a buzzer, Common, Cancel and SOS push buttons and a non-resettable counter of SOS operations; nothing on it works unless the Station Master's key is turned to "IN". | SCR-KAVACH-TM 3.1, 3.2 p13–14 | primary |
| KV-45 | Manual SOS: the Station Master presses SOS and Common together, and every Kavach train within 3000 m of the station brakes automatically to a standstill. The Loco Pilot acknowledges to release the brakes; Kavach then holds the train to 30 km/h (configurable) until it passes the place the SOS came from. Speed is restored when the SOS is cancelled, when the train is more than 1500 m (configurable) from the source, or after three minutes with no SOS received from it. | SCR-KAVACH-TM 3.3 p15 | primary |
| KV-46 | An SOS is in addition to the G&SR: the Station Master still puts back signals already given and follows every G&SR procedure. | SCR-KAVACH-TM FAQ 3 p25 | primary |
| KV-47 | The Loco Pilot sends an SOS by pressing SOS and Common/ACK together on his panel, and stops it with Common/ACK and Cancel. | RDSO-KAVACH-SRS 3.5.5.5, 3.5.5.6 p25–26 | primary |
| KV-48 | Each failure shown on the panel is logged in a separate register and reported to the S&T department. A missing RFID tag fails no signal, since tags do not control lineside signals, but Kavach's supervision is lost there. | SCR-KAVACH-TM 3.5 p15, FAQ 1 p25 | primary |

### KV-G · Failures and fallback

| ID | Claim | Source | Conf |
|---|---|---|---|
| KV-49 | A radio failure is deemed after 30 s in absolute block or 10 s in automatic block with no packet, both configurable. After 6 s the signal aspect is blanked, but Full Supervision continues on the last movement authority. Past the timeout the unit drops to a degraded mode and asks the Loco Pilot to acknowledge; with no acknowledgement in 15 s (configurable) it brakes. One radio failing alone is logged, and the system works on the other. | RDSO-KAVACH-SRS 20.1 p54 | primary |
| KV-50 | Both RFID readers failing, both GPS receivers and the clock failing, the active cab's panel failing, or the two pulse generators disagreeing by more than 5 km/h, each puts the Onboard unit in System Failure mode. One reader failing alone is logged. | RDSO-KAVACH-SRS 20.2–20.5 p54–56 | primary |
| KV-51 | Once a situation needing the brake is detected and no further update arrives, braking starts, or continues, on the brake curve last received. An unexpected tag makes the unit brake; a missing tag does not. | RDSO-KAVACH-SRS 19.4, 19.6 p54 | primary |

### KV-H · Versions, sections and figures

Every figure keeps the verb its release uses. No release defines "installed", "implemented" or "commissioned" (KV-62).

| ID | Claim | Source | Conf |
|---|---|---|---|
| KV-52 | Field trials on passenger trains began in February 2016; three firms were approved in 2018-19 to supply Version 3.2; Kavach was adopted as the national ATP system in July 2020. | PIB-2287638 | primary |
| KV-53 | Version 3.2 runs on 1465 route km of South Central Railway; on that experience RDSO approved specification Version 4.0 on 16.07.2024. Version 4.0 adds location accuracy, signal aspect information in large yards, station-to-station Kavach links over optical fibre and a direct interface to electronic interlocking. | PIB-2287638; PIB-KAVACH-2026 p5 | primary |
| KV-54 | The specification read is Amendment 3, "Effective from 07.06.2024", a PDF created 24.06.2024. PIB and the module date Version 4.0's specification 16.07.2024. A later amendment may change a clause read here; none was found. | RDSO-KAVACH-SRS p1; SCR-KAVACH-TM 1 p6; PIB-2287638 | primary |
| KV-55 | Version 4.0 commissioned before 30.01.2026, 834 route km: Palwal–Mathura–Nagda 633 and Howrah–Bardhaman 105, and 96 on Bajwa (Vadodara)–Ahmedabad. On 30.01.2026, 472.3 more: Vadodara–Virar 344, Tuglakabad Junction Cabin–Palwal 35 and Manpur–Sarmatanr 93.3, for 1306.3 across five zones. | PIB-2221011 | primary |
| KV-56 | By 26.03.2026 Kavach was "recently" commissioned on 190 route km of Prayagraj–Kanpur, on the Delhi–Howrah corridor. | PIB-2245720 | primary |
| KV-57 | PIB, 06.02.2026: Kavach "implemented on more than 2,200 route kilometres"; Version 4.0 "covers 1,306.3 route kilometres across five Indian Railways Zones". The same note says the January 472.3 route km were "installing", where PIB-2221011 says "commissioned". | PIB-KAVACH-2026 p1, p7 | primary |
| KV-58 | PIB, 26.03.2026: Kavach "installed on 3,103 Route Km", with work in progress on 24,427; "1,638 route kilometers have already been commissioned on key corridors"; "installed on 4,277 locomotives", with work in progress on 8,979. | PIB-2245720 | primary |
| KV-59 | 1638 + 1465 = 3103: the release's "installed" route km equal its "commissioned" Version 4.0 route km plus Version 3.2's South Central Railway route km. The release does not say so. | PIB-2245720; PIB-KAVACH-2026 p5, added | derived |
| KV-60 | PIB, 22.07.2026, relaying a Lok Sabha reply: Version 4.0 "commissioned on 2490 Route Kilometres as on 13.07.2026", 1344 on Delhi–Mumbai and 1146 on Delhi–Howrah; "Installation of Track side equipment 7,721RKm"; "Provision of Kavach in Loco 6,045 Nos."; trackside work taken up on 21,937 route km, and on 7435 locomotives and 1200 EMU/MEMU trains; Rs 3874.9 crore spent to June 2026. | PIB-2287638 | primary |
| KV-61 | PIB, 12.08.2026: "The Kavach Version 4.0 has been commissioned on 2,633 route km as of July 2026." No later release was found on 2026-12-12. | PIB-2298526 | primary |
| KV-62 | None of these releases defines "installed", "implemented" or "commissioned". The 22.07.2026 reply prints trackside equipment installed on 7721 route km beside 2490 commissioned, so on its own figures the two words differ by 5231 route km. | PIB-2287638; PIB-2245720; PIB-KAVACH-2026, compared | derived |

---

## Gaps — what the plan names but these chapters do not source

Nothing in this list may go on the page as a fact until a source is found and
it moves into a table above. Each line says where to look next.

| ID | Item in `PLAN-rails.md` | What the read found | Conf |
|---|---|---|---|
| G-01 | Colours of the OHE boards (neutral section, DJ, panto) | Fig 4–9 on p476 are black-and-white line drawings; neither G&SR text nor DFC GR 268 states a colour. Needs the ACTM. | UNSOURCED |
| G-02 | "DJ open / DJ close" as board names | G&SR says only "switch off and switch on power" (SR 17.07(i)). "DJ" (the loco's main circuit breaker) does not appear in Ch XVII. Name the boards "power off / power on" unless the ACTM confirms "DJ". | UNSOURCED |
| G-03 | "Power-block limit" board | Not in Ch XVII or its figures. Needs the ACTM. | UNSOURCED |
| G-04 | "Danger 25000 V" board | Not found. GR 17.05(1) requires "caution notices" at vulnerable places but gives no wording. | UNSOURCED |
| G-05 | Whistle board "C/F" | Not found in `GSR-SR`; SR 4.50(ii) knows only "W/L" and "W". May be another zone's or an older board. | UNSOURCED |
| G-06 | Fusees (flare signals) | GR 3.65 was rewritten by C.Memo 1/2010 to a red flashing hand lamp or red flag; the amended text does not mention fusees (C3-193, C3-194). Show fusees only as historical, if at all. | UNSOURCED |
| G-07 | Fig 3 on p476 (a signal lever, "signal lever number painted yellow", marked "A") | No Ch XVII rule refers to fig 3, so its purpose is unstated. Cut. | UNSOURCED |
| G-08 | Calling-on lamp colour on open lines | GR 3.13 doesn't name it; the drawing is pale. Only GR-DFC 28(1) says "miniature yellow" (C3-76, C3-77). Show it as the DFC wording, not as the open-line rule. | primary (DFC only) |
| G-09 | Engineering boards: caution, speed, termination and stop indicators; LC approach boards | **Closed 2026-10-29, except road-side LC signs.** Placement and meaning come from GR 15.09 (C15-01 to C15-09). Shape, size, colour and lighting come from three zones' SRs and drawings (C15-11 to C15-29). Working rules are C15-30 to C15-41. The driver-facing LC approach board is the whistle board, under SR 4.50 and SR 16.03 (C4-47 to C4-50, C16-01 to C16-03). Draw one zone's set and name it: sizes differ by zone, and GR 15.09(4) allows that. Road-side LC boards (speed-breaker board, rumble strips) are named in the inspection form but never described (C16-04); they need the IRPWM or IRC road-sign codes. | primary (road-side LC signs UNSOURCED) |
| G-10 | Fouling mark, km/gradient/curve posts, height gauge | **Partly closed 2026-10-29.** Fouling mark: definition and the Guard's and Loco Pilot's duties (C1-01, C4-51, C4-52). Height gauge: GR 16.11 (C16-05). **Still unsourced:** what a fouling mark looks like on the ground, and every kilometre, gradient and curve post. None of `GSR-WR`, `GSR-SCR` or `GSR-CR` describes them (C16-06). Needs the IRPWM. Until then the catalogue shows the fouling mark as a rule with no drawing, and leaves out the three posts. **Further closed 2026-10-29 by `IRPWM-2024`:** fouling-mark block and placement (T-40, T-41); km and gradient posts, black on white (T-37); curve boards and tangent-point rail posts (T-26, T-27). Neither manual gives a drawing or size for the km, gradient or curve posts, so their shapes stay undrawn. **Closed for the fouling mark 2026-10-30:** the catalogue draws the block from T-40 and T-41, and lists the kilometre, gradient and curve posts and the transition rail posts as rules without drawings. | primary (post shapes and sizes UNSOURCED) |
| G-11 | Shunting Warning Board | **Partly closed 2026-10-29.** The rule behind it is GR 8.09 (C8-23). A warning board for that shunting exists in SCR's SR 8.09.1(2): "A Board … in rear of the Outer signal or Home signal … to warn the Loco Pilots of approaching trains that such shunting is permitted" (C8-25). That SR gives no name, shape, colour or legend. WR's SR 8.09 provides no board (C8-24), and CR has no SR 8.09. Southern's SR 8.09(ii), the one the old index pointed to, could not be read, because the `GSR-SR` file is gone. The name "Shunting Warning Board" and any drawing stay UNSOURCED. The page may say a board warns of this shunting on SCR, unnamed and undrawn. | primary (SCR, unnamed); name and appearance UNSOURCED |
| G-12 | Other zones' SR values (Distant at 2000 m, Warning Boards at 1000/1400 m, whistle and bell codes) | Only Southern Railway's SRs were read; the ECR copy is a placeholder page. Every "On SR" row stays zone-scoped on the page. | n/a |
| G-13 | Any primary source for the locomotive rows | Nothing in the chapter above was checked against RDSO, CLW, DLW, BLW or PLW datasheets, so all 60 spec rows and the scheme are `secondary`. **Partly closed 2026-10-29:** `RDSO-PUB0002` gives weights and tap-changer or three-phase control for nine electric classes (RS-01, RS-02). Power, speed, wheel arrangement, builders, every diesel row and the scheme (RS-04) remain `secondary`. | secondary (RS-01, RS-02 primary) |
| G-14 | Places where a source disagrees with itself | WAG-12B: the infobox prints 12,000 hp and 9,000 kW, but 12,000 hp is 8,948 kW. WCAM-3: infobox says 105 km/h, the article's own table says 130 km/h on AC. WAG-5: three speeds (105, 100, 80 km/h) with no label saying which is service, so the page states none. WDS-6: 1,400 hp maximum was not cross-checked against any other source. | UNCONFIRMED |
| G-15 | The post-2002 digit and letter rules | Stated only by IRFCA. The table contradicts the letter rule once: WP-WDP-4 lists the WDP-4B at 4,500 hp where 4 + B predicts 4,200 hp. Whether a class is pre- or post-2002 is not given for most classes, so the decoder does not apply the band rule to a class missing from the table. | secondary |
| G-16 | Route groups "A–E" (plan, section 2) | `IRPWM-2024` has four groups, A–D, and reads "D Special" and "E" as D (T-04, T-05). Para 417 still prints "Group C, D & E". The page should show four groups and note the leftover references. | primary |
| G-17 | Metre and narrow gauge in mm | `IRPWM-2024` covers BG only (T-02); no MG or NG manual was found (T-03). Needs the old IRPWM (reprinted July 2019) or an MG/NG Schedule of Dimensions. | UNSOURCED |
| G-18 | Speeds over 1 in 16 and 1 in 20 turnouts | Layout drawings exist (T-36); no speed is given anywhere read. | UNSOURCED |
| G-19 | Coach and wagon code keys from an issuing body | ICF lists the coach codes (RS-15) and the Railway Board wagon manual lists the wagon types (RS-30 to RS-36), but the letter keys come only from IRIMEE training slides (RS-16, RS-37), one of them copied from IRFCA. The Board's "transportation code" letters sit on the unreachable Railway Board site. | secondary |
| G-20 | Train number second digit (zone code) | Only IRFCA (OP-04), whose list contradicts itself. The Railway Board circular "Five Digit Train Numbering Scheme", 09.09.2010, is listed in the Board's index (search excerpt) and was not read. | secondary |
| G-21 | SPAD definition and procedure network-wide | The Accident Manual's Class H comes through a training note (OP-30). The only primary SPAD procedure in this ledger is Southern's (C3-226). Board circulars were not read (OP-32). | secondary |
| G-22 | Bhor ghat ruling gradient | 1 in 37 only from an uncited Wikipedia line (T-31). CR's ghat working rules were not searched for a gradient. | secondary |
| G-23 | 25 kV AC as the network standard | Only Southern's SR (C17-14) and an IRSOD slip seen as an excerpt (RS-05). | secondary |
| G-24 | IRPWM correction slips after September 2024 | Closed 2026-12-03. `IRPWM-2024` was rechecked in IRICEN's copy corrected up to ACS-16 (30.09.2026), with the 16 slips: every T-row's figures appear in their corrected paragraphs except T-35, which slip 11 changed (now T-35 and T-48); slip 12 added para 642(2) (T-49); slip 13 dropped the 1 in 80 and 1 in 100 gradients from the manual's catch- and slip-siding definitions, which no row took from the manual (C3-163 rests on `GSR-SR`). A slip after ACS-16 is not reflected. | primary |
| G-25 | Vande Bharat Sleeper in service | Planned for January 2026 (RS-21); no later source read (RS-22). | UNSOURCED |
| G-26 | Intermediate Starter: what it is and where it stands | GR 3.10 names only the Starter and Advanced Starter (C3-236). The Intermediate Starter appears only in zonal rules and forms (C3-237 to C3-240), and none of `GSR-WR`, `GSR-SCR` or `GSR-CR` defines it. That it is a starting signal between the Starter and the Advanced Starter is read from those rules, not stated. | UNSOURCED |
| G-27 | Signal drawing details no row settles (PLAN-signals.md, 2026-12-04) | Drawn as each caption states: a Warner arm's paint (drawn yellow, as the Distant's; C3-09); which yellow lamp shows Caution on the three-lamp Distant (C3-32 gives only the lamp order; drawn as the lower); the Inner Distant's head apart from the Distant's (drawn as C3-32's); the Routing signal's place (C3-59 gives only its purpose); a co-acting pair's look (C3-85 describes it, no copy read draws it); doll heights on a bracket post (C3-110 says only that the main-line signal is highest); the back-light's housing (C3-248); on Southern Railway, the directional row's lamp count and angle and any sample route (C3-106 to C3-108). The combined heads are G-27's too, and C3-249 records the pages searched for them. | UNCONFIRMED |
| G-28 | A real class A, C, D or Special station, from its Station Working Rules (PLAN-expansion.md A5, B7; 2026-12-11, narrowed 2026-12-12) | Five East Coast Railway Station Working Rules were read on 2026-12-12 (ST-208 to ST-212), and all five are class B. Three web searches, on 2026-12-11 and 2026-12-12, found no Station Working Rules of a class A station: every result was a class B station or a cabin's rules (Bacheli A cabin; Waltair marshalling yard's A and B cabins). No class C, D or Special station's rules were searched for. The `eastcoastrail.indianrailways.gov.in` host serves a "Site Under Construction" page for its files; the same file names open on `oldeastcoastrail.indianrailways.gov.in`. | UNSOURCED |
| G-29 | Southern Railway's SR 1.03, the Subsidiary Rule under GR 1.03 (PLAN-expansion.md B3; 2026-12-11) | Not read. Section ST-A (2026-11-23) read GR 1.03 and the Subsidiary Rules under it in `GSR-WR`, `GSR-SCR` and `GSR-CR` only; its intro says `GSR-SR` was not in this folder then. Later rows cite `GSR-SR` (C3-119 to C3-124), but no row cites its SR 1.03, so Southern's wording of a Special class, if it has one, is not known here. | UNSOURCED |
| G-30 | The Block Working Manual: the order in which two block stations exchange the bell codes, and what the block instrument shows at each step (PLAN-block-working.md A4, B1; 2026-12-12) | No open-line Block Working Manual has been read. On 2026-12-12 three web searches found none on an Indian Railways host: the copies found were DFCCIL's 2020 manual for the freight corridor, a North Western Railway correction slip on a crew site, and Scribd uploads of unclear zone. WR's SR 14.01(2), 14.15 and 14.26 put the procedure in the manual. The page's step-by-step order is therefore `derived` from the codes' names (C14-44). | UNSOURCED |
| G-31 | Kavach beyond the documents read (PLAN-kavach.md B1; 2026-12-12) | How Kavach performs in service: no source read assesses it, and no row says it prevented or would have prevented any accident. Not read: the specification's annexures (A1 mode transitions, O braking algorithm, B the Loco Pilot's display), any amendment after Amendment 3 (KV-54), IRSEM para 7.8.9 (KV-03), the Lok Sabha's own copies of the answers (`eparlib.sansad.in` timed out twice), and any PIB release after 12.08.2026. | UNSOURCED |
