# Indian Railways, end to end

One offline page that teaches Indian Railways to enthusiast depth: track,
signalling, stations, rolling stock, operations, the organisation from Railway
Board down to the division, and a catalogue of 144 signs, boards, hand signals,
whistle and bell codes. Six interactive pieces sit inside it: a signal simulator,
a zone and division map, a loco class decoder, a self-check quiz, a table of
every locomotive class (139 rows) and a table of every railway body (169 rows
and 216 historic companies). Sixteen drawings show how the parts fit, from one
train passing one station at the top of the page to the chart of a division,
and section 3 draws and explains every fixed-signal type in a block of its own.
Every figure on the page traces to one row of
`research.md`, a 1,333-row fact ledger read from the General and Subsidiary
Rules of four zones, the 2024 Permanent Way Manual, the Signal Engineering
Manual where it opened, PIB releases, CAG audit reports and RDSO publications.
Where only Wikipedia or an enthusiast site gave it, the row says so and the page
tags it.

A second page, `network.html`, maps every mainline line and station in India
from OpenStreetMap: 8,090 stations, 1,237 halts and 56,061 line ways, with the
date OpenStreetMap's data was at and its age printed above the map.

## How to run it

Open `index.html`, or `network.html` for the map. Both run from `file://` with the internet off. There is no
build step and no server, and it makes no network request. A copy is served at
<https://talon270.github.io/rails/>.

The proof scripts need Playwright once:

```sh
python3 -m venv .venv
.venv/bin/pip install -r requirements.txt
.venv/bin/playwright install chromium
```

Then, from `rails/`:

```sh
.venv/bin/python -B build/verify_rails.py      /path/to/screenshots   # 491 checks, about 5 min
.venv/bin/python -B build/verify_reference.py  /path/to/screenshots   # 45 checks, about 3 min
.venv/bin/python -B build/verify_network.py    /path/to/screenshots   # 105 checks
```

`verify_network.py` also times the page at 390 px with the CPU slowed 4x, a
mid-range phone. Load: no layout shift (under 0.01) and the skeleton's bars only
after 200 ms; the time to a drawn map is printed, not gated (569 to 1,124 ms
across runs on 2026-12-04). Redraw: a click on "Show all of India" to the second
frame, the median of 5, gated at 200 ms, web.dev's "good" line for Interaction
to Next Paint. The first target, 100 ms, was a guess, and it is met about half
the time: 15 runs gave a median of 100 ms and a range of 87 to 181. Every attempt
to speed it up, kept or reverted, is in `PLAN-network.md`.

**The browser build must match the Playwright version.** Playwright looks for
one exact Chromium build, and `pip install` pulls the newest Playwright, so the
venv's copy can drift from the browser in `~/.cache/ms-playwright`. On
2026-11-15 the venv had Playwright 1.64.1, which wants
`chromium_headless_shell-1248`, while only build 1255 was cached, and
`verify_rails.py` died at `pw.chromium.launch()` before running a check. If you
see `Executable doesn't exist`, run `.venv/bin/playwright install chromium`
(about 150 MB), or run the same two commands with system `python3 -B` in place
of `.venv/bin/python -B` when the system Playwright matches the cached build.
Run that way on 2026-11-15, both scripts passed: 400 and 32 checks, 0 failed.
On 2026-11-23, after stations, every loco class and every railway body were
added, they passed 442 and 32, 0 failed; the venv still lacked its browser build.
On 2026-12-02, after the restyle, they passed 442 and 37. On 2026-12-03, with all
eleven drawings in, they passed 442 and 45, 0 failed. Later that day, after
`PLAN-round2.md`, they passed 447 and 45: the quiz gained its drawing cards and the
organisation section joined the citation check, which now reads 579 citations in
789 sentences, up from 484 in 635. After the turnout and cant drawings they passed
447 and 45 again, with 586 citations in 800 sentences. After the
correction-slip recheck on 2026-12-04 they passed 447 and 45 again, with 595
citations. After the signal walk-through (`PLAN-signals.md`) the same day they
passed 451 and 45, with 888 citations, and the 11 px label check covered 48
drawings. After the station-class rebuild (`PLAN-expansion.md`, round 1) on 2026-12-12 they
passed 465, 45 and 105, 0 failed; after block working (`PLAN-block-working.md`) the same day, 475 and 45; after Kavach (`PLAN-kavach.md`), 491, 45 and 105. Run them in the foreground: on this 6 GB
machine a background run was once stopped for low memory. `verify_rails.py` keeps
only the top 40,000 px of its full-page pictures, because a capture of the whole
86,000 px page at 1920 px never finished; since the Kavach block `verify_reference.py`
cuts each section picture the same way, because section 3 at 390 px is about 99,000 px.

