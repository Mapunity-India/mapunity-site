# Mapunity site and tools — project README

This is the third line of work, alongside the governance suite and the resilience site.
It is **the public front door plus two of the tools it lists**: `index.html`,
`draw.html`, `twomaps.html`. It shares no files, no scripts and no changelog with either
of the other two, and a session working here should not open their trees.

Read this first in a new session. It is the only memory this line of work has — until
22 November 2026 it had no README, no changelog and no release history at all.

## What is here

| file | size | what it is |
|---|---|---|
| `index.html` | 55 KB | The front page: what Mapunity is, and the four tools |
| `draw.html` | 36 KB | **Draw** — put points, lines and areas on a map, take them away as KML |
| `twomaps.html` | 14 KB | **Two Maps** — two places at one scale, side by side |

**The front page lists four tools; two of them are not in this archive.**T

- **Mapunity Groups** → `https://mapunitygroups.com`, its own site.
- **Resilience** → `https://resilience.mapunity.com`, a separate project with its own
  tree, changelog and releases (at r005 as of 22 November 2026).
- **Draw** → `draw.html`, linked relatively.
- **Two Maps** → `twomaps.html`, linked relatively.

So this archive is the front page and the two tools that live beside it on the same
host. It is not the whole of Mapunity.

## The three files are self-contained

There is no build step, no assets folder, no local data file and no framework. Each page
carries its own CSS and JavaScript inline. Everything else comes off the network:

- **Leaflet 1.9.4** from `unpkg.com` — on `draw.html` and `twomaps.html` only.
- **Google Fonts** — the families differ by page, see below.
- **Images** are inline `data:` URIs, including the mark in the header and the four
  schematics on the front page. Nothing points at a file that has to travel with the
  page.

That is why three files are a complete recovery: drop them on a host and the site is
back, apart from the two tools that live elsewhere. Both map pages also fail politely —
if Leaflet cannot load they say so and carry on rather than showing a dead map.

## Two design systems, and they do not match

This is the first thing to know before touching the look of anything.

**`index.html` is its own system**: Instrument Serif for display, **IBM Plex Sans** for
body, IBM Plex Mono for figures, on white, with a green band (`#215c00` to `#6aa514`)
and **one accent colour per tool**:

    --groups      #1b5c4a   Mapunity Groups
    --resilience  #9c4425   Resilience
    --draw        #205800   Draw
    --twomaps     #1f4e79   Two Maps

**`draw.html` and `twomaps.html` use the governance suite's system**, not the front
page's: Instrument Serif, **DM Sans** for body, JetBrains Mono, a warm ground, and
`--accent: #b05529` — the same terracotta the suite settled on. Draw's `--green` is
`#205800`, which is exactly the front page's Draw accent, so the two agree on that one
colour and on nothing else.

Nobody has reconciled this. A change that makes the front page match the tools, or the
tools match the front page, is a decision rather than a fix — make it deliberately.

## Draw

Points, lines and areas on a map, exported as KML.

- Three shape modes — **Point**, **Line**, **Area** — plus **KML** to load a file and
  edit it. A line or an area takes a click per corner, then **Finish**.
- Every shape can be named and labelled; the file as a whole takes a note at the foot of
  the panel.
- Three basemaps: Street, Satellite, OpenStreetMap.
- **Download KML** and **Reset** are the two exits. Nothing is stored: closing the page
  loses the drawing, and that is the design, not a bug.

## Two Maps

Two panes at one scale, so two places can be compared by eye.

- Zoom is shared: **Left**, **Both**, **Right** decides which pane the control moves.
- Three basemaps, set per pane.
- Both panes pan and zoom as one even when the tiles fail to load.

## Publishing

The relative links imply the arrangement: `index.html`, `draw.html` and `twomaps.html`
sit at the **site root**, with the other two tools on their own subdomains. There is no
build, so publishing is copying the files. Do not add a folder level — `draw.html` is
linked as `draw.html`, not as `tools/draw.html`.

Deployed on **Cloudflare Pages** at `mapunity.in` (migrated from Netlify, 30 December
2026). Pages serves `draw.html` and `twomaps.html` at clean URLs natively —
`mapunity.in/draw` and `mapunity.in/twomaps` — with `_redirects` covering only the
wildcard subpaths. `functions/_middleware.js` serves `draw.mapunity.com` and
`twomaps.mapunity.com`, which remain `CNAME` records to `mapunity-site.pages.dev` in
`mapunity.com`'s DNS (hosted elsewhere). `mapunity.in`'s DNS is now a Cloudflare zone:
the domain is still registered at BigRock, but all records are managed in Cloudflare.
Do not fetch `/draw.html`-style paths in the middleware — Pages redirects `.html` URLs
to their clean form, which loops.

## Releasing, and why there was no history

This line of work had no version scheme, no manifest and no changelog, so nothing could
be dated or diffed. Archives are therefore **dated**, not numbered:

    mu-site-and-tools-YYYY-MM-DD.zip        cut from inside the folder, so index.html
                                            is at the archive root

Two rules worth keeping, borrowed from the other two projects because they earned them:

- **Cut from inside the folder** — `zip -rq ../mu-site-and-tools-<date>.zip .` — never
  from the parent, which nests everything one level down.
- **A change and its archive belong together.** If a page changes and no archive is cut,
  the change lives only in the session, which is exactly how the earlier history was
  lost.

## Known gaps, as of 22 November 2026

- **No changelog.** There is no record of what changed before this date, so no check
  script and no way to detect a rollback. A `changelog.json` in the shape the other two
  projects use would fix that; it has not been started.
- **No manifest.** Nothing records what a release contained, so a delta or a diff
  between two archives has to be done by hand.
- **Mapunity Groups is not archived here.** If that site is also to be recoverable, its
  tree has to be added to this line of work or given one of its own.
- **The design split above is unresolved.**
