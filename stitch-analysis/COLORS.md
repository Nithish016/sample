# PRAGYA AI — Color Palette & Gradient Tokens

**Source:** `PRAGYA AI - Design System` (`assets/canvas_node_node_11888937227375579058`) & all `23` screens in `projects/16807689745449912459`.

---

## 1. Core Surface, Background & Outline Colors

| Token | Hex | Foreground (`on-*`) | Role & Usage |
|---|---|---|---|
| `background` | `#080D18` | `#F4F6FF` (`on-background`) | Deepest midnight canvas behind 3D world & app shell |
| `surface` | `#101827` | `#F4F6FF` (`on-surface`) | Persistent navigation shell (top header, left sidebar, non-glass cards) |
| `surface-variant` | `#182438` | `#A6B1C5` (`on-surface-variant`) | Elevated card hover states, locked chip backgrounds, icon wells |
| `glass` | `#182438` | `#F4F6FF` (`on-glass`) | Floating overlays (`bg-glass/80` to `bg-glass/95`) paired with `backdrop-blur-md` |
| `text-primary` | `#F4F6FF` | — | High-contrast primary headings, labels, and active copy |
| `text-secondary` | `#A6B1C5` | — | Supporting metadata, descriptions, inactive sidebar labels |
| `outline` | `#5E6473` | — | Input borders, secondary button borders, locked status borders |
| `outline-variant` | `#293041` | — | Subtle `1px` dividers across header, sidebar, cards, and progress wells |

> **Surface Mode Mapping (`designSystem.theme.tokens.surface`):** Both `dark` and `light` theme entries resolve identically to the dark-first slate specification (`background: #101827`, `surface: #182438`, `outline: #293041`, `foreground: #F4F6FF`, `onSurface: #A6B1C5`).

---

## 2. Primary, Secondary & Gamification Accent Colors

| Token | Hex | On-Color (`on-*`) | Hex (On) | Container Token | Container Hex | On-Container Hex | Usage |
|---|---|---|---|---|---|---|---|
| `primary` *(Arcane Violet)* | `#8B7CFF` | `on-primary` | `#170065` | `primary-container` | `#422DB2` | `#E4DFFF` | Primary CTAs, selected kingdom, active nav highlights |
| `secondary` *(Cyber Cyan)* | `#36D6C5` | `on-secondary` | `#00201C` | `secondary-container` | `#005049` | `#65F9E7` | AI Companion UI, focus rings, active beacon dots, tech tags |
| `xp-gold` *(XP Gold)* | `#FFC857` | `on-xp-gold` | `#261900` | `xp-gold-container` | `#5D4200` | `#FFDEA4` | XP rewards (`+150 XP`), Gold Coins (`1,250`), trophies & stars |

---

## 3. Semantic Status Colors

| Token | Hex | On-Color (`on-*`) | Hex (On) | Container Token | Container Hex | On-Container Hex | Usage |
|---|---|---|---|---|---|---|---|
| `success` | `#62D69B` | `on-success` | `#002112` | `success-container` | `#005233` | `#85F9BB` | Completed quests, active Data Structures badge, passing answers |
| `warning` | `#FF9C59` | `on-warning` | `#311300` | `warning-container` | `#733500` | `#FFDBC8` | Daily Streak flame, Java Kingdom badge, Gate Shield hints |
| `error` | `#FF5449` | `on-error` | `#410002` | `error-container` | `#93000A` | `#FFDAD6` | Remaining Hearts (`3/5`), validation errors, wrong answer feedback |

---

## 4. Gradient Tokens Observed Across Screens

### A. Brand & Progression Linear Gradients
| Utility Classes | Usage |
|---|---|
| `bg-gradient-to-r from-primary via-secondary to-xp-gold` | Top HUD Bar Level XP progress bar fill (`Student Dashboard`, shell) |
| `bg-gradient-to-r from-primary to-secondary` | Right-panel Kingdom Mastery progress fill (`card-action`) & progress meters |

### B. 3D World Scrim & Atmospheric Vignette Gradients
| Utility Classes | Usage |
|---|---|
| `bg-gradient-to-t from-background/85 via-background/15 to-background/40` | Central 3D world map readability scrim (`Student Dashboard`) |
| `bg-gradient-to-t from-background via-background/90 to-transparent` | Bottom edge fade over 3D artwork cards |
| `bg-gradient-to-t from-background/95 to-transparent` | Compact card bottom caption gradient |
| `bg-gradient-to-t from-background/90 via-transparent to-background/30` | World map / dungeon arena vertical framing scrim |
| `bg-gradient-to-t from-background/95 via-background/25 to-background/40` | Deep lower-third text contrast scrim over 3D imagery |
| `bg-gradient-to-b from-background/90 to-transparent` | Top header scrim over full-bleed imagery |
| `bg-gradient-to-b from-background/85 via-background/25 to-background/95` | Full-viewport hero / arena background scrim |
| `bg-gradient-to-r from-background/95 via-background/85 to-background/45` | Left-to-right text-over-hero readability fade |

---

## 5. Alpha & Border Opacity Conventions
- **Persistent Shell Header:** `bg-surface/95 backdrop-blur-md border-b border-outline-variant`
- **HUD Pills & Icon Buttons:** `bg-glass/80 border border-outline-variant`
- **Weekly Challenge / Subtle Glass Panels:** `bg-glass/70 border border-outline-variant`
- **3D Overlay Cards & Bottom HUD:** `bg-glass/90` to `bg-glass/95` with `backdrop-blur-md`
- **Selected Kingdom Emphasis:** `border-2 border-primary` + violet ambient glow (`rgba(139,124,255,0.45)`)
- **Primary Text Selection:** `selection:bg-primary selection:text-on-primary`