Both exit 0 only if every check passed. Screenshots default to
`/tmp/rails-shots`. Run them one at a time: run side by side, three Chromium
instances on this machine timed out the 1920 px full-page screenshot.

`build/make_fonts.py` writes `css/fonts.css`: Archivo Black, Inter and JetBrains
Mono from `fonts/`, inlined as `data:` URIs so the page needs no network for its
type. Run it again only if a file in `fonts/` changes; each font's OFL licence sits
beside it.

`build/make_outline.py` rebuilt `data/india-outline.js` once, from Natural Earth.
It never needs running again unless the outline changes.

`build/make_network.py` rebuilds `data/network.js` from OpenStreetMap through the
Overpass API, in 64 tiles of 4° cached in `~/.cache/rail/network/`; `--refresh`
fetches every tile again. With `make_outline.py`, it is one of the two scripts
that touch the network. **A failed rebuild never replaces the file.** A tile that
fails on both endpoints, a reply with a `remark` or no `timestamp_osm_base`,
fewer than 8,500 stations or 50,000 line ways, or a file over 4 MB keeps the old
`data/network.js` and exits 1. `--tile south,west,north,east` tests the build on
one tile and never replaces an all-India file. `python3 -B build/check_make_network.py`
attacks those guards with no network (16 checks).

## What is on the page

