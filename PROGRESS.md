# GameBeat continuation checkpoint
Branch v2-cloudflare-static. No deployment or account work.

Completed: identity/domain/contact/package/wrangler changed to GameBeat; six categories headsets/mice/keyboards/monitors/chairs/capture; new IndexNow key; amazonTag hardcoded empty (affiliate OFF). Home/header/CSS preliminary equipment bench design. Pushed checkpoint 667c0ce. One original 1000+ word chair-fit guide based on fully read OSHA https://www.osha.gov/etools/computer-workstations/components/chairs .

FIRST UNFINISHED: finish design and write remaining 7 guides. OG generator still inherited price-tag geometry. CSS currently overrides inherited retail styling; consolidate. Category/Receipt/footer/404, About/methodology/legal, POSTING-RULES/backlog/examples retain console/retail copy needing rewrite. Some inherited metadata lengths shortened with brand rename. No current build/gate pass.

QA attempts: test/build/gate failed due absent yaml/resvg/node-html-parser. pnpm install --frozen-lockfile reused 378 packages, timed out after 120 seconds with 78 added. Resume install; no global changes. Then build, gate, gate:examples, tests, astro check, dry run; crawler and screenshot QA 1440/390 home+2 key pages. No screenshots or after-curl evidence this run. Inherited evidence is not current.

Research candidates (search excerpts only, require full-body verification): Logitech polling-rate-on-a-mouse and gaming-mouse-guide at /en-us/discover/a/; Microsoft refresh-rate support; Elgato passthrough-vs-capture and HD60 X VRR. RTINGS guessed mouse/monitor URLs 404; headphone/keyboard pages only nav so NOT read evidence. Old Elgato source redirected login and tab closed.

Remaining delivery: 8 sourced guides total, unique fully reviewed design, current design reference activity/license evidence, all CONTRACT/SHOPPING SEO+QA. Parent owns deploy. Deadline interrupted continuation; preserve guide and identity work.

## Bounded four-guide continuation
Four directly sourced English guides added: headset connection; mouse shape/sensitivity; keyboard switch/layout; monitor resolution/refresh/input. Bodies 936–975 words, six question H2s and internal links. Chair unchanged. Total FIVE, not eight. Primary originals and rejected promotional claims: ops/research/four-guides-20261015.md.
Corrected inherited console/gift-card copy in integration pages, posting lane and backlog. Affiliate empty and ads opt-in/off preserved. No deployment or account work.
Dependency installation resumed after repeated tool-runtime restarts. Validation output: qa-build.log / qa-gate.log (untracked); actual completion must be inspected before claiming pass. Broader design/OG/screenshots and remaining three guides are outside this chunk.

## Eight-guide checkpoint (2026-10-16)
Added three sourced EN guides: capture HDMI/USB/HDCP constraints (no circumvention); headphone safe listening; monitor desk viewing ergonomics distinct from chair fit. Total eight. Each new body has 1,003–1,077 whitespace-counted words, six question H2s, internal links and official sources. Evidence: ops/research/three-guides-20261016.md.
Prior install/build confirmed complete from qa-build.log before modifying scripts or validation outputs. New OG generator uses GameBeat green/white loadout-bench geometry, removing inherited retail hang-tag identity; page layout preserved. Metadata length failures corrected.
Checks: build PASS (25 pages); gate PASS (25 pages, 0 posts, affiliate OFF); node tests PASS 6/6; gate:examples PASS; Astro check 0 errors/0 warnings/1 hint; git diff --check PASS. Logs qa-*-three-guides.log remain local/untracked. Initial yielded validation was interrupted by tool restart, then rerun to completion.
Scope limit: no deployment/accounts. No new prices/affiliate links/fake experience. Inherited console commerce example remains an excluded test fixture under posts/_examples, not live editorial content; do not use it as a GameBeat publishing template. No fresh full-site screenshot/mobile QA or crawl check in this bounded checkpoint.

## Final bounded UI QA (2026-10-16)
Local Edge QA at 1440/390 covers home, chair/capture guides, category, empty picks and genuine 404; read-only GameDealWave comparison screenshots. Zero horizontal overflow, client errors or ad loader scripts. Skip link has visible solid focus. Footer navigation targets corrected. Distinct equipment-sheet geometry retained; guide checkout-slip/receipt labels removed, duplicate home title/question suppressed, inactive guide ad placeholders removed.
Validation: build 25 pages; gate 25 pages/0 posts/affiliate OFF; tests 6/6; gate examples pass; check 0 errors/0 warnings/1 existing hint. scripts/qa-ui.mjs serves both local dist folders and closes browsers/servers in one process.
Not run: inherited qa-staged stages a fake product into real source/dist, contrary to this task boundary. Existing excluded console fixture remains unmodified and source-only tested; isolated gear-fixture dry run deferred. No deployment/accounts; trusted real eight-guide content unchanged.

## 2026-12-13 affiliate conversion plan (gamebeat)
Applied the approved conversion plan (theme shifts to chairs/desks/headsets at 3%, PC parts and console at 1–2.5% out of the index):
- `src/data/monetization-tiers.json` + `src/lib/tiers.mjs`: category-based index policy. `capture` (PC expansion, 2.5%) and `monitors` (2%) are `noindex, follow` and removed from the sitemap; headsets/chairs/desks stay indexed; mice/keyboards kept by judgment (documented in the file, one-line switch). 7 of 38 posts are noindex, 31 indexed (above Amazon's 10-post rule of thumb).
- `/how-we-test` page added (method, what we do not check, dates, affiliate statement) and linked from the footer and every pick.
- Pick template: `CompareTable` (2–5 columns, straight under the intro), three distinct in-article CTAs (inline / mid / end) plus rail and sticky, one dismissible mobile sticky bar (`StickyCta`), diagram gallery for extra images.
- `checkPostSource`: posts updated from 2026-12-14 must carry a compare table, 4+ images, `## The downside`, `## Who should skip`, and a `/how-we-test/` link; legacy posts are not blocked.
- Shell traces: nine duplicated H2 headings rewritten per product; six identical category blurbs replaced with unique 150–160 character copy.
- Exemplars converted end to end (compare table, downside, three generated SVG diagrams, method link): hyperx-cloud-iii-wireless-console-dongle-check, logitech-g335-wired-headset-3-5mm-splitter-pc-console-check, arctis-nova1-analog-port-mic-cable-check. Remaining posts get the same fields in their refresh slots (stage 1 = 1 refresh/week, no new posts).
- Verified: astro build 64 pages, gate PASS (64 pages / 38 posts), gate:examples OK, `node --test` 23/23 (new tests/tiers.test.mjs). Node here is 22.11, so build/test need `NODE_OPTIONS=--experimental-strip-types`.
