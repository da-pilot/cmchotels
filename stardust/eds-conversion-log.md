# Stardust → EDS conversion log

Source: 13 prototypes under `stardust/prototypes/` + brand at `stardust/brand-profile.json`.
Target: EDS at repo root (`blocks/`, `styles/`, `scripts/`, `content/`).

## Per-page section inventory (from prototypes' `<main>`)

| Page | Sections (in order) |
|---|---|
| homepage | masthead · feature-property · disciplines · portfolio-excerpt · philanthropy-note · principals-excerpt · careers-excerpt |
| about-us | masthead · callouts · principals-excerpt · philanthropy-note · sub-pages |
| contact-us | masthead · form · visit |
| what-we-do | masthead · disciplines · portfolio-excerpt · cta-band |
| portfolio | masthead · filters · catalog · cta-band |
| history | masthead · timeline · cta-band |
| striving-for-excellence | masthead · principles · pull-quote · cta-band |
| philanthropy | masthead · partners · posture-quote · cta-band |
| management | masthead · callouts · services · reporting-cadence · portfolio-excerpt · cta-band |
| development | masthead · callouts · phases · capital-note · pipeline · cta-band |
| construction | masthead · callouts · roles · approach · completed · cta-band |
| careers | masthead · posture · job-filters · openings · cta-band |
| principals | masthead · profiles · cta-band |

## Reuse analysis (byte-comparison of repeated section names)

| Section | Verdict | Pages |
|---|---|---|
| `cta-band` | **IDENTICAL** | 10 pages (every page except homepage, about-us, contact-us) |
| `callouts` | **IDENTICAL** | about-us, management, development, construction |
| `portfolio-excerpt` | **IDENTICAL** | homepage, what-we-do, management |
| `principals-excerpt` | **IDENTICAL** | homepage, about-us |
| `philanthropy-note` | **DIVERGENT** | homepage = band-mezzanine; about-us = band-mezzanine `.split` (two-column) |
| `disciplines` | **DIVERGENT** | homepage = 3-up numbered grid; what-we-do = alternating full-width rows with images |
| `masthead` | **DIVERGENT (4 archetypes)** | see below |

### Masthead archetypes

| Archetype | Pages | Shape |
|---|---|---|
| Home (full-bleed property hero) | homepage | verb-statement · lede-row · meta |
| About (two-column) | about-us | eyebrow · display · lede-grid |
| Portfolio (statistic) | portfolio | eyebrow · count-statement · lede |
| Standard page | contact-us · what-we-do · history · striving-for-excellence · philanthropy · management · development · construction · careers · principals | eyebrow · display · lede [± buttons] |

## Proposed block inventory (LOCKED PENDING USER SIGN-OFF)

**Shared / multi-page (8 blocks):**
- `cta-band` — shared closing CTA across 10 pages
- `callouts` — shared 4-stat band across about-us + 3 service pages
- `portfolio-excerpt` — shared property grid (homepage / what-we-do / management)
- `principals-excerpt` — shared principal grid (homepage / about-us)
- `home-masthead` — homepage only (full-bleed property hero)
- `about-masthead` — about-us only (two-column)
- `portfolio-masthead` — portfolio only (statistic)
- `page-masthead` — every other page (10 pages) — standard hero with optional CTAs

**Divergent pairs (3 blocks, 2 + 1):**
- `philanthropy-note` — single block with a `split` variant cell (homepage default; about-us = `split`)
- `disciplines` — homepage 3-up numbered grid
- `discipline-rows` — what-we-do alternating full-width rows

**Single-page blocks (24 blocks):**
- homepage: `feature-property`, `careers-excerpt`
- about-us: `sub-pages`
- contact-us: `form`, `visit`
- portfolio: `filters`, `catalog`
- history: `timeline`
- striving-for-excellence: `principles`, `pull-quote`
- philanthropy: `partners`, `posture-quote`
- management: `services`, `reporting-cadence`
- development: `phases`, `capital-note`, `pipeline`
- construction: `roles`, `approach`, `completed`
- careers: `posture`, `job-filters`, `openings`
- principals: `profiles`

**Total: ~35 blocks** (8 shared + 3 divergent-handling + 24 unique). 13 content pages.

## Decisions LOCKED 2026-04-27

1. **Masthead → 4 blocks**: `home-masthead`, `about-masthead`, `portfolio-masthead`, `page-masthead` (10 pages). No collapsing into a mega-block.
2. **`philanthropy-note`** = single block with `split` variant cell (homepage default; about-us = `split`).
3. **`disciplines` vs `discipline-rows`** = TWO separate blocks.
4. **`cta-band`** = the closing CTA block name (matches prototype class).
5. **Image URL base** = `https://main--cmchotels--da-pilot.aem.page/stardust/prototypes/images/…` for all `<picture>` / `<img>` `src` in content pages.

