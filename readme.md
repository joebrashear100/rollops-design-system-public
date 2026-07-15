# RollOps Design System

The visual language for **RollOps** — a roll-off dumpster operations platform built for the two people who run a haul: the **dispatcher** at the desk and the **driver** in the cab. The office gets a clean, light command console; the field gets a glanceable, sunlight-readable view.

RollOps is **multi-tenant**: the system is designed to be themed per operator. Only two things change — the **logo** and the **accent color**. Everything else — neutrals, type, spacing, status language, components — stays constant. The whole accent ramp is derived from a single token (`--accent-base`) so re-theming is a one-line change.

The tenant shipped in this repo — **Acme Roll-Offs**, accent `#F97316` — is a **fictional placeholder**, present only so the kits and specimen cards have something to render. Swap `--accent-base` in `tokens/colors.css` and the three files in `assets/logo/` to theme it for a real operator.

The aesthetic target is **Linear/Vercel-grade**: a near-white canvas (`#fafaf9`), hairline borders, warm-neutral grays carrying structure, and type doing the hierarchy. We deliberately avoid the **"Halloween" failure mode** — heavy dark surfaces drenched in orange. Orange is a scalpel, not a paint roller: it marks the one primary action, the focus ring, and a few priority accents. Status is carried by **soft tinted pills and small dots**, never loud solid badges.

AI is **woven in quietly**, never announced: a ⌘K command palette that turns plain English into a job, one-tap smart-assign suggestions, and an ambient "watch" insight for aging containers. The sparkle and a touch of accent are the only signals that intelligence is present.

---

## Sources

This system was built from a **written brief**. There was **no codebase and no Figma** to reference — the brief was self-contained.