| Part | What it does |
|---|---|
| The whole system | One train approaching a block station, each part a link to the section that explains it |
| 1 The network in numbers | Only the network figures some document actually gives, each with the year it describes |
| 2 Track | Gauge, route groups, rails, sleepers, turnouts, curves and cant, km and gradient posts, fouling marks |
| 3 Signalling | Block sections and overlaps; how Line Clear passes, with GR 14.05's bell code, the Train Signal Register, the authority to proceed and the Paper Line Clear Ticket; the six systems of working; the aspects; then 32 blocks, one per signal type in six families, each with its drawings, where it stands and a four-part explanation; route-by-route aspect sequences; markers, level crossings; Kavach: its parts, each function with the rating RDSO's specification gives it, how it brakes, its modes, the Station Master's SOS, what happens when it fails, and where it is fitted, each figure with its release's own word and date |
| Signal simulator | An absolute-block station and a 3- or 4-aspect automatic section; aspects derive from track occupancy at every step. Under 680 px the drawing turns so the track runs down the page |
| 4 Stations | What a class A, B, C, D or Special letter decides and the rulebook's own layout for each, the fewest signals per class, four worked cases, five real class B stations from their working rules, how the four class-like scales differ (station class, NSG to HG category, route group, level-crossing class), the old A1 to F, what names say, the four standards of interlocking, PI, RRI and EI, a drawn relay panel, track circuits and axle counters, four Delhi stations from `games/cabin`, and New Delhi |
| 5 Rolling stock | The class-code scheme, loco classes, 25 kV traction, coach and wagon codes, how long a coach is |
| Loco code decoder | Type `WAG-12B`: gauge, traction, duty, series and variant, specs for 15 classes, and the class's row in the every-class table; a steam code such as `WP` finds its steam row |
| Every locomotive class | 84 diesel and electric classes from Wikipedia's tables, 52 standard steam classes, 3 named only in prose; chips by table and status, a text filter, a `#loco-…` link per row |
| 6 Operations | Train numbering, timetables, crew, control, caution orders, SPAD |
| 7 Organisation | Ministry, Railway Board, IRMS, zones and divisions, divisional officers, CRS, RPF |
| Zone and division map | 72 dots on an India outline (70 divisions and Konkan Railway's 2 regions), with the same rows listed in full under the map |
| The network map (`network.html`) | Every OpenStreetMap station, halt and mainline way in India, coloured by gauge; drag, wheel, pinch and keys; Ctrl K by code or name; a card per station, linked as `#NDLS`, or as `#osm-<node id>` for any station, which survives a code becoming shared; the snapshot date, its age and tag coverage |
| Every railway body | 19 zonal railways (from `data/zones.js`), 100 bodies under the Ministry in six groups, 50 metro, regional, high-speed, monorail and tram systems, and 216 historic company names |
| 8 Signs and lights catalogue | 144 entries in 6 categories, filterable, searchable, each a `#deep-link`; a fixed signal's or marker's card links to the block that explains it in section 3 |
| Self-check quiz | 170 cards, weighted toward the ones you got wrong: 144 from the catalogue and 26 from the drawings, some lettered so you point at the answer; export, import, reset with undo |
| 9 Hand signals, whistles, detonators | Southern Railway's whistle and bell tables, detonators, the red flashing hand lamp |
| 10 Glossary | Every abbreviation on the page resolves here |
| 11 Sources | Every source id, how it was read, its tag; then what the page is and is not |

**Ctrl K** (⌘ K on a Mac) searches sections, catalogue entries, station classes
and categories, every loco class, divisions and every railway body.
The theme button cycles auto, light, dark. On a phone the section list sits behind
the Sections button, which opens the same menu with every section listed.

**The drawings.** Besides the catalogue's, sixteen sit in the reference sections:

| Drawing | Section | Shows |
|---|---|---|
| The whole system | Page top | One train at one block station; each label links to its section |
| Track cross-section | 2 Track | Rails, clips, sleeper, ballast, formation, gauge and cushion |
| Cant on a curve | 2 Track | The sleeper tilted about the inner rail, the outer rail raised by the cant |
| A turnout | 2 Track | Switch, lead and crossing assemblies; stock and tongue rails, nose, wing and check rails |
| Line Clear and the overlap | 3 Signalling | Two block stations, Line Clear, the adequate distance past the first Stop signal |
| How Line Clear passes | 3 Signalling | One train between two block stations in four rows: asking, Line Clear given, in the block section, arrived complete, with the bell code for each step; the order is `derived` |
| The signals in order | 3 Signalling | A class B double-line station from Distant to Advanced Starter, block and station sections |
| Aspects behind a train | 3 Signalling | Automatic block, three- and four-aspect, lit lamps only |
| Route sequences, single and double Distant | 3 Signalling | What each signal shows for each of five routes, from South Central Railway's tables |
| Station classes | 4 Stations | Five rows, class A, B (two- and multiple-aspect), C and D: where the block section in rear ends, where the station section runs, and the 400 m of class C |
| Relay panel | 4 Stations | Route white, occupied red, signals at on |
| A class code | 5 Rolling stock | `WAG-12B` split into gauge, traction, duty, series and subtype |
| Coupler and coach lengths | 5 Rolling stock | To scale: coupler projections, and an LHB coach against RDSO's limit |
| Who obeys whom | 6 Operations | Loco Pilot, Assistant, Guard, Station Master, Controller, Traction Power Controller |
| How a division is run | 7 Organisation | Zone, division, departmental officers; the Board; the CRS under Civil Aviation |

A wide window draws a strip left to right; a frame under 872 px wide draws the
same strip top to bottom with labels to its right, so no label lands under 11 px
on a phone.

Section 3's 33 signal figures are drawn from the catalogue entries themselves, so
a block and its card always show the same heads. Each holds the entry's heads with
their markers and, for a signal known by where it stands, a strip of the station
or block section with that signal marked; in a block the strip always runs top to
bottom.

## The things most explainers get wrong

**The network map's date is OpenStreetMap's, not the build's.** Each Overpass
reply carries `timestamp_osm_base`, the moment its data was current, and the
page prints the oldest of the 64: a lagging mirror or a tile cached months ago
makes the date older, never newer. The age stands beside it, and after 180 days
the line turns into a warning band with an `old data` tag. A viewer clock set
before the snapshot gets the date and no age, because a negative age proves
nothing.

**OpenStreetMap and Indian Railways disagree on the count, and the map shows
both.** OpenStreetMap has 8,090 stations and 1,237 halts in India (4 Dec 2026);
PIB's last official total is 8,613 stations (2017). The page does not explain
the gap: halts PIB does not count, closed stations still mapped, or both, and
nobody has checked which. So it prints both numbers in one line, tags the
OpenStreetMap count `secondary`, and gives coverage under the key: a code on
98.1% of stops, a name on 99.8%, a gauge on 93.1% of line ways. 43 codes sit on
more than one node; each node keeps its own card, linked by node id, instead of
being merged into a guess.

**While the map loads, the page says nothing false.** It used to print "This
map needs JavaScript" until the script replaced it, and at 390 px with the CPU
slowed 4x that false line stood for about 400 ms on every load; the script then
added the page's CSS, which moved the header and the map (a layout shift of
0.238, where 0.25 is "poor"). Now `css/network.css` is a plain stylesheet, the
page opens on a skeleton of the same grid and frame (its bars appear only after
200 ms), and the no-JavaScript line sits in `<noscript>`. The shift is 0.000.
If a data file fails to load, the skeleton goes and the page says which files.

