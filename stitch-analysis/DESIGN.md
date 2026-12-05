# PRAGYA AI — Design System & Architecture Analysis

**Source Stitch Project:** `projects/16807689745449912459` (**Core Design System**)  
**Design System Asset:** `assets/canvas_node_node_11888937227375579058` (**PRAGYA AI - Design System** / `"PRAGYA AI — Arcane SaaS"`)  
**Project Metadata:** `DESIGN_V2` · `PRIVATE` · Updated `2026-12-05T16:00:50.938044Z` · `24` canvas instances (`1` Design System + `23` Desktop Screens)

---

## 1. Visual Direction & Design Principles

PRAGYA AI pairs a **dark SaaS workspace** (`#080D18` / `#101827`) and **translucent dark glassmorphism** (`#182438` with `backdrop-blur-md`) with **atmospheric 3D fantasy educational worlds** and selective **32-bit pixel-art sprites** (reserved for the student adventurer avatar, AI robot companion, Rusty the Lost Robot, and reward badges).

### Guardrails (`designMd`)
- **Do** keep the 3D fantasy world as the hero on dashboard/world views while rendering navigation, course details, quests, and settings in crisp 2D glass panels.
- **Do** pair status colors with icons, labels, or progress indicators so locked, available, in-progress, and completed kingdom states never rely on color alone.
- **Do** reserve pixel-art styling strictly for character avatars, the AI robot companion, Rusty, and achievement badges.
- **Don't** use pixel fonts for paragraphs, navigation, buttons, or core educational text.
- **Don't** apply heavy neon glows, rainbow gradients, or frosted glass to every nested container—reserve accent glows (`#8B7CFF`, `#36D6C5`) for active navigation items, selected kingdoms, and primary CTAs.

---

## 2. Spacing System

All spacing follows an **8px base rhythm** with a **4px half-step**, defined verbatim in `tailwind.config.js` and `PRAGYA AI - Design System`:

| Token | CSS Utility (`Tailwind`) | Value | Primary Usage |
|---|---|---|---|
| `gutter-xs` | `p-gutter-xs` / `gap-gutter-xs` | `4px` | Micro-alignments, stacked label/subtext gaps |
| `gutter-sm` | `p-gutter-sm` / `gap-gutter-sm` | `8px` | Tight pill/badge spacing, inline icon gaps |
| `gutter-md` | `p-gutter-md` / `gap-gutter-md` | `16px` | Dashboard grid gutters, main content padding, header gaps |
| `gutter-lg` | `p-gutter-lg` / `gap-gutter-lg` | `24px` | Top bar horizontal padding, section card padding (`p-6`) |
| `gutter-xl` | `p-gutter-xl` / `gap-gutter-xl` | `32px` | Wide grid/hero column separation |
| `page-margin` | `px-page-margin` | `24px` | Standard page outer margin |
| `section` | `py-section` | `48px` | Vertical marketing/feature section rhythm |

---

## 3. Border Radius Scale

Corner radii stay primarily between **12px and 20px** across major panels and interactive controls, with `full` pills for HUD stats, status chips, and avatars:

| Token | Value | Applied Components & Surfaces |
|---|---|---|
| `sm` | `8px` | Compact segmented tabs (`rounded-sm`), inline mini badges |
| `DEFAULT` | `12px` | Navigation links, buttons, inputs, standard containers (`rounded`) |
| `md` | `16px` | Kingdom cards, interactive cards, Weekly Challenge card (`rounded-md`) |
| `lg` | `20px` | 3D viewport frame, right contextual kingdom panel, Bottom HUD (`rounded-lg`) |
| `xl` | `24px` | Large hero media containers and modal/showcase cards (`rounded-xl`) |
| `full` | `9999px` | XP progress tracks, HUD currency pills, status badges, avatars (`rounded-full`) |

---

## 4. Elevation, Shadows & Glow Tokens

Depth uses tonal canvas layering + `1px` thin `outline-variant` (`#293041`) borders + dark ambient drop shadows + controlled violet/cyan/gold glows observed across all `23` screens:

### A. Ambient Surface Shadows (Dark Midnight `#080D18`)
- `shadow-[0_8px_32px_rgba(8,13,24,0.7)]` — Bottom Player/Companion HUD bar
- `shadow-[0_8px_32px_rgba(8,13,24,0.8)]` — Floating overlay HUD strips
- `shadow-[0_12px_32px_rgba(8,13,24,0.65)]` — `card-elevated` canonical card
- `shadow-[0_12px_36px_rgba(8,13,24,0.8)]` — Secondary floating overlay cards
- `shadow-[0_16px_40px_rgba(8,13,24,0.75)]` — `card-action` right kingdom panel
- `shadow-[0_16px_48px_rgba(8,13,24,0.8)]` / `rgba(8,13,24,0.85)` — Central 3D world viewport & hero panels
- `shadow-[0_20px_60px_rgba(8,13,24,0.9)]` — Focus arena cards (`Dungeon of Knowledge` / story modals)
- `shadow-[0_24px_64px_rgba(8,13,24,0.85)]` — `Landing Page` & `Login and Registration` showcase cards

