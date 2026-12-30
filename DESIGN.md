# Design Direction — Atmavara Law Firm

Dial: `ENERGY 1 / RHYTHM 2 / MOTION 2`

## Identity
A restrained, editorial legal site for an Indonesian firm advising on energy, mining, construction, civil, criminal, and administrative law. Light paper ground paired with deep forest green surfaces communicates calm authority and factual rigor.

## Palette
- **Primary (`--green`: `#142A27`, `--green2`: `#1E3B37`)**: deep forest green anchoring header, hero, and key interactive tools.
- **Secondary (`--sand`: `#E5CDA9`, `--gold`: `#CAAE79`)**: warm parchment tone for primary CTAs on dark surfaces and editorial highlights.
- **Ground (`--paper`: `#FBFAF7`, `--ink`: `#17231F`, `--mute`: `#3E4E4A`)**: high-contrast reading surfaces for long-form legal guidance.
- **Accent (`--soil`: `#D0633A`, dark button fill `#A8431D`)**: used sparingly for focus rings, cleared-land risk areas in the map, and unresolved checklist/test states. `#A8431D` is used behind white text to preserve WCAG AA contrast.

## Typography
- **EB Garamond (`500`)**: serif headings and editorial pull quotes giving the site a formal legal voice.
- **Inter (`400`, `500`, `600`, self-hosted)**: chosen for crisp bilingual legibility (EN/ID), dense practice lists, and `tabular-nums` alignment in the map timeline and tools.

## Layout & Footer
- Asymmetric hero, alternating light/dark/sand bands, sticky group headings on `/services`, and interactive split views on `/tools`.
- Footer uses 4 asymmetrically weighted columns (`1.6fr 1fr 1fr 1.4fr`) because the site actually has four distinct link groups: Brand identity, 6 core practice areas, 7 firm/legal pages, and direct partner contact details.

## Motion
- `MOTION 2`: short scroll-reveal entrances (`0.65s–0.8s`), directional hover washes, and native view transitions across routes. No looping animations. Respects `prefers-reduced-motion: reduce`.
