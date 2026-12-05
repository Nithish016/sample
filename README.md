<<<<<<< HEAD
# PRAGYA AI — Gamified Computer Science Learning Platform

An AI-powered, gamified Computer Science and programming learning platform that pairs a modern dark-mode SaaS dashboard with isometric 3D fantasy learning worlds and interactive RPG quests.

> **Developed by Gubba Nithish**

---

## Overview

**PRAGYA AI** organizes Computer Science coursework into eight themed fantasy kingdoms, combining structured video lessons, coding quizzes, question banks, university previous papers, study resources, a document-grounded AI Mentor companion, and story-driven coding adventures (*Rusty the Lost Robot — Junk Planet 7G*).

The UI, visual tokens, component system, and screen flows are built faithfully from the **PRAGYA AI — Arcane SaaS (`Core Design System`)** Google Stitch specification (`Project ID: 16807689745449912459`), with full design analysis documented in [`stitch-analysis/`](./stitch-analysis/).

---

## Tech Stack

- **Framework:** React 19 + TypeScript (`strict` mode)
- **Build Tool:** Vite 6
- **Styling:** Tailwind CSS 3 (`@tailwindcss/forms`) + custom Arcane SaaS design tokens & keyframe motion system
- **Routing:** React Router DOM v7
- **Icons & Visuals:** Lucide React (`AppIcon` mapping across all 70+ UI/RPG icons) + custom vector brand mark + extracted fantasy/pixel-art assets

---

## Implemented Screens (`23` Views)

### Public & Authentication
- **Landing Page** (`/`) — Asymmetric 12-column hero, 3D world showcase card, and curriculum highlights
- **Login & Registration** (`/login-registration`) — Split portal with Sign In / Create Account mode tabs, password toggle, OAuth links, and animated portal preview

### Core Application Shell (`1440×1024` Layout + Responsive Drawer)
- **Student Dashboard** (`/student-dashboard`) — Sticky HUD header (Level/XP, Coins, Hearts, Streak, Notifications), persistent 12-item sidebar, interactive 8-Kingdom map overlay, contextual right-side Kingdom panel, and bottom Player & AI Companion HUD
- **Explore Worlds** (`/explore-worlds`) — Filterable 8-kingdom archipelago (`All`, `In Progress`, `Available`, `Locked`) with unlock progression rules
- **Course Details** (`/course-details`) — Python Kingdom 4-module syllabus and mentor sidebar
- **Video Learning** (`/video-learning`) — Interactive lesson player, timestamped chapters, and AI timestamp explain shortcut
- **Quiz Game** (`/quiz-game`) — Timed boss quiz with interactive code choices, live answer verification, and AI hint integration
- **Question Bank** (`/question-bank`) — Searchable, category-filtered CS practice problems
- **Previous Papers** (`/previous-papers`) — Past university & GATE exam mock attempts with AI review & notes links
- **Study Resources** (`/study-resources`) — PDFs, slide decks, and cheat sheets with live document preview panel
- **AI Companion** (`/ai-companion`) — Document-grounded mentor chat, quick quiz/insight prompts, feedback ratings, and weak-topic diagnostics
- **My Progress** (`/my-progress`) — XP telemetry KPIs, kingdom mastery bars, and weekly XP activity chart
- **Leaderboard** (`/leaderboard`) — Weekly / Monthly / Friends league podium and rankings table
- **Help Desk** (`/help-desk`) — Searchable guides and interactive support ticket submission
- **Student Profile** (`/student-profile`) — Adventurer stats banner and unlocked achievement badges
- **Settings** (`/settings`) — Account profile editing, Reduced Motion accessibility toggle, streak notifications, and sign out

### Immersive RPG & Story Adventure Views
- **Dungeon of Knowledge — RPG Quiz** (`/dungeon-quiz`) — Full-screen 3D dungeon battle quiz with 5 interactive dungeon states (`Selected`, `Gate Open`, `Wrong / Hint`, `Boss`, `Victory`)
- **Course Adventures — 12 Story Quests** (`/course-adventures`) — Featured Rusty banner + genre-filterable catalog of 12 CS story worlds
- **Course Intro — Rusty the Lost Robot** (`/course-intro`) — 5-chapter Junk Planet progression overview, Python grid mechanic, and unlockable rewards
- **Course Gameplay — Rusty the Lost Robot** (`/course-gameplay`) — Interactive 5×2 Junk Planet hazard grid, `if / else` condition challenge, Inventory, and Quest Journal
- **Learning Checkpoint — Story Dialogue** (`/course-checkpoint`) — Holographic loop concept guide with adaptive AI Companion mood/hint switcher
- **Course World Map — Junk Planet** (`/course-world-map`) — Interactive 5-location Junk Planet chapter map and certificate tracker
- **Mission Complete — Rewards & Mastery** (`/mission-complete`) — Celebration summary with XP/coin rewards and next-chapter unlock

---

## Design System Highlights

| Token Category | Values |
|---|---|
| **Background / Shell** | `#080D18` Midnight Canvas · `#101827` Shell Surface · `#182438` Translucent Glass |
| **Brand & Gamification** | `#8B7CFF` Arcane Violet · `#36D6C5` Cyber Cyan · `#FFC857` XP Gold |
| **Semantic Status** | `#62D69B` Success · `#FF9C59` Warning · `#FF5449` Error |
| **Typography** | `Space Grotesk` (Display/Headings) · `Ubuntu` (Body/UI Labels) · `Space Mono` (Tabular XP/Code) |

---

## Project Structure

```text
├── public/images/           # 10 extracted fantasy & pixel-art assets
├── src/
│   ├── components/          # AppShell, AppIcon, DesignSystemPrimitives
│   ├── context/             # PragyaContext (XP, coins, settings, kingdom state)
│   ├── data/                # Kingdoms, Story Adventures, Leaderboard & Question Bank data
│   ├── pages/               # All 23 screen components
│   ├── App.tsx              # React Router configuration
│   ├── index.css            # Tailwind directives & pragya-animations keyframes
│   └── main.tsx             # Application entry point
├── stitch-analysis/         # Complete Stitch project design & asset documentation
├── tailwind.config.js       # Custom Arcane SaaS tokens
└── vite.config.ts
```

---

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Type-check and build for production
npm run build
```

---

## Author

**Developed by Gubba Nithish**
=======
# sample
>>>>>>> c170fecf1b421d2628ed4b96cf1ebc197d4af04a
