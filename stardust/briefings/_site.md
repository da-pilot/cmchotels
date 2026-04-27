<!-- stardust:provenance
  generated_by: briefings
  date: 2026-04-27
  synthesized_inputs:
    - all sections — drafted from stardust/brand-profile.json + .impeccable.md + the live cmchotels.com sitemap and homepage copy. No site-level interview was run; the user opted to draft all 13 pages from existing context to keep momentum.
  note: site-level briefing for a 13-page B2B hospitality investment / management firm. Content reuse map captures cross-page fragment flow.
-->
---
site: CMC Hotels
pages:
  - homepage
  - about-us
  - history
  - striving-for-excellence
  - philanthropy
  - principals
  - contact-us
  - what-we-do
  - management
  - development
  - construction
  - portfolio
  - careers
---

# Purpose

CMC Hotels is a Raleigh-rooted hospitality investment and management firm. The site exists to earn the trust of three reader types — hotel owners, franchise partners, and capital partners — by demonstrating operational range, regional depth, and full-cycle capability. It is **not** a guest-facing site. No room rates, no booking, no lifestyle imagery.

# Navigation

Primary nav (top):

- **About Us** (drops down: History · Striving for Excellence · Philanthropy · Principals · Contact)
- **What We Do** (drops down: Management · Development · Construction)
- **Portfolio**
- **Careers**

Footer nav: same primary structure, plus address (5640 Dillard Dr. #300, Cary, NC 27518), phone +(919) 462-3400, an email per inquiry type, and a LinkedIn link.

The .impeccable.md left a verb-led nav (`Develop · Acquire · Reposition · Manage`) on the table as a future move. Default for now is the noun-led structure above; the prototype phase can decide.

# Shared Messaging

- **Tagline candidate:** "Develop. Acquire. Reposition. Manage." — the four operational verbs as a tight period-cadence statement. Uses the brand's permitted "clever" device (a triple/quartet, max once per page) at the masthead.
- **Alternate tagline:** "Hospitality, run by operators." — positions against absentee-investor firms.
- **Value proposition:** A regional, principal-led hospitality firm with full-cycle capability — the same names develop, manage, reposition, and operate. Track record beats narrative.
- **Geographic anchor:** Cary, NC · Raleigh-Durham · the Carolinas · the Southeast. Restated on every page.

# Content Hierarchy

1. **Portfolio** — the work itself; the proof. The most consequential page after homepage.
2. **What We Do** (and the three discipline pages) — the operating envelope.
3. **Principals** — who's accountable. Capital partners read this first.
4. **History** — context and tenure.
5. **Homepage** — hub that pulls excerpts from all of the above.

Supporting pages (Striving for Excellence, Philanthropy, Careers, Contact) reinforce credibility and access but are not on the primary trust path.

# Content Reuse Map

| Fragment | Source Page | Reused On | Purpose |
|---|---|---|---|
| **property-card** | `/portfolio` | `/`, `/what-we-do`, `/management`, `/development`, `/construction`, `/history` | Show real work; cross-link to the full roster. Excerpt = 3–4 cards on each reuse, with a "View all properties →" CTA. |
| **principal-card** | `/principals` | `/`, `/about-us`, `/history`, `/philanthropy` | Put names and faces against every claim. Excerpt = 2–3 principals. |
| **discipline-card** | `/what-we-do` | `/`, `/portfolio`, `/careers` | Show the four operational verbs; cross-link to discipline pages. Excerpt = all three discipline cards (Management · Development · Construction). |
| **philanthropy-note** | `/philanthropy` | `/`, `/careers` | Civic posture as a hiring + trust signal. Excerpt = one named initiative + one quote. |
| **career-listing** | `/careers` | `/`, `/what-we-do` | Operational pull — the firm is hiring. Excerpt = 3–4 most recent openings. |
| **milestone** | `/history` | `/portfolio`, `/principals` | Anchor properties and people in time. Excerpt = "Year founded · X properties since · Y in pipeline." |

**Rules:**

- The homepage is a hub: it pulls from portfolio, principals, what-we-do, philanthropy, and careers — at least one excerpt from each.
- Each inner page reuses at least one section from a sibling page (not just nav links).
- Reused content is an excerpt (3–4 items), not a full duplicate — creates "see more" motivation with an explicit CTA to the source page.

# Design constraints inherited

From `.impeccable.md` (strong-strength designer rule):

- **No white page grounds.** Every page substrate is Portico Aubergine `#1E1A3E` or Mezzanine Lavender `#6D6B8B`. Linen `#FFFFFF` is reserved for inset cards, photography mounts, and property-detail leaves. The homepage is the most aggressive substrate decision; supporting pages may use Mezzanine to lighten the register.
- **Anti-boring.** No architectural-rendering hero opener as the only move; no all-caps-everywhere heading discipline; no third-person corporate distance in the voice. Each page should have at least one editorial gesture — a typographic statement, a deliberate asymmetry, a quote, a number — that distinguishes it from a generic hospitality-firm template.
- **References:** acehotel.com (editorial type-led), artemishospitality.com (refined design-led B2B), azulhospitalitygroup.com (saturated brand color as substrate).

From `stardust/brand-profile.json`:

- Voice: B2B hospitality, written for owners and partners. No marketing adjective stack. Operational verbs.
- Type: Roboto Condensed (display) + Source Sans 3 (body). Display register is being loosened from the production all-caps default.
- Photography: buildings as heroes, daylight, ground-to-roofline, no people-first shots.