**Substitutions flagged for the user:**
- **Tenant logo** — `assets/logo/` ships a generic placeholder mark (a roll-off container silhouette + "ACME ROLL-OFFS" wordmark) in white, ink, and accent variants. It exists to fill the slot; replace all three with the operator's real artwork.
- **Fonts** are loaded from the **Google Fonts CDN** (Space Grotesk, Hanken Grotesk, JetBrains Mono) — no self-hosted binaries were provided. To ship offline, drop `.woff2` files in `assets/fonts/` and replace the `@import` in `tokens/fonts.css` with local `@font-face` rules.
- **RollOps platform mark** — no art was provided for the *platform* (vs. the tenant), so the console renders a small typographic "ROLLOPS · DISPATCH" lockup beside the tenant logo. Replace if a real mark exists.
- **Icons** — [Lucide](https://lucide.dev) via CDN (see Iconography). No project icon set existed to import.

---

## Content fundamentals

The voice is a **dispatcher's voice**: terse, operational, and confident. Copy is written to be read at a glance — on a busy board or a phone propped on a dashboard in the sun.

- **Person.** Address the user as **you**, implicitly. Most UI copy is **imperative** with no subject: "Assign closest driver," "Mark complete," "Review 3 containers." The system refers to itself as RollOps only when necessary; it does not say "I".
- **Casing.** **Sentence case** everywhere — buttons, headings, menus ("New job," not "New Job"). The only uppercase is the **overline label** (small caps, tracked `0.09em`) used above metrics and section eyebrows ("ON-TIME TODAY"). Mono identifiers keep their native casing (`RO-2240`, `JOB-1184`).
- **Brevity.** Prefer the shortest true phrasing. "3 containers past 14 days" beats "You currently have several containers that have been on site for more than fourteen days." Drop pleasantries ("please," "your"). Numbers are concrete and specific.
- **Numbers & units.** Always real and tabular: `6.2 tons`, `0.8 mi`, `8:00–10:00`, `94%`. IDs and quantities render in **JetBrains Mono** so they line up like equipment readouts.
- **Status words.** A small fixed vocabulary: *Scheduled, En route, On site, Available, Watch, Overdue, Completed.* Reuse them exactly; don't invent synonyms.
- **AI tone.** Suggestions state the recommendation **and the reason** ("Assign to Truck 12 — closest available, 0.8 mi"). The watch insight is calm and specific, never alarmist; it offers one action and is always dismissible. No hype, no "magic."
- **Errors.** Plain and actionable: "No trucks available. Try tomorrow?" — never "Oops! Something went wrong."
- **Emoji.** **None.** The brand has zero emoji. Iconography is Lucide line icons only.
- **Vibe.** Capable, grounded, blue-collar-meets-software. Think a well-run yard: nothing flashy, everything in its place.

---

## Visual foundations

### Color
- **Canvas** is warm near-white `#fafaf9` (stone-50). Cards and panels are **pure white** (`#ffffff`) so they lift a half-step off the canvas with only a hairline + whisper shadow.
- **Neutrals** are a **warm stone** ramp (50→950). They carry *all* structure — borders, text, dividers, sunken wells. If you're reaching for a gray, it's stone.
- **Accent** is a single per-tenant orange (`#F97316`), exposed as `--accent-base` with a full 50–900 ramp derived via `color-mix`. Used sparingly: the primary button, focus rings, active nav, the AI sparkle, and "priority" accents. **Never** as a background wash or on large surfaces.
- **Status hues** are fixed across tenants and always appear as **soft tint + hairline border + small dot**: neutral (scheduled/idle), blue (en route/on site/info), green (available/done), gold-amber (watch/caution — deliberately pushed off the orange accent so they never collide), red (overdue/alert). Tints are ~8–15% saturation on white; text sits at the 600 step.
- **Field surface** (`[data-surface="field"]`) overrides push text toward stone-950 and saturate status colors for **outdoor sunlight legibility**.

### Type
- **Space Grotesk** — display: page titles, hero numerals, card titles, big addresses. Tight tracking (`-0.02em` to `-0.03em`).
- **Hanken Grotesk** — all UI: body, labels, buttons, table text. (Explicitly **not Inter**.)
- **JetBrains Mono** — data: container IDs, plate/ticket numbers, weights, distances, times, table figures. Tabular lining numerals so columns align.
- Base UI size is **14px** (dense console); the field app scales up (16–34px) with heavier weights. Minimum body 12px (meta only).

### Space, radius, elevation
- **4px spacing grid.** Default control height 36px (console), 48px (driver), 44px minimum touch target.
- **Restrained radii.** Cards/inputs ~8–10px, larger surfaces 14–18px, pills/dots/avatars full. Nothing is pill-round unless it's a pill.
- **Hairline-first elevation.** Structure comes from `1px` stone borders, not shadows. Shadows are subtle and warm-tinted (`rgba(28,25,23,…)`): `xs` on resting cards, `md`/`lg` for popovers, `xl` for modals only. No hard or colored drop shadows.

### Cards, borders, surfaces
- A **card** = white surface + `1px` `--border-subtle` (stone-200) + `--radius-lg` + `--shadow-xs`. Header/footer dividers are the same hairline; footers sit on a sunken stone-100 bar.
- **No** "rounded card with a colored left-border accent" — that trope is banned. Callouts use a full tinted surface + complete hairline border, not a left stripe.

### Motion
- Quick and confident, **no bounce**. Standard easing `cubic-bezier(0.2,0,0,1)`; reveals use a soft ease-out. Durations 120–260ms. Pulses are reserved for genuinely live states (en route dot, watch monitor). Everything respects `prefers-reduced-motion`.

### Interaction states
- **Hover:** neutral controls get a stone wash (`--surface-hover`); primary darkens to accent-600. Cards marked interactive lift 1px.
- **Press:** a 0.5px nudge down; filled buttons go to the 700 step. No scale-bounce.
- **Focus:** a 3px accent-tinted ring (`--shadow-focus`) via `:focus-visible`, plus a 2px accent outline on bare elements.

### Backgrounds & imagery
- Backgrounds are **flat** near-white. No gradients on content surfaces (the driver backdrop uses one *very* subtle stone radial behind the device, and that's the only gradient in the system). No textures, no patterns, no decorative blur. Backdrop blur appears only where it's functional: modal/command scrims (2px) and the iOS device chrome.
- There is **no brand photography** in this system yet. If imagery is added, keep it warm, plain, and documentary (a real yard, real trucks) — not stock-glossy. Use `<image-slot>` placeholders rather than inventing images.

### Layout rules
- Console: fixed 234px left sidebar + 62px top bar; content scrolls. Driver: single-column phone, fixed status/header, sticky bottom action bar for the primary field action.

---

## Iconography

- **Library:** [**Lucide**](https://lucide.dev), loaded from CDN (`unpkg.com/lucide`). It matches the brand: thin (`~1.8px`), geometric, consistent line icons — the Linear/Vercel register. No existing project icon set was available to import, so Lucide is the documented standard (flagged as a substitution).
- **Usage:** in HTML cards/kits, place `<i data-lucide="truck"></i>` and call `lucide.createIcons()` after render (the kits do this in a `useEffect`). In components, icons are passed as **nodes** (`iconLeft={<i data-lucide="plus" />}`) so consumers choose the set.
- **Sizing:** 16–18px inline in the console, 20–22px in the driver app. Icons inherit `currentColor`; they take the accent only inside primary buttons, the AI sparkle, and active nav.
- **Common glyphs:** `truck`, `container`, `package-plus` (delivery), `package-minus` (pickup), `repeat` (swap), `map-pin`, `sparkles` (AI), `eye` (watch), `sliders-horizontal`, `circle-check-big`, `navigation`, `camera`.
- **Emoji & unicode:** never as iconography. The only non-Lucide glyphs are keyboard hints in mono (`⌘K`, `↵`, `↑↓`) and the en-dash in ranges.
- **Logo** is a raster PNG (shield emblem), per-tenant. Variants in `assets/logo/`: `-white` (on dark/field), `-ink` (on light console), `-accent` (rare, on neutral).

---

## Index / manifest

**Root**
- `styles.css` — the single entry point consumers link. `@import` manifest only.
- `tokens/` — `colors.css`, `typography.css`, `spacing.css`, `radius.css`, `shadow.css`, `motion.css`, `fonts.css`, `base.css`.
- `assets/logo/` — `acme-white.svg`, `acme-ink.svg`, `acme-accent.svg`.
- `guidelines/` — foundation specimen cards (Colors, Type, Spacing, Brand) shown on the Design System tab.
- `components/` — reusable primitives (below).
- `ui_kits/` — full-product recreations (below).
- `readme.md` (this file), `SKILL.md`.
- *Generated, do not edit:* `_ds_bundle.js`, `_ds_manifest.json`, `_adherence.oxlintrc.json`.

**Components** (`window.RollOpsDesignSystem_3f2f79.*`)
- `forms/` — **Button, IconButton, Input, Select, Checkbox, Switch, SegmentedControl**
- `feedback/` — **StatusPill, StatusDot, Tag, Tooltip, Callout, Toast**
- `data/` — **Card, StatReadout, Avatar, ProgressMeter**
- `navigation/` — **Tabs**
- `overlay/` — **Dialog**
- `intelligence/` — the **RollOps Intelligence** family: **CommandMenu** (⌘K, Create/Ask modes), **AskPanel** (ask-your-data), **SmartSuggest** (suggest driver), **WatchInsight** (overdue watch), **NudgeCard** (idle / missed-revenue), **LeadDraftCard** (after-hours lead reply), **AiLabel** (the shared marker)

Each component directory has `Name.jsx` + `Name.d.ts` + `Name.prompt.md` and one `@dsCard` HTML showing its states.

**UI kits**
- `ui_kits/dispatch-console/` — the light office console. `index.html` + `data.js` + `AppShell.jsx`, `DispatchBoard.jsx`, `ContainersView.jsx`, `App.jsx`. Interactive: switch nav, ⌘K natural-language entry, smart-assign dialog, toasts.
- `ui_kits/driver-app/` — the field route runner in an iPhone frame. `index.html` + `driver-data.js` + `DriverApp.jsx` + `ios-frame.jsx`. Interactive: open a stop, step Start drive → Arrived → Mark complete, route progress.

---

## RollOps Intelligence (the AI layer)

AI is a single, named, consistent layer — **orange accent + sparkle + the `AiLabel` marker** (never purple, never a separate "AI theme"). Six features, all built as `intelligence/` components:

- **Command bar** (`CommandMenu`) — natural-language *create*, with a visible "RollOps Intelligence" header and a Create / Ask toggle.
- **Suggest driver** (`SmartSuggest`) — inline on each unassigned job; picks the next available driver whose existing run is in the **same cluster** as the new job (route-fit, not least-loaded). One tap to accept.
- **Watch** (`WatchInsight`) — ambient overdue-container monitor; ties to turn-time = revenue via the `metric` line.
- **Ask your data** (`AskPanel`) — plain-English queries ("how many 30s are out", "what'd I gross this week"); lives both in the ⌘K bar (Ask mode) and as a dedicated panel.
- **Nudges** (`NudgeCard`) — idle-asset / missed-revenue alerts that **route work to the office person**.
- **Lead assist** (`LeadDraftCard`) — after-hours web lead → AI-drafted reply, **held for a person to review & send**.

Two rules are baked into the components — do not design around them:
- **Human-in-the-loop on anything customer-facing.** Nudges and lead replies draft and route to a person; they never auto-send. (He explicitly dislikes auto-spam.)
- **Driver-app AI is friction-reduction only** — voice/photo job logging and dump-ticket tonnage capture. No querying, no customer comms on the driver side.

---

## Theming a new operator

1. Set `--accent-base` on `:root` to the operator's color (e.g. `:root{ --accent-base:#2f6f8f }`).
2. Swap the logo asset referenced in the app shell.

That's it — the accent ramp, focus rings, active states, and AI accents all re-derive. Neutrals, type, spacing, and status hues are intentionally **not** tenant-themable.