## Foundation notes

- Tokens: lift verbatim from prototype `:root` (Portico aubergine substrate, Linen reversed type, Roboto Condensed + Source Sans 3, clamp-based type scale).
- Fonts: both Roboto Condensed and Source Sans 3 are SIL OFL → self-host via `@fontsource-variable/`. Sans-serif brand → fallback `arial, sans-serif` with metric-matched override `@font-face "Arial"`.
- Buttons: `<strong><a>` → `.btn-primary` (Linen-on-Portico fill); `<em><a>` → `.btn-secondary` (outlined). Per `decorateButton()` in `scripts/ak.js`.
- `head.html` is **untouched**. All `@font-face` lives in `styles/styles.css`.

## Anti-patterns to avoid this run

(See skill body. Most relevant for this site: do not collapse the 4 masthead shapes into one block with variants; do not abstract a "wave system" — Portico → Linen transitions are inline per-block; do not manufacture button anchors in block JS — let `decorateButton()` apply `.btn-primary` from `<strong><a>`.)

## Final inventory (delivered 2026-04-27)

**Foundation:**
- `styles/styles.css` — tokens, reset, EDS scaffold, body.session pattern, global button system
- `styles/fonts/{source-sans-3,roboto-condensed}-variable.woff2` — self-hosted (SIL OFL)
- Metric-matched `@font-face "Arial"` override (Capsize-derived: size-adjust 105%, ascent 95.05%, descent 26.39%)
- `head.html` untouched (no font lines)

**Chrome (existing blocks rewired):**
- `blocks/header/{header.js,header.css}` — loads `/fragments/nav/header`, identifies elements structurally (first picture, only ul, last anchor), rebuilds with `.lockup`/`.nav-links`/`.nav-cta` classes
- `blocks/footer/{footer.js,footer.css}` — loads `/fragments/nav/footer`, identifies columns structurally (brand col = has picture; link cols = have ul; legal col = paragraphs only)
- `content/fragments/nav/{header,footer}.html`

**35 blocks built, by cluster:**

Cluster A (shared + home/about/contact, 14 blocks):
`cta-band`, `callouts`, `portfolio-excerpt`, `principals-excerpt`, `philanthropy-note`, `home-masthead`, `about-masthead`, `page-masthead`, `feature-property`, `disciplines`, `careers-excerpt`, `sub-pages`, `form`, `visit`

Cluster B (corporate sub-pages, 9 blocks):
`discipline-rows`, `portfolio-masthead`, `filters`, `catalog`, `timeline`, `principles`, `pull-quote`, `partners`, `posture-quote`

Cluster C (service pages, 8 blocks):
`services`, `reporting-cadence`, `phases`, `capital-note`, `pipeline`, `roles`, `approach`, `completed`

Cluster D (people pages, 4 blocks):
`posture`, `job-filters`, `openings`, `profiles`

**13 content pages built:**
`index`, `about-us`, `contact-us`, `what-we-do`, `portfolio`, `history`, `striving-for-excellence`, `philanthropy`, `management`, `development`, `construction`, `careers`, `principals`

## Notes for the next person

- `philanthropy-note` uses simple class-variant pattern: `<div class="philanthropy-note split">` for the about-us 2-col version. Block JS emits same DOM either way; CSS does the layout switch.
- `home-masthead` verb statement is authored as a single pipe-separated string (`Develop|Acquire|Reposition|Manage`); JS splits into `.word` spans.
- `disciplines` "more" link is a styled text link (NOT a button) — author as plain `<a>`, per-block CSS handles the underline/arrow.
- Several blocks reference images (e.g. `embassy-charlotte.png`, `wake-education-foundation.png`) that may not yet exist in the prototypes' `images/` folder — placeholder-fallback CSS renders a branded gradient if `<img>` 404s.
- `job-filters` + `openings` communicate via a `cmc:job-filters:change` CustomEvent on `document`. Property facet captures clicks but doesn't filter (per-row property metadata is free-text); type facet filters.
- `filters` (portfolio) + `catalog` (portfolio) are wired the same way via `cmc:filter-change`; actual filtering of catalog cards is downstream work.
- Per-page Mezzanine bands (`capital-note` / `approach` / `posture-quote` / `philanthropy-note.split`) are deliberately separate blocks rather than collapsed — each can iterate independently.
