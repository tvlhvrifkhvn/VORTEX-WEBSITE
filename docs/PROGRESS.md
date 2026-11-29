# Progress

| Segment | Status | Date | Notes |
|---|---|---|---|
| S0 Setup & intake | done | 2026-11-14 | Next 16.4 static export, tokens, content stubs, API adapter, docs. Intake Request sent. |
| S1 Design system & primitives | done | 2026-11-14 | Intake applied. All §10.1 UI + §6.2 motion primitives, /styleguide. Audited 390 + 1440, reduced motion, review mode, dialog keyboard. |
| S2 Global layout + Home A | done | 2026-11-14 | Header (dropdown, auto-hide), mobile menu, footer + newsletter, CtaBand, Breadcrumb, skip link, UTM, Org JSON-LD; home 01–07. Audited 390 + 1440, menu focus trap, dropdown, auto-hide. |
| S3 Home B | done | 2026-11-14 | Home 08–15, lib/calculator.ts, comparison, FAQ (6 home items), work samples list. Audited 390/768/1280/1440: no overflow, 1 H1, targets ≥44px. |
| S4 File pages | done | 2026-11-14 | /real-estate-va and /insurance-supplementing; shared file components, PricingCards, FaqSection; service includes + 8 FAQs. Audited 390 + 1440. |
| S5 Pricing + Savings calculator | done | 2026-11-14 | /pricing (file toggle via ?file=, cards, plan table, every-plan strip, billing FAQ) and /savings-calculator (sticky inputs, breakdown, how-we-calculate). Audited 390 + 1440. |
| S6 Work, How we work, About, Resources | done | 2026-11-14 | /work (filter + lightbox), /how-we-work, /about, /resources (email-gate dialog, mock). Audited 390 + 1440; filter, dialog focus return, form error/success tested. |
| S7 Book a call, FAQ, Legal, 404 | done | 2026-11-14 | /book-a-call (calendar fallback, pre-filled lead form, SMS draft), /faq (5 tabs, FAQPage JSON-LD), /privacy + /terms drafts, 404. Audited 390 + 1440; form validation/prefill/success tested. |
| S8 Launch prep | done | 2026-11-14 | Metadata (title template, OG/Twitter, og.png), JSON-LD (Organization, ProfessionalService, Service, FAQPage, BreadcrumbList), sitemap/robots, llms.txt. AccessLint: 0 violations on all public pages. Lighthouse mobile (compressed): 90–95 / 100 / 100 / 100. Final audit 14 pages × 390/1440 clean. |

## Known issues
- `ui.shadcn.com` is blocked by the network policy → `npx shadcn add` won't work; paste component code instead (21st.dev is reachable).
- Next 16 ships `AGENTS.md` ("read node_modules/next/dist/docs before coding") — APIs may differ from older Next; check docs there when unsure.

- 21st.dev free tier: 2 code retrievals/day (resets 00:00 UTC). Nice-to-have slots 10–14 get built in-house unless pasted.
- Chromium full-page screenshots stop at 16,384px (home is ~18,000px): capture the bottom with viewport shots.
- Full-page screenshots don't trigger scroll-based Reveal/LineDraw; check those by scrolling.

- If a CSS/token change doesn't show up in the build, delete `.next/` (stale Turbopack CSS cache) and rebuild.

## Revisions
| Date | Summary |
|---|---|
| 2026-11-14 | Hero H1 hierarchy (--text-hero), phone hero spacing/bar, SpecStrip wrap, marquee OFF fix, night-shift contrast |
| 2026-11-14 | Typographic apostrophes, theme-color/autocomplete details, lazy home leaves, phone numeral scramble, themed cursor label |
| 2026-11-14 | Sample pricing (single source), core/add-on services, stats bento, valid time scramble, clock rule |
| 2026-11-18 | Home cut to 10 sections (−41%/−37%), /services page, dropdown nav, desk search, visitor mode, section index, progress hairline, mobile action bar, next pager, back to top |
| 2026-11-23 | Design polish pass: rhythm tokens, SectionRule/ActionGroup/StatusChip, split FAQ + new accordion, file-panel symmetry + row reveal, index in margin, night shift top-aligned, savings/start/founder fixes (docs/POLISH.md) |
| 2026-11-27 | Hero rebuilt: full-width "Back office", one-line deck, 12-col band with photo under the third index column; copy in trade terms 
| 2026-11-27 | Stats bento: nothing spills, one number size, slower digit scramble, section spacing 3.5–6rem 
| 2026-11-27 | Stats: Anton numerals, full-height hours grid, label moved under grid 
| 2026-11-27 | Stats: no index letters, sizes by role, savings gauge in C, E orange 
| 2026-11-27 | Stats: square grid, "40" to the grid base, units beside numbers, savings ring 
| 2026-11-27 | Stats: blur-in numbers, justified <24, larger 2, smaller 1, minimal rounded ring 
| 2026-11-27 | Laptop widths (100% zoom): no wrapped numbers, clean hero base line, footer email break 
| 2026-11-28 | File panels: single action, no chip, taller photo, no row-04 gap, bigger Anton numerals, hover fix 
| 2026-11-28 | Stats: turning globe in the 72% ring, cursor mesh trail on the founder tile 
| 2026-11-28 | Night shift: Anton time edge to edge, title line removed, moving signal wave 
| 2026-11-28 | Night shift: wave is the scroll progress (taller), time blurs in per step 
| 2026-11-28 | Savings: Anton result, wider photo at laptop widths, slower digit scramble 
| 2026-11-28 | How it starts: Anton numerals, even connectors, line to the edge; section spacing 3–4.5rem 
| 2026-11-28 | How it starts centred, no trailing line, tracked numerals; tighter section + header spacing site-wide 
| 2026-11-28 | Home 07: no visible heading or button, balanced text blocks (section ~361px at 1100) 
| 2026-11-28 | FAQ: one-line heading, questions below, giant Anton "?", no buttons 
| 2026-11-28 | FAQ: "Frequently asked questions.", moving wire-mesh "?" 
| 2026-11-28 | Closing CTA merged: footer duplicate row hidden under the orange band; band uses both halves 
| 2026-11-29 | Hero: no hover colour swap, no call link, no rotated label, no section index; wordmark "One" in signal 
| 2026-11-29 | Closing block: orange CTA + white next-page half merged; services header one line; descender fix; services mesh 

## Notes for next session
- Pages: `/` (10 sections), `/services`, both file pages, `/pricing`, `/savings-calculator`, `/work`, `/how-we-work`, `/about`, `/resources`, `/styleguide`. All 14 public routes built and audited. Phase 1 complete — revisions only (CLAUDE.md §9) until Phase 2.
- Shared PageHeader (components/sections/shared/page-header.tsx) is the hero for single pages (S6/S7 reuse it). Other routes 404 until their segments (nav links already point to them).
- Preview: https://claude-github-connection-7kt0gt-vortex-website.talhaarifone.workers.dev (Cloudflare Workers, auto-builds on push).
- Primitives: components/ui (button, section, section-header, spec, labels, tile, image-frame, text, wordmark, accordion, tabs, slider, dialog, field, choice), components/motion (§6.2 all), components/layout (motion-toggle, review-mode).
- Root layout has boot script + MotionProvider + ReviewMode. Header/footer/skip link come in S2.
- Content stubs export `meta`; sections are added to each file in its segment.