**A number nobody sourced is left out, not filled in.** Section 1 prints no
network route-kilometres, station count or gauge split by length, because none
of the documents read gives one, and it says so in its first sentence. Most
explainers open with a route-km figure copied from Wikipedia with no year.
Here every figure carries the year its source describes: 12,18,221 employees on
1 July 2023, 1,681 locomotives built in 2024–25. Even the metre and narrow
gauge widths are left unprinted, because no manual read states them in mm (T-03).

**Signal colours mean something, so the page spends them only on aspects.** Red,
yellow, green and lunar white appear in `js/draw.js` and `js/sim.js` and
nowhere else. `verify_rails.py` greps every shipped file for the seven aspect
hex values. Caveats use signage yellow and hazard tags instead, so no colour on
the page sends a false signal. The relay-panel drawing in the stations section
uses the same red, because SEM Part II 21.3 lights an occupied track and a
signal at on in red, and both mean do not enter (ST-201); its route white is
plain white, not lunar white, which on this page means calling-on.

**Most of what is called "the Indian Railways rule" is one zone's rule.** Of the
144 catalogue entries, 69 rest on the General Rules or the Permanent Way Manual
and apply everywhere; 57 are Southern Railway Subsidiary Rules, 6 Western, 8
Central and 4 South Central. Even a signal name can be zonal: the Intermediate
Starter appears in Central, Western and South Central rules and forms, while
GR 3.10 knows only the Starter and the Advanced Starter, and no rulebook read
defines it.
Whistle codes, the bell between the Loco Pilot and the Guard, "All Ready", "All Right"
and the distances boards stand at are zone law. The bell between block stations is not:
GR 14.05 prints it, and the Western, South Central and Central copies agree code for code. Each entry carries its zone, and the page prints SR's
whistle table as SR's.

**Explainers still describe fusees and "DJ" boards; the rules read do not.** A memo of
23.02.2010 rewrote GR 3.65 to a red flashing hand lamp or red flag and retitled
the Part that was called "Flare Signals"; the amended text does not mention
fusees (C3-193, C3-194). Chapter XVII says "switch off" and "switch on" power,
and "DJ" appears nowhere in it, so the boards are named power off and power on
(G-02). A "C/F" whistle board is not in SR 4.50, which knows only "W/L" and "W",
so it is not drawn (G-05).

**The digit in a class code is a horsepower band only for diesels classed from
2002.** On a WDM-3A the 3 means 3000–3999 hp and the A adds about 100 hp, so
roughly 3100 hp (L-05, L-06). On a WAP-7 the 7 is a model number and says
nothing about power. The decoder explains the digit per class instead of
applying one rule, and every spec line is tagged secondary because none was
checked against an RDSO or builder datasheet.

**Zones are made of lines, not territory, so the map draws dots.** A filled zone
polygon would claim a boundary the railway does not have. The outline is Natural
Earth's India point-of-view layer, the one that draws the boundary as the Survey
of India does, simplified to about 4 km. Island rings under 1.5 deg² are
dropped, because none holds a division headquarters.

**The zone count depends on who is counting.** Press coverage of South Coast
Railway's start on 1 June 2026 called it the 18th zone: 17 with divisions, plus
Metro Railway Kolkata. Wikipedia says 19 because it adds Konkan Railway, and
counts Konkan's two regions as divisions to reach 72; this page counts 70.
Waltair is gone as a name, Jammu has been a division since 6 January 2025, and
any page saying 17 zones or 69 divisions predates June 2026. Where sources
disagree, as on Visakhapatnam's 450 or about 410 route-km, the page prints both
and does not pick one.

