# APEX Corporate

B2B enterprise / consulting sub-theme for [APEX](https://www.drupal.org/project/apex). Refined Hero + Features + CTA homepage with three landing layouts (long-form sales page, case study, team / about). Targets B2B enterprises, mid-market services, consulting firms, and professional services.

## Overview

apex_corporate is the catalog's confident-restraint sub-theme. Per the [APEX Sub-Theme Catalog](../../docs/planning/APEX-SUBTHEME-CATALOG.md):

- **Audience**: B2B enterprises, mid-market services, consulting firms, professional services
- **Visual identity**: Space Grotesk grotesque display + Source Serif 4 readable body + Inter UI sans, Slate 800 corporate charcoal + Yellow 700 restrained copper accent + Cyan 700 sales CTAs
- **Homepage archetype**: Hero + Features + CTA (refined)
- **Landing layouts**: long-form sales page, case study, team / about
- **Content emphasis**: service (solutions / industries), case_study (proof points), person (leadership), testimonial (social proof), announcement (press releases)

## Audience

Sites where buyer credibility derives from analyst recognition + customer logos + ESG/CSRD reporting + IR transparency. Drupal already powers Tesla, Pfizer, Mercedes-Benz, IKEA, and major consulting firms. Per EU CSRD effective 2024+, ESG reporting is enterprise table-stakes; per B2B martech research, account-based marketing is standardizing. apex_corporate makes analyst-recognition + ESG-disclosure + IR-CTA first-class concerns.

## Visual identity

| Aspect | Choice |
|---|---|
| Display font | Space Grotesk (Inter Tight / Inter / system fallback) — sharp, confident grotesque |
| Body font | Source Serif 4 (Source Serif Pro / Charter / Georgia / Times fallback) — readable serif for long-form sales pages and case-study reading |
| UI font | Inter (system fallback) — sans for navigation, breadcrumbs, footer chrome |
| Type scale | H1 clamp(2rem, 3vw + 1rem, 3.25rem); body 16px / 1.55 line-height marketing, 1.4 in resource libraries |
| Palette | Slate 800 `#1e293b` corporate primary + Slate 500 `#64748b` secondary + Yellow 700 `#a16207` restrained copper accent (analyst / ESG / IR) + Cyan 700 `#0e7490` sales CTAs (overridable via `apex_schemes` for corporate-brand standards) |
| Density | Comfortable in marketing pages, dense in resource libraries (case-study indices, press archives, ESG reports) |
| Reading measure | 65ch (long-form sales-page legibility) |
| Layout direction | LTR + RTL via logical properties |
| Accessibility | WCAG 2.2 AA baseline. 3px copper focus ring, 44px+ touch targets. |

## Layouts

### Homepage — Hero + Features + CTA (refined)

Region map per the catalog:

```
[apex_top_bar — language switcher + investor relations + careers]
[apex_header — logo + utility nav]
[apex_main_navigation — solutions / industries / case studies / about / contact]
[apex_hero — split-content (industry-targeted + Talk-to-sales CTA)]
[apex_content_pre — featured solutions (apex-corporate-solution-card 3-up)]
[apex_content — industry-specific case studies + recent insights]
[apex_content_post — testimonial pull + apex-corporate-analyst-strip + apex-corporate-esg-strip]
[apex_footer — solutions + industries + apex-corporate-investor-cta + ESG + careers]
```

### Landing layouts

| Archetype | Drupal template | Content type |
|---|---|---|
| Long-form sales page | `node--apex-service--full.html.twig` | apex_service |
| Case study | `node--apex-case-study--full.html.twig` | apex_case_study |
| Team / about page | `node--apex-page--about.html.twig` (template suggestion) | apex_page |

## SDC components

Per the catalog spec — 5 components ship with apex_corporate:

- `apex-corporate-solution-card` — three sizes (featured / grid / compact); industry tag + outcome bullets + Talk-to-sales CTA
- `apex-corporate-case-study-card` — three sizes (feature / grid / logo-strip); logo-dominant social-proof with outcome metric + industry tag
- `apex-corporate-analyst-strip` — Gartner / Forrester / IDC / 451 Research recognition strip with optional report links
- `apex-corporate-esg-strip` — sustainability / ESG quick-stats with environmental / social / governance category accents and CSRD / GRI / SASB / TCFD standard tags
- `apex-corporate-investor-cta` — IR footer block with ticker + exchange + latest-earnings + annual-report links

Components live in `components/<name>/` per the [sub-theme contract](../../docs/architecture/sub-theme-contract.md#sdc-components-contract).

## Demo content

apex_corporate's demo content pack (`content/`) imports ~50 nodes via `drush apex:import-demo apex_corporate`:

| Content type | Count |
|---|---|
| apex_service (solutions) | 10 |
| apex_case_study | 12 |
| apex_person (leadership) | 10 |
| apex_testimonial | 12 |
| apex_announcement (press releases) | 6 |

## Installation

```bash
composer require drupal/apex_corporate
drush theme:enable apex_corporate
drush config:set system.theme default apex_corporate
drush cr
```

The sub-theme **automatically enables every APEX module** the parent theme depends on.

To install the demo content pack:

```bash
drush apex:import-demo apex_corporate   # Drush command shipped by W5 Phase A scaffolding
```

## Customization

Per the [APEX cascade-layer contract](../../docs/architecture/css-cascade-layers.md):

- **Plain CSS** in this sub-theme beats every `@layer apex.*` rule. Brand assertions (Space Grotesk + Source Serif 4 + Inter trio, slate / copper / cyan palette, dual-CTA discipline) go here.
- **Layered CSS** (`@layer apex.base`, `@layer apex.components`, etc.) opts into a default that admin Live Editor / modules can override.

Corporate brand standards typically swap slate primary, copper accent, and cyan sales-CTA via apex_schemes for the buyer's brand-mark hierarchy. The engine derives the full per-region palette from those primary/secondary/accent anchors.

## ESG / regulatory notes

- The `apex-corporate-esg-strip` SDC supports CSRD / GRI / SASB / TCFD standard tags as a first-class prop, so disclosure-credibility chrome lands at the component level rather than as inline copy.
- The `apex-corporate-investor-cta` SDC includes ticker + exchange display because public-company prospects scan the IR block before reading the marketing copy.
- Account-based marketing personalization is supported via apex_taxonomy industry + company-size vocabularies; not bundled in the sub-theme but expected to be referenced by template suggestions in W3 Phase 1.

## Dependencies

- Drupal core `^11.1`
- `apex_theme` (parent theme — auto-pulls every APEX module the parent depends on)

## Screenshots

_Pending Phase 5 docs polish per [W2 v1-readiness](../../docs/planning/workstreams/2-apex-v1-readiness.md)._

## Changelog

See [CHANGELOG.md](./CHANGELOG.md).

## Troubleshooting

_Pending Phase 5 docs polish. For now, see [APEX-KNOWLEDGE-BASE.md](../../docs/APEX-KNOWLEDGE-BASE.md) and the [APEX briefing](../../docs/APEX-BRIEFING.md)._

## License

GPL-2.0-or-later. Part of the [APEX](https://www.drupal.org/project/apex) design system. Sub-themes are FREE per the [APEX commercial structure](../../docs/planning/workstreams/INDEX.md#commercial-structure-locked-expanded-2026-04-26).
