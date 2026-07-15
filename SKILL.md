---
name: rollops-design
description: Use this skill to generate well-branded interfaces and assets for RollOps (the roll-off dumpster operations platform), either for production or throwaway prototypes/mocks/etc. Contains essential design guidelines, colors, type, fonts, assets, and UI kit components for prototyping.
user-invocable: true
---

Read the README.md file within this skill, and explore the other available files.

If creating visual artifacts (slides, mocks, throwaway prototypes, etc), copy assets out and create static HTML files for the user to view. If working on production code, you can copy assets and read the rules here to become an expert in designing with this brand.

If the user invokes this skill without any other guidance, ask them what they want to build or design, ask some questions, and act as an expert designer who outputs HTML artifacts _or_ production code, depending on the need.

## Quick map
- `styles.css` — link this one file to get every token + webfont.
- `tokens/` — colors, typography, spacing, radius, shadow, motion, fonts.
- `components/` — React primitives (Button, StatusPill, CommandMenu, …). Each has a `.d.ts` (props) and `.prompt.md` (usage).
- `ui_kits/dispatch-console/` and `ui_kits/driver-app/` — full interactive product recreations to copy patterns from.
- `guidelines/` — foundation specimen cards.
- `assets/logo/` — placeholder tenant mark (white / ink / accent). Replace per operator.

## Non-negotiables (see README for the full guide)
- Light, refined, Linear/Vercel-grade. Near-white canvas `#fafaf9`, hairline stone borders, type carries hierarchy. Avoid the "Halloween" trap: orange is an accent, never a wash.
- Per-tenant = `--accent-base` (placeholder default `#F97316`) + logo. Nothing else changes per operator.
- Fonts: Space Grotesk (display/numbers), Hanken Grotesk (UI — not Inter), JetBrains Mono (IDs/data).
- Status = soft tinted pills + small dots, never loud badges. Fixed vocabulary (Scheduled, En route, On site, Available, Watch, Overdue).
- Copy is terse, sentence-case, imperative, numeric. No emoji. Icons are Lucide line icons.
- AI is quiet: ⌘K command palette, one-tap SmartSuggest (always shows its reason), ambient WatchInsight (never alarmist).
- Driver/field screens: high contrast, large type, 44px+ targets, `[data-surface="field"]`.

## Consuming components
In an HTML file: link `styles.css`, load `_ds_bundle.js`, then `const { Button, StatusPill } = window.RollOpsDesignSystem_3f2f79` inside a `<script type="text/babel">`. Pass icons as nodes (`iconLeft={<i data-lucide="plus" />}`) and call `lucide.createIcons()` after render.
