# Brand system

This document is for maintainers of this repository: how the marks are built, where the assets come from, and how to change them. The public usage rules (clear space, minimum sizes, do's and don'ts, downloads) live on the brand page at openlinkos.com/brand.

## Brands

Every brand is an entry in [`brand/brands.json`](brand/brands.json), the single source of truth:

| Id | Name | Tier | Mark | Accent |
| --- | --- | --- | --- | --- |
| `openlinkos` | OpenLinkOS | line | interlocked rings | blue |
| `linkos` | LinkOS | master | interlocked rings | green |
| `linkos-mirrors` | LinkOS Mirrors | service | interlocked rings | green |
| `linkos-status` | LinkOS Status | service | interlocked rings | green |
| `origin` | Origin | product | ring and centre point | indigo |
| `beacon` | Beacon | product | its own (see below) | orange |
| `livery` | Livery | product | its own (see below) | madder |
| `agent` | OpenLinkOS Agent | product | interlocked rings | violet |

The open-source projects are LinkOS Mirrors (its code: registry-mirrors, registry-mirrors-caddy and registry-mirrors-relay), Origin, Beacon and Livery; the free public services are LinkOS Mirrors and LinkOS Status. OpenLinkOS Agent was an experiment: it keeps its entry and its files, which its README uses, but is not listed.

LinkOS is the organization, at linkos.io. OpenLinkOS is its brand for open-source projects, at openlinkos.com, and the LinkOS services, listed at linkos.org, are its free public services. Every brand shares one visual system; the tier shows in the accent colour and the wordmark, not in a different mark. Exactly one brand is the master: the theme names the family menu and the footer's copyright after it and links to its pages.

An entry holds the name, tier and parent, the mark, the wordmark and an optional descriptor (drawn in the accent colour, for example "LinkOS **Mirrors**"), the URL, the GitHub repository where there is one, a one-line description in English and Chinese, the groups it is listed in (`nav`: `projects` for the open-source projects, `services` for the free public services, both, or none), and the colours. The family menu and the footer list each group in the order of `brands.json`; a service listed with the projects links there to its repository, since its own URL is the service. A service can reuse another brand's colours by naming it (`"colors": "linkos"`).

## Construction

- **Grid.** Marks sit on a 48-unit square with a 4-unit margin.
- **Line.** One stroke weight, 4 units, with round caps and joins. At 32 px and below the small variant uses 5.5 units so the mark stays legible; the favicon uses it.
- **Interlocked rings.** Two rings of radius 10, centres 14 apart. Each passes under the other once: the left ring at the upper crossing, the right ring at the lower one. The gap where a ring passes under is the stroke width plus 1.25 units on each side.
- **Ring and centre point.** A ring of radius 15 around a solid point of radius 5 (6 in the small variant).
- **Beacon.** Its own mark, in [`brand/beacon.ts`](brand/beacon.ts), which documents its construction: the family ring opened at the top and the bottom, two arcs of 100 degrees on either side, around the fire (the accent point): the signal a beacon tower sends both ways along the wall.
- **Livery.** Its own mark, in [`brand/livery.ts`](brand/livery.ts), which documents its construction: the family ring in ink and, behind it, the same ring in the accent, 11 units to the right, of which only what shows is drawn. The arc keeps 3 units clear of the ring in front (3.5 in the small variant, so that the two stay separate at 16 px).
- **Wordmark.** A monoline alphabet drawn as paths in [`brand/wordmark.ts`](brand/wordmark.ts) (x-height 11, cap height 15, descender 5, stroke 2.6 font units). In a lockup the wordmark is scaled by 1.45 so its stroke matches the mark, sits 13 units to the right of the mark, and the descriptor follows 8 units after the name. Brand names are always set in Latin letters, in every language.
- **Colour.** The left ring (or the ring around the origin, the lines of Beacon's mark, or the front ring of Livery's) is ink; the accent is the brand colour (Beacon's fire, Livery's next coat). Ink is `#0f172a` on light backgrounds and `#e2e8f0` on dark ones. App icons and cards use the ink tile `#0f172a` with the dark colourway.
- **Paths only.** Marks contain no text, filters, external references, embedded fonts or inline colours; colours come from the classes `ink`, `accent`, `ink-f` and `accent-f`, so one geometry renders every colourway. The tests enforce this.

Contrast rules, also enforced by the tests: the mark accent reaches 3:1 against the page, brand-1 (text and links) reaches 4.5:1 on light and dark pages, and white text on brand-3 (solid buttons) reaches 4.5:1.

## Assets

`pnpm gen` writes every asset into `brand/out/<brand>/` and lists each file's size and SHA-256 in `brand/out/manifest.json`:

| Folder | Files |
| --- | --- |
| `web/` | `favicon.svg` (follows the system colour scheme), `favicon.ico` (16, 32 and 48 px), `apple-touch-icon.png`, `icon-192.png`, `icon-512.png`, `icon-maskable-512.png`, `site.webmanifest`, `og.png` (1200 × 630), `logo.svg`, `logo-dark.svg` |
| `github/` | `social-preview.png` (1280 × 640), `avatar.png` (500 × 500), `readme.svg` (the README header: the lockup on a dark tile), `readme-light.svg`, `readme-dark.svg` |
| `kit/` | `mark.svg`, `mark-dark.svg`, `mark-black.svg`, `mark-white.svg`, `lockup.svg`, `lockup-dark.svg`, `mark-1024.png` |

Use `github/readme.svg` as the header of a README. GitHub picks between `<picture>` sources by the operating system's colour scheme, not by the GitHub theme, so a `readme-light.svg` / `readme-dark.svg` pair shows dark ink on a dark page for a reader who runs GitHub dark on a light system. The tile reads on either background.

Raster images contain no text other than the drawn wordmark, so they are the same for every language. The output is committed and never edited by hand. CI regenerates it on Linux and Windows and fails if a single byte differs.

Sites do not copy these files: `@openlinkos/vitepress-theme` ships them and writes the brand's `web/` files to each site's root (and, with `brandKit`, every brand's files under `/brand/<id>/` on openlinkos.com). After regenerating, rebuild the theme with `pnpm build`.

## Changing the brand

1. Edit `brand/brands.json`, `brand/marks.ts`, `brand/beacon.ts`, `brand/livery.ts` or `brand/wordmark.ts`.
2. Run `pnpm gen`, look at the result, and run `pnpm test`.
3. Commit the source change together with the regenerated `brand/out/`.

To add a product, add an entry to `brands.json` (reuse a mark, pick an accent that passes the contrast tests) and regenerate. A product gets its own mark only when it needs one; until then it uses the interlocked rings in its own colour.

Every brand's solid accent (`brand[2]` for each mode) also seeds its 12-step accent scale in `@openlinkos/ui`, selected with `data-brand="<id>"`. The ui tests check that scale for contrast in both modes, so a new brand needs no further change there; run `pnpm build` to regenerate the token reference.

## How the marks were chosen

The first marks were chosen in October 2026 after twelve rounds of concepts. Every candidate was screened with a reverse image search, and the bar was set at "not confusable with an existing mark in software or AI": simple geometric marks always have look-alikes somewhere, so a perfectly unique simple mark is not achievable. Several attractive motifs were ruled out because existing software marks were too close: an open hexagon with a dot, a cube inside a hexagon, interlocked rounded squares (the generic link icon) and an open ring with a node. Two interlocked rings are a common motif rather than anyone's distinctive mark, and the ring with a centre point is a generic bullseye; neither should be registered as a trademark without a formal search. The names and wordmarks carry the brand.