**A block station's class says how much of its line must be clear and set before it gives Line Clear, not how big it is.** GR 8.02 lets a class A station give it only when the last train has arrived complete, every signal behind it is back at "on", the line is clear up to the Starter and the points are set and locked (C8-05). Class B on double line needs the line clear only up to the Home with two-aspect signals (C8-06). Class C needs the last train complete and at least 400 m beyond the Home (C8-09). A class D station forms the boundary of no block section, so the section runs past it (ST-06, C1-03). The "station section", where shunting may go on after Line Clear, is defined in GR 1.02(54) for class B only; for A and C the rulebooks define no such section (C1-11). The four worked cases in section 4 apply these rows to a shunt, a loop and a tail 300 m past the Home, and are tagged `derived`: no rulebook prints them (C8-53 to C8-58). The page never says why the railway gave a station its class. It names five real stations, all class B, from East Coast Railway's Station Working Rules (ST-208 to ST-212), and they show that the letter fixes neither the interlocking nor the number of lines: Kirandul is a Standard I cabin station on single line, Silakjhori an electronic Standard II (R) station on double line. No class A, C, D or Special station's rules were found (G-28).

**"The bell code" is two codes, and only one of them is zone law.** The bell between a Loco Pilot and the Guard of a multiple-unit train is left to each zone by GR 4.51, so the page prints Southern Railway's table as Southern's (C4-43, C4-44). The bell between two block stations is GR 14.05 itself: codes 1 to 7, from one beat for call attention to sixteen for testing, with six sub-codes under six beats for obstruction danger, and the Western, South Central and Central copies agree code for code (C14-08 to C14-20). Until 12 Dec 2026 section 9 said the General Rules leave every bell code to the zones, which was true only of the first. What the rulebooks do not give is the order in which two stations exchange the codes for one train: they leave it to the Block Working Manual, and no open-line manual was found on an Indian Railways host. The drawing's four steps are therefore `derived` from the codes' names and tagged as such (C14-44, G-30).

**"Kavach is SIL-4" holds for one function, not for collisions.** PIB's
releases call Kavach "certified to SIL-4" and, in the same sentence, say it
brakes to prevent collisions. RDSO's specification rates each function in its
own heading: preventing a signal passed at danger is SIL-4; preventing head-on
and rear-end collisions is non-SIL, and so are roll-back protection, the level
crossing whistle and train length. The training module adds that collision
protection "works only between trains with locomotives having functional on
board Kavach". The page prints each function's rating beside it, and
`verify_rails.py` fails if a sentence gives collisions a SIL-4 rating of their
own.

**Kavach's route km come in three words, and the page keeps each one.** PIB
said "implemented on more than 2,200 route kilometres" on 6 Feb 2026, then
"installed on 3,103 Route Km" and "1,638 route kilometers ... commissioned" on
26 Mar 2026. A Lok Sabha reply of 22 Jul 2026 printed trackside equipment
installed on 7,721 route km beside 2,490 commissioned. No release defines the
words. The 3,103 equals 1,638 plus the 1,465 route km of Version 3.2 on South
Central Railway, a sum the page gives as its own. The figures table keeps each
number with its word and its date, and adds none of them; the latest found is
2,633 route km commissioned, "as of July 2026".

**A station's class, its category and its name answer three different
questions.** Class A, B, C or D under GR 1.03 says how Line Clear is given;
NSG-1 to HG-3 says what the station earns and how many people leave from it;
"Road", "Junction" or "Cantt" is a naming habit that no rule read defines. Even
"Special class" is worded three ways: Western Railway's covers any station not
worked as A, B, C or D, South Central's only a block station not worked as A, B
or C, and Central's adds that its working rules need the CRS's approval (ST-08,
ST-09, ST-11).

**Standard II interlocking has meant 110 km/h since 2004, not 75.** A correction
slip of 19.05.2004 set the four standards at 50, 110, 140 and 160 km/h for new
and existing installations (ST-155, ST-156). The older table, still quoted,
gives 75 for Standard II and no limit for Standard III (ST-154). The page prints
the 2004 table and names the old one only to say it is out of date.

**"Every" stops where a named list stops.** The every-class table is every row
of Wikipedia's "Locomotives of India" tables, 84 classes, plus its 52 standard
steam classes; the 58 steam classes particular to one old company are left out,
because no single source enumerates them. The every-body table is what CAG's
2026 audit report, the 2019–20 annual report and Wikipedia name between them,
because the Railway Board's own list of attached offices returned HTTP 403 and
404 (OG-011). Each table's caption says which list it is.

