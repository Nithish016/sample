# PRAGYA AI — Typography System

**Source:** `PRAGYA AI - Design System` (`assets/canvas_node_node_11888937227375579058`) & `tailwind.config.js` embedded across all `23` screens in `projects/16807689745449912459`.

---

## 1. Font Families

| Role | Tailwind Utility | Google Fonts Load | Weights Loaded | Purpose |
|---|---|---|---|---|
| Display / Headline / Title | `font-display`, `font-headline`, `font-title` | `Space Grotesk` | `500`, `600`, `700` | Hero headlines, kingdom titles, modal headers, brand wordmark (`PRAGYA AI`) |
| Body & UI Labels | `font-body`, `font-label` | `Ubuntu` | `400`, `500`, `700` | Navigation items, prose descriptions, button labels, badges, inputs |
| Tabular & Code Monospace | `font-mono` | `Space Mono` | `400`, `700` *(config `mono-md` sets `500`)* | XP counters, Gold Coins, Streaks, timers, percentages (`tabular-nums`), Python snippets |
| Icon Font | `.material-symbols-outlined` | `Material Symbols Outlined` | Variable `wght 100..700`, `FILL 0..1` | All UI & gamification icons (`1em × 1em`, vertical-align middle) |

### Typography Governance (`designMd`)
- **Pixel-art fonts are prohibited** for paragraphs, navigation, buttons, badges, and core learning content.
- Headings use tight negative tracking (`-0.5px` to `-0.15px`) and compact `1.15–1.25` line-height ratios; body copy maintains ~`1.5` line-height for readability on `#080D18` / `#101827` dark surfaces.
- Note: `designMd` YAML specifies `Ubuntu` for `title-md`, whereas `tailwind.config.js` maps `font-title` to `"Space Grotesk"`; in practice, screens combine `font-title text-title-md` (Space Grotesk `600`) for subheadings and player titles.

---

## 2. Type Scale Tokens

| Token (`data-design-text-token`) | Tailwind Class | Font Family | Font Size | Line Height | Weight | Letter Spacing | Usage |
|---|---|---|---|---|---|---|---|
| `display-lg` | `text-display-lg` | `Space Grotesk` | `44px` | `50px` | `700` | `-0.5px` | Landing page hero & showcase titles (`lg:text-display-lg`) |
| `display-lg-mobile` | `text-display-lg-mobile` | `Space Grotesk` | `30px` | `36px` | `700` | `-0.25px` | Responsive mobile display heading |
| `headline-lg` | `text-headline-lg` | `Space Grotesk` | `32px` | `38px` | `700` | `-0.25px` | Page H1 headers (`Explore Worlds`, `Course Details`, `AI Companion`) |
| `headline-md` | `text-headline-md` | `Space Grotesk` | `24px` | `30px` | `600` | `-0.15px` | Section H2 titles (`Kingdom Syllabus`, `Leaderboard`, `Settings`) |
| `title-lg` | `text-title-lg` | `Space Grotesk` | `20px` | `26px` | `600` | `0px` | Card headers, `PRAGYA AI` wordmark, selected kingdom heading |
| `title-md` | `text-title-md` | `Space Grotesk` *(Tailwind)* / `Ubuntu` *(designMd)* | `16px` | `22px` | `600` | `0px` | Next activity titles, card subtitles, adventurer HUD name |
| `body-lg` | `text-body-lg` | `Ubuntu` | `16px` | `24px` | `400` | `0px` | Hero lead copy, AI mentor dialogue bubbles |
| `body-md` | `text-body-md` | `Ubuntu` | `14px` | `21px` | `400` | `0px` | Card descriptions, Weekly Challenge description, helper text, chat text |
| `label-lg` | `text-label-lg` | `Ubuntu` | `14px` | `18px` | `500` | `0.1px` | Sidebar navigation items, primary/secondary button labels, greeting name |
| `label-md` | `text-label-md` | `Ubuntu` | `12px` | `16px` | `500` | `0.25px` | Level label, top overlay controls, input labels, metadata subtitles |
| `label-sm` | `text-label-sm` | `Ubuntu` | `12px` | `16px` | `500` | `0.4px` | Compact status pills (`Selected`, `Active`, `Locked`), XP to next level |
| `mono-md` | `text-mono-md` | `Space Mono` | `14px` | `20px` | `500` | `0px` | Prominent mastery percentages (`75%`), code options, timers |
| `mono-sm` | `text-mono-sm` | `Space Mono` | `12px` | `16px` | `400` | `0.2px` | Top bar `2,450 / 3,000 XP`, `1,250` coins, `3/5` hearts, `12d` streak, `+150 XP` pills |

---

## 3. Number & Formatting Conventions (`designMd` Voice Strategy)
- **Tabular Alignment:** Numeric HUD badges apply `tabular-nums` alongside `font-mono`.
- **Coins:** Comma-separated integers (`1,250`).
- **XP Rewards:** `+` prefixed (`+150 XP`, `+400 XP`).
- **Completion Ratios:** `completed/total` paired with percentage (`12/16`, `75%`).
- **Durations:** Concise minute notation (`18 min`, `10 min`).