### B. Controlled Accent Glows
- **Arcane Violet (`#8B7CFF`) Glows:**
  - `shadow-[0_0_14px_rgba(139,124,255,0.35)]` (`17` uses) — Brand logo container
  - `shadow-[0_0_16px_rgba(139,124,255,0.2)]` (`15` uses) — Active left-sidebar navigation item
  - `shadow-[0_0_20px_rgba(139,124,255,0.3)]` / `0.28` / `0.35` / `0.4` — Primary buttons & active RPG choice buttons
  - `shadow-[0_0_24px_rgba(139,124,255,0.45)]` — Selected Kingdom floating card
  - `shadow-[0_0_32px_rgba(139,124,255,0.6)]` / `shadow-[0_0_60px_rgba(139,124,255,0.35)]` — Featured portal/emblem highlights
  - `shadow-[0_0_14px_rgba(139,124,255,0.9)]` — World map pin indicator
- **Cyber Cyan (`#36D6C5`) Glows:**
  - `shadow-[0_0_8px_rgba(54,214,197,0.8)]` / `0.7` — Notification `badge-dot`
  - `shadow-[0_0_12px_rgba(54,214,197,0.9)]` — Active node marker
  - `shadow-[0_0_14px_rgba(54,214,197,0.3)]` — Pixel robot companion avatar border
  - `shadow-[0_0_20px_rgba(54,214,197,0.45)]` / `0.5` / `shadow-[0_0_24px_rgba(54,214,197,0.25)]` — AI Companion highlights
- **XP Gold (`#FFC857`) Glows:**
  - `shadow-[0_0_12px_rgba(255,200,87,0.9)]` — Cleared checkpoint / trophy marker
  - `shadow-[0_0_24px_rgba(255,200,87,0.18)]` — Reward celebration panel (`Mission Complete`)

---

## 5. Motion & Animation System

All `23` screens embed `../../pragya-animations.css` alongside Tailwind transition tokens:

### Transition Tokens (`tailwind.config.js`)
| Token | Duration | Timing Function | Usage |
|---|---|---|---|
| `state-change` | `120ms` | `ease-out` | Hover/focus border & surface transitions |
| `surface-enter` | `240ms` | `cubic-bezier(0.2, 0, 0, 1)` | Panel & modal entrances |
| `surface-exit` | `160ms` | `cubic-bezier(0.3, 0, 1, 1)` | Dismissals & overlays |
| `hud-reward` | `320ms` | `cubic-bezier(0.16, 1, 0.3, 1)` | XP/coin reward feedback |

### Keyframe Animations (`pragya-animations.css`)
- `.pragya-float` (`pragyaFloat`, `3.6s ease-in-out infinite`, `-7px` Y float) — AI robot companion & floating cards
- `.pragya-character-idle` (`pragyaCharacterIdle`, `2.8s ease-in-out infinite`, `-3px` Y + `scale(1.015)`) — Pixel-art adventurer & Rusty idle breathing
- `.pragya-portal-spin` (`pragyaPortalSpin`, `22s linear infinite`, `0deg -> 360deg`) — Decorative portal rings
- `.pragya-pulse-glow` (`pragyaPulseGlow`, `3.2s ease-in-out infinite`, `opacity 0.75->1`, `scale 1->1.04`) — Glowing portal & milestone beacons
- `.pragya-particle` (`pragyaParticleDrift`, `4.4s ease-in-out infinite`, `-10px` Y, `+4px` X) — Ambient floating world particles
- `.pragya-card-hover` (`180ms`, `-2px` Y lift on hover)
- `@media (prefers-reduced-motion: reduce)` disables keyframe animations and hover Y translations.

---

## 6. Layouts & Responsive Behavior