**Research done for another project is relayed, not read.** `games/cabin`
researched New Delhi station for a signalling game. Its rows came in with
cabin's tags, and a source was re-opened before any of its rows was promoted.
The RDSO buffer-stop specification checked out, so its coach limits are primary
(RS-40, RS-41). The 2023 train-detection chapter that gave cabin its three track
colours would not open, so the panel drawing rests on SEM Part II 21.3 instead
(ST-190, ST-201), and New Delhi's 2016 traffic figures stay secondary.

**A simulator checked against its own code proves nothing.** The expected aspect
sequences in `verify_rails.py` come from `research.md`, and the script first
asserts that each cited row still says the quoted phrase ("turning red as soon as
the train has passed it", C9-40), so an edit to either side fails the run. The
simulator's rule table tags the 8 rules the ledger does not settle, including
the off aspect of the Starter and Advanced Starter. It also says outright that
it is not to scale. On SR the Distant stands 2000 m in rear of the Home (C3-36);
here that distance is three cells.

**Every reference section answers to the same citation check, organisation
included.** Until 3 Dec 2026 the organisation section cited in plain text, "(Wikipedia)" or
"(PIB, 2019)", and no check read it. Its 96 citations now name their `research.md`
rows like every other section's, 55 abbreviations it prints joined the glossary,
and three of its sentences changed because no row held them as written: the lede
no longer cites a page for the date it was checked, the Railway Board sentence now
cites zones and RDSO to their own rows and tags the rest unsourced, and the Member
(Operations & Business Development) cell no longer prints a 2025–26 figure no
source gives.

**Nothing on the page scrolls inside a box.** Since 3 Dec 2026 the page is the
only thing that scrolls, at every width. On a phone the simulator's drawing turns
a quarter turn instead of scrolling sideways: the geometry, the model and every
data attribute stay as they were, only a transform is added, heads stand upright
again on their posts, and labels sit beside the rail they belong to. Its smallest
label lands at 11.2 px on a 390 px phone. The map's division list grew the page
instead of scrolling in a 340 px box. `verify_rails.py` fails the run if any
element has a computed `overflow` of auto or scroll.

**A drill card's right answer is a cited row, and its wrong choices are real.**
Each of the 28 drawing cards in `data/figures.js` lists the rows its answer rests
on, and its three wrong choices are other labels on the same drawing or other
figures the page prints (180 m against 400, 120 and 2000 m), never invented
ones. A lettered card swaps each label for A, B, C along the track and blanks the
ranges, whose names would give the answer away; the reveal shows the drawing
whole.

**A drawing nobody sourced is worse than no drawing, and a drawing that hides its
guess is worse still.** 135 of the 144 entries are drawn; the other 9 say why not,
in the card: five lineside boards no copy read describes, the gradient post and
curve board, whose figures and layout no row gives, the height gauge, and the
mast line, whose row gives the marks but not how the distance is written. Until
4 Dec 2026 the count was 78 of 138, because a position such as "Home signal" was
taken to have nothing of its own to draw. Now each is drawn as its head at "on"
beside a strip of the station or block section with that signal marked, and the
24 whistle and bell codes are drawn as bars that show the order of the sounds and
long against short, never their length in seconds. Where a rulebook's figure
carries the detail, the figure was read: the colour-light Warner's two heads, the
Repeating signals, the Distant's banded post and the two- and three-aspect Stop
heads come from the Central Railway copy's drawings (C3-241 to C3-259), and only
GR 3.14's drawings show that the disc Shunt signal's bar drops for "off" in
two-aspect territory and rises in multiple-aspect territory (C3-231, C3-232).
Where no figure exists, the drawing follows the aspects and says so: no copy read
draws the five combined heads (C3-249), so their lamps take the four- or
three-aspect head's order, and every caption that infers a detail carries the
hazard tag and names its gap row, C3-249 or G-27. Drawings are built by eleven
parameterised renderers in `js/draw.js`, so a fix to one corrects every entry
that uses it. A twelfth draws the relay panel in the stations section. Six more
draw the section drawings above, from parameters in `data/figures.js`, and each
figure there lists the `research.md` rows it rests on; one of them, the strip,
also draws the catalogue's placement strips.
`verify_reference.py` fails the run if a caption does not cite every one of them,
or if any number drawn in a figure is missing from its caption, so a label cannot
carry a figure no row gives. Three drawings waited for a row: a turnout, because
no row named a turnout's parts; cant on a curve, because no row defined cant, only
its limits (T-20, T-21); and the line from the Railway Board to the zones, until
row O6-86 gave it on 2026-12-03 (Wikipedia, tagged secondary). That day ICF's copy
of the 2024 manual returned an error page and every Indian Railways
codes-and-manuals URL tried returned HTTP 404. IRICEN's own Codes & Manuals page
still serves the 2024 manual, corrected up to ACS-16 (30 Sep 2026), so the turnout
and cant rows, T-42 to T-47, quote that copy and are primary. Two third-party
copies of the 2020 edition, read first, give the same text word for word; they
stay a cross-check. Every other row citing the manual was then rechecked in the
ACS-16 copy against its 16 correction slips. Slip 11 (26 Feb 2026) cut the 1 in 12
thick-web turnout from 50 to 40 km/h and made 40 km/h conditional (T-35, T-48);
slip 12 (7 May 2026) added the gang-beat rule to para 642 (T-49); the rest held.
The turnout follows the
layout of the manual's own figure in para 426 and labels only the parts paras 426
and 429 name; the cant drawing is tilted far past any permitted cant, and its
caption says so.

## What is solid and what is assumed

| Solid: read in a primary document | Assumed or secondary: tagged on the page |
|---|---|
| Aspects, markers, boards and hand signals, from the G&SR of SR, WR, SCR and CR | The class-code scheme and every loco spec (IRFCA, Wikipedia) |
| Track figures, from the 2024 Permanent Way Manual | Coach and wagon letter keys (training slides) |
| Vande Bharat figures, from a PIB backgrounder read in full | Every zone and division, its HQ and its date (Wikipedia; the PIB releases returned HTTP 403 and were seen only in search results) |
| The simulator's order of aspects, from GR 3.07–3.10 and GR 9.16 | Route-km per division, production totals from PIB summaries, and the simulator's distances and timings |
| How Line Clear passes: the means, the bell code, the register, the authority to proceed, closing the section, failure and the Line Clear Ticket, from GR 14 in three copies; GR 7.01's six systems and each one's essentials | The order of the bell-code exchange (C14-44, derived; the Block Working Manual was not read, G-30), and every rule of chapters X to XIII beyond the essentials, not read |
| What each station class decides, its definitions and its layouts, from GR 1.02, 1.03, 3.29 and 8.01 to 8.04 of WR, SCR and CR, and the rulebooks' own drawings (C8-37 to C8-51) | Every row of the every-class table (one Wikipedia article). The station-class worked cases are `derived` (C8-53 to C8-58); only class B has real examples, five East Coast Railway stations whose working rules leave their date of issue blank (ST-208 to ST-212, G-28), and the simulator's Line Clear rule is unconfirmed (C8-06) |
| NSG, SG and HG bands, from a PIB print of a Lok Sabha reply; counts per NSG grade from CAG's 2026 audit | What "Junction", "Road", "Halt" and "Flag station" mean (an enthusiast site, lecture notes) |
| The interlocking standards, PI, RRI and EI and the relay-panel colours, from IRISET's S-1 and the parts of the Signal Engineering Manual that opened | 37 of the 50 metro and other operator rows, and every opening date and size in them (Wikipedia) |
| Every railway company in CAG's 2026 annexure, and the owners of 13 metro and rail systems from their own sites | Platform and point counts of four Delhi stations (OpenStreetMap) and New Delhi's 2016 traffic (read for `games/cabin`) |
| Coach length limits and coupler projections, from an RDSO specification | Anything a correction slip after ACS-16 (30 Sep 2026) may have changed (G-24) |
| Signal heads, posts and boards drawn from the Central, Western and South Central rulebooks' own figures (C3-241 to C3-259) | The five combined heads' lamp layouts (C3-249), and the drawing details G-27 lists, each tagged on its caption |
| What Kavach must do, function by function with its rating, how it brakes and when it fails, from RDSO's Version 4.0 specification (Amendment 3, 2024); its modes and the Station Master's SOS, from one division's training module | Whether fitted units do what the specification requires (no source read, G-31); what PIB's "installed", "implemented" and "commissioned" each count (KV-62); the sum 1,638 + 1,465 = 3,103 (KV-59, derived); any amendment after Amendment 3 |
| The network map's date, read from each Overpass reply's own `timestamp_osm_base` | Every station, halt, code and line on the network map (OpenStreetMap, volunteer-mapped, never checked against an Indian Railways list) |

Of the 694 ledger rows, 528 are primary, 125 secondary, 17 unsourced and 15
unconfirmed; the other 9 qualify their tag, such as G-10, which is primary
except for the post shapes. The 496 rows added on 23 Nov 2026 for stations,
every loco class and every railway body are 188 primary, 259 secondary, 29
unsourced, 17 unconfirmed and 3 derived, counted by the last cell of each row
(`PLAN-coverage.md`). The 20 rows added on 4 Dec 2026 for the signal walk-through are 19 primary,
read from the rulebooks' drawings and tables (C3-241 to C3-259), and one
unconfirmed gap row, G-27 (`PLAN-signals.md`).
The 49 rows added on 11 and 12 Dec 2026 for the station classes are 41 primary, 2
unsourced and 6 derived (`PLAN-expansion.md`); counted the same way, the ledger now has 790
primary, 391 secondary, 48 unsourced, 32 unconfirmed and 9 derived, 1,270 in all.
The 5 rows added on 12 Dec 2026 from five East Coast Railway Station Working Rules (ST-208 to ST-212) are primary, which makes 795 primary and 1,275 in all.
The 58 rows added the same day for block working (`PLAN-block-working.md`) are 56 primary (C7-01 to C14-45, less C14-44), one derived (C14-44, the order of the bell-code exchange) and one unsourced gap row (G-30, the Block Working Manual); the ledger now has 851 primary, 49 unsourced, 10 derived and 1,333 rows in all.
The 64 rows added the same day for Kavach (`PLAN-kavach.md`) are 61 primary (KV-01 to KV-63, less KV-59 and KV-62), two derived (KV-59, the 3,103 sum; KV-62, the three words compared) and one unsourced gap row (G-31); the ledger now has 912 primary, 50 unsourced, 12 derived and 1,397 rows in all.
East Central Railway's rulebook was not available, because its address served
a placeholder page, so nothing cites it.

## Data and privacy

**The only state is `localStorage` key `rails.v1`**, which holds the theme and
quiz progress (`SCHEMA_VERSION = 1`). `network.html` adds nothing to it: it reads and sets only the theme. A corrupt or future-version value is kept
under `rails.v1.corrupt`, an inline notice says so, and the page falls back to
defaults. Quiz progress exports to `rails-quiz-progress.json`. Ids the catalogue
no longer has are kept, never dropped.

**No network, ever.** `verify_rails.py` aborts every `http(s)` request and
asserts that none was made, and a grep confirms no shipped file holds `http`
beyond the SVG namespace string, `alert(` or `confirm(`. `launch.html` is left
out of that grep. It is a desk tool for starting build sessions, and its prompt
text quotes the plan's "no confirm()".

**The network data is OpenStreetMap's, under the Open Database Licence 1.0.**
`data/network.js` is a database derived from it. The map credits "©
OpenStreetMap contributors" with `openstreetmap.org/copyright` under the key
(written without a scheme, so the no-`http` grep still holds), and the public
copy ships the file itself, so the derived data stays open under the same
licence.

**The three PDFs in this folder are the rulebooks the ledger was read from**
(about 79 MB). The page never loads them, and the root `.gitignore` excludes
them with `/rails/*.pdf`. `sources/` holds the Permanent Way Manual and its
correction slips (86 MB), ignored the same way, plus five Station Working Rules
in `sources/swr/` and three Kavach PDFs in `sources/kavach/`, each folder with a
`NOTES.md` that gives every file's address, hash and what was read. The Kavach
PDFs opened only from the railways' `old` hosts (`oldrdso.`, `oldsecr.`).

**The public copy carries the page and nothing else.** `build/publish.sh`
clones `talon270/rails`, mirrors `index.html`, `network.html`, `css/`, `data/`, `fonts/`, `js/`,
this README and `research.md` into it, and pushes; GitHub Pages serves `main`.
Plans, launch notes, the proof scripts, PDFs and backups stay on this machine,
and the commits carry GitHub's no-reply address. Run it after the proof scripts
pass; it publishes whatever is in this folder.
