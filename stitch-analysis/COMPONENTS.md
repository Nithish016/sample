# PRAGYA AI — Reusable UI Components Inventory

**Source:** `PRAGYA AI - Design System` `manifestJson` (`components/*.html`) and cross-screen DOM audits across all `23` screens in `projects/16807689745449912459`.

---

## 1. Canonical Design System Sticker-Sheet Components (`5` Groups · `21` Variants)

### 1.1 Badge (`components/badge.html`, Category: `Feedback`)
| Component ID | Variant | Core Tailwind Styling | Anatomy & Usage |
|---|---|---|---|
| `badge-numeric` | `numeric` | `min-w-[22px] h-[22px] rounded-full bg-primary px-1.5 font-mono text-mono-sm text-on-primary` | Compact numeric counter pill |
| `badge-status` | `status` | `rounded-full bg-primary-container px-3 py-1 text-on-primary-container` | `bolt` icon + `In Progress` (`label-sm`) |
| `badge-success` | `success` | `rounded-full bg-success-container px-3 py-1 text-on-success-container` | `check_circle` icon + `Completed` |
| `badge-xp` | `warning` | `rounded-full bg-xp-gold-container px-3 py-1 text-on-xp-gold-container` | `stars` icon + `+150 XP` (`font-mono`) |
| `badge-locked` | `warning` | `rounded-full bg-surface-variant border border-outline px-3 py-1 text-text-secondary` | `lock` icon + explicit requirement (`Level 15 Required`) |
| `badge-dot` | `dot` | `h-2.5 w-2.5 rounded-full bg-secondary shadow-[0_0_8px_rgba(54,214,197,0.7)]` | Live unread notification / new activity beacon |

---

### 1.2 Button (`components/button.html`, Category: `Actions`)
| Component ID | Variant | Core Tailwind Styling | Anatomy & Usage |
|---|---|---|---|
| `button-primary` | `primary` | `rounded bg-primary px-5 py-2.5 text-on-primary shadow-[0_0_20px_rgba(139,124,255,0.28)] hover:brightness-110 active:scale-[0.98] focus-visible:ring-2 focus-visible:ring-secondary` | Main call-to-action (`Continue Learning`, `Enter World`) |
| `button-primary-disabled` | `primary` *(disabled)* | `rounded bg-surface-variant px-5 py-2.5 text-text-secondary opacity-50 cursor-not-allowed border border-outline-variant` | Locked action state |
| `button-secondary` | `secondary` | `rounded bg-glass/80 backdrop-blur-md border border-outline px-5 py-2.5 text-text-primary hover:border-primary hover:bg-primary-container/40` | Secondary outline CTA (`View Missions`, `Preview 3D World`) |
| `button-tertiary` | `tertiary` | `rounded px-4 py-2.5 text-secondary hover:bg-secondary-container/40` | Low-emphasis ghost action (`Skip Tutorial`) |
| `button-icon` | `icon` | `h-10 w-10 rounded bg-glass/80 border border-outline-variant text-text-primary hover:border-primary hover:text-primary` | Top HUD `notifications` square button |
| `button-icon-close` | `icon` | `h-10 w-10 rounded-full bg-surface-variant text-text-secondary hover:bg-primary-container hover:text-on-primary-container` | Circular `close` modal button |
| `button-with-icon` | `with-icon` | `button-primary` + leading `material-symbols-outlined text-[18px]` | Icon CTA (`play_arrow Continue Learning`) |
| `button-with-icon-ai` | `with-icon` | `rounded bg-secondary-container border border-secondary/40 px-4 py-2.5 text-on-secondary-container hover:bg-secondary hover:text-on-secondary` | Cyber-cyan AI mentor CTA (`smart_toy Ask AI Companion`) |

---

### 1.3 Card (`components/card.html`, Category: `Containment`)
| Component ID | Variant | Core Tailwind Styling | Anatomy & Usage |
|---|---|---|---|
| `card-elevated` | `elevated` | `rounded-md bg-glass/85 backdrop-blur-md border border-outline-variant p-6 shadow-[0_12px_32px_rgba(8,13,24,0.65)]` | Quest/summary cards with header, XP badge, progress bar |
| `card-action` | `action` | `rounded-lg bg-glass/90 backdrop-blur-md border border-primary/40 p-6 shadow-[0_16px_40px_rgba(8,13,24,0.75)]` | Right contextual kingdom panel with status, `%`, gradient progress bar & dual CTAs |
| `card-interactive` | `interactive` (`<a>`) | `rounded-md bg-surface border border-outline-variant p-5 hover:border-primary hover:bg-surface-variant focus-visible:ring-2 focus-visible:ring-secondary` | Anchor card with `40×40` tinted icon badge (`Study Resources`) |
| `card-interactive-2` | `interactive` (`div[role="button"]`) | `cursor-pointer rounded-md bg-surface border border-outline-variant p-5 hover:border-secondary hover:bg-surface-variant` | Clickable quiz/adventure card (`Quick Quiz`) |