### Page Architecture Archetypes
1. **Marketing Entry (`Landing Page`, `1440×1123`):** Sticky marketing header (`PRAGYA AI`, anchors `#kingdoms`, `#companion`, `#progression`, `Sign In`, `Enter World`), asymmetric 12-column hero (`lg:grid-cols-12`, text `lg:col-span-6` + 3D world card `lg:col-span-6`), 3-column feature showcase (`md:grid-cols-3`), footer.
2. **Split Auth Portal (`Login and Registration`, `1440×1024`):** Two-column split (`lg:grid-cols-12`: 7-column left 3D universe hero + 5-column right glass auth card with `Sign In` / `Create Account` mode tabs, password toggle, OAuth buttons).
3. **Core Application Shell (`1440×1024`, `15` screens):**
   - **Top HUD Header (`h-20` / `80px`, sticky):** Brand SVG + greeting -> Center Level & XP progress (`w-80`, hidden below `lg`) -> Right Coins/Hearts/Streak pills (`hidden sm:flex` / `hidden md:flex`), Notification bell + Profile pill.
   - **Left Sidebar (`w-[228px]` on `lg+`, collapsible to drawer below `lg` per `designMd` / `72px` collapsed spec):** `12` navigation items + bottom `Weekly Challenge` progress card.
   - **Central Workspace:** Varies per view:
     - `Student Dashboard`: `xl:grid-cols-[1fr_304px]` (Central 3D world viewport with 8 kingdom overlay tiles `grid-cols-2 sm:grid-cols-4` + `304px` right contextual panel + compact Bottom Game HUD bar).
     - `Explore Worlds`: World panorama header + filter toolbar + `grid-cols-1 md:grid-cols-2 xl:grid-cols-4` kingdom cards.
     - `Course Details` / `Video Learning` / `AI Companion` / `Study Resources`: Split content + right mentor/context `aside` (`xl:grid-cols-12` with `8/4` or `7/5` column splits).
     - `Course Adventures` (`1280×1587`): Featured Rusty hero (`lg:grid-cols-12` `7/5`) + genre filters + 12 story world grid (`grid-cols-1 md:grid-cols-2 xl:grid-cols-3`).
4. **Immersive Focus Arenas (`Dungeon of Knowledge`, `Course Gameplay`, `Learning Checkpoint`, `Course World Map`, `Mission Complete`):** Full-viewport sidebar-free game layouts (`1440×1024` or `1280×1024`) with slim game HUD headers (Hearts/Battery, Coins, Streak, Timer/Progress) and action footers.

### Observed Tailwind Breakpoints (`35` responsive prefixes across `23` screens)
- `sm` (`640px`): Currency & hearts HUD visibility (`sm:flex`), 4-column kingdom grid (`sm:grid-cols-4`), 2-column sub-grids (`sm:grid-cols-2`), horizontal padding (`sm:px-12`).
- `md` (`768px`): Daily streak pill & profile label visibility (`md:inline`, `md:flex`), 2–4 column card grids (`md:grid-cols-2`, `md:grid-cols-3`, `md:grid-cols-4`).
- `lg` (`1024px`): Persistent left sidebar & center XP bar activation (`lg:flex`), 12-column grids (`lg:grid-cols-12`), desktop display sizing (`lg:text-display-lg`), 4–5 column layouts (`lg:grid-cols-4`, `lg:grid-cols-5`).
- `xl` (`1280px`): Dashboard right panel split (`xl:grid-cols-[1fr_304px]`), welcome back greeting (`xl:flex`), multi-column card/workspace splits (`xl:col-span-8` / `xl:col-span-4`, `xl:grid-cols-4`).

---

## 7. Navigation & Interactive Flows

### Primary Global Shell Navigation (`Top Bar` + `12-Item Left Sidebar`)
- Brand Logo -> `StudentDashboard.html`
- Profile Pill -> `StudentProfile.html`
- Sidebar Items (`12`): `Dashboard` -> `Explore Worlds` -> `My Courses` (`CourseDetails.html` on main shell; `CourseAdventures.html` on story screens) -> `My Progress` -> `Quizzes` -> `Question Bank` -> `Previous Papers` -> `Study Resources` -> `AI Companion` -> `Leaderboard` -> `Help Desk` -> `Settings`.

### End-to-End User Journeys
1. **Onboarding Flow:** `Landing Page` -> `Login and Registration` (`Sign In`/`Create Account` tabs + password visibility toggle + Google/GitHub OAuth + form submit portal warp) -> `Student Dashboard`.
2. **Core Kingdom Learning Flow:** `Student Dashboard` (`Expand Map` -> `Explore Worlds` -> Kingdom card -> `Course Details` -> `Video Learning` -> `AI Companion`).
3. **Practice & Exam Prep Flow:** `Question Bank` -> `Quiz Game` -> `AI Companion` (`Ask Robot for Hint`); `Previous Papers` -> `Quiz Game` / `Study Resources` / `AI Companion`.
4. **Immersive RPG Quiz Flow (`Dungeon of Knowledge`):** Interactive 4-option code puzzle (`A`/`B`/`C`/`D`) + 5-state feedback previewer (`Selected`, `Gate Open`, `Wrong / Hint`, `Boss`, `Victory`) + exit to `Student Dashboard` or hint to `AI Companion`.
5. **Story Adventure Flow (`1280px` Rusty the Lost Robot Track):** `Course Adventures` (interactive genre filter: `All 12 Worlds`, `Puzzle & Logic`, `Simulations`, `Strategy & Defense`) -> `Course Intro` -> `Course Gameplay` (live `if`/`else` logic answer check + hint feedback) <-> `Learning Checkpoint` (interactive companion mood selector + explanation replay) <-> `Course World Map — Junk Planet` -> `Mission Complete — Rewards & Mastery`.