---

### 1.4 Input Field (`components/input-field.html`, Category: `Forms`)
| Component ID | Variant | Core Tailwind Styling | Anatomy & Usage |
|---|---|---|---|
| `input-field-text` | `text` | `w-full rounded bg-background border border-outline px-3.5 py-2.5 text-body-md text-text-primary focus:border-secondary focus:ring-1 focus:ring-secondary` | Standard labeled input + helper hint text |
| `input-field-error` | `text` *(invalid)* | `border-error focus:border-error focus:ring-error` + `aria-invalid="true"` | Error state input + `role="alert"` message |
| `input-field-icon` | `with-icon` | Relative container with leading `absolute left-3 text-[18px] text-text-secondary` icon (`search`) + `pl-10` input | Search fields (`Question Bank`, `Help Desk`) |

---

### 1.5 Typography Markers (`components/typography.html`, Category: `Components`)
Canonical marker wrappers (`typography-display`, `typography-headline`, `typography-title`, `typography-body-lg`, `typography-body`, `typography-label-lg`, `typography-label`, `typography-mono`) binding `data-design-text-token` attributes across UI copy.

---

## 2. Composite Structural Components Observed Across Screens

| Composite Module | Reused Across | Anatomy & Interactive Elements |
|---|---|---|
| **Top HUD Navigation Bar** | `16` app shell screens | `h-20 bg-surface/95 backdrop-blur-md border-b border-outline-variant`; Hexagon SVG logo + `PRAGYA AI`, greeting (`Welcome back, Nithish!`), Level & XP progress bar (`82%`), Coins (`1,250`), Hearts (`3/5`), Streak (`12d`), `button-icon` (`notifications`) + `badge-dot`, Profile pill (`avatar_student_pixel.jpg`) |
| **Left Navigation Sidebar** | `16` app shell screens | `w-[228px]` persistent aside on `lg+`; `12` vertical nav links (active link styled with `bg-primary-container/60 border-primary/40 shadow-[0_0_16px_rgba(139,124,255,0.2)]`) + bottom `Weekly Challenge` mini progress card (`11 / 15 completed`) |
| **8 Kingdom Floating Tiles** | `Student Dashboard`, `Explore Worlds` | Interactive cards displaying kingdom icon (`bolt`, `park`, `dns`, `castle`, `waves`, `lock`), status chip, `%` progress bar (`Python` 75%, `Data Structures` 60%, `DBMS` 45%, `Java` 35%, `Networks` 20%) or explicit unlock level (`Lv 14`, `Lv 15`, `Lv 18`) |
| **Player & Companion Bottom HUD** | `Student Dashboard`, `Dungeon of Knowledge`, `Course Gameplay` | Floating glass bar containing `pragya-character-idle` pixel student sprite + `pragya-float` PRAGYA AI robot companion speech bubble + active quest XP indicator + quick action CTAs (`Achievements`, `AI Companion`, `Inventory`, `Quest Journal`) |
| **Filter Pill Bar** | `Explore Worlds`, `Question Bank`, `Leaderboard`, `Course Adventures` | Horizontal row of rounded-full toggle buttons highlighting the active filter with `bg-primary-container border-primary/50` |
| **RPG Multiple-Choice Matrix** | `Quiz Game`, `Dungeon of Knowledge`, `Course Gameplay` | Selectable option buttons (`A`/`B`/`C`/`D`) with monospace letter tiles (`w-8 h-8`), selected violet ring/glow, instant verification feedback banner, and AI Companion hint trigger |
| **Split AI Mentor & Grounded Context** | `AI Companion`, `Video Learning`, `Course Details`, `Study Resources` | Chat transcript stream with pixel robot avatar + grounded PDF/slide source cards + weak-topic diagnostics + text prompt bar with `attach_file` and `Send` |
| **Adventure Chapter Stepper & Map** | `Course Intro`, `Course World Map`, `Course Gameplay`, `Learning Checkpoint`, `Mission Complete` | 5-chapter Rusty progress sequence (`01 Cleared ★★★` -> `02 Active` -> `03 Preview` -> `04/05 Locked`) with interactive dialogue mood switches and reward summary cards |
