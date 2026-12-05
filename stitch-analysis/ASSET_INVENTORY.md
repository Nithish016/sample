# PRAGYA AI — Images, Icons & Assets Inventory

**Source Project:** `projects/16807689745449912459` (**Core Design System**)  
**Totals Observed Across `23` Screens:** `10` unique raster image sources (`52` embedded base64 JPEG placements) · `19` inline brand SVGs · `72` unique `Material Symbols Outlined` icons · `2` shared frontend config/style snippets · `1` external Google Fonts icon/font bundle.

---

## 1. Raster Artwork Assets (`10` Unique Sources · `data:image/jpeg;base64`)

All raster images are currently inlined as Base64-encoded JPEGs (`C2PA`-signed generative assets) tagged with `data-stitch-original-src` paths pointing to `../../images/*`:

| Original Asset Path | Usage Count | Screens Where Used | Observed `alt` Descriptions | Approx. Base64 Size |
|---|---|---|---|---|
| `../../images/avatar_student_pixel.jpg` | `19` | Login & Registration, Student Dashboard, Explore Worlds, Course Details, Video Learning, Quiz Game, Question Bank, Previous Papers, Study Resources, AI Companion, My Progress, Leaderboard, Help Desk, Student Profile, Settings, Dungeon of Knowledge, Course Adventures, Course Intro, Course World Map | `Nithish avatar`, `Pixel-art student adventurer Nithish`, `Animated pixel-art student adventurer`, `Nithish Pixel Adventurer Avatar`, `Pixel-art student adventurer on dungeon platform`, `Adventurer Cosmetic` | `606,287` chars |
| `../../images/companion_robot_pixel.jpg` | `11` | Landing Page, Login & Registration, Student Dashboard, Course Details, Video Learning, Quiz Game *(empty alt)*, AI Companion *(x2 empty alt + mentor)*, Dungeon of Knowledge, Course Gameplay, Learning Checkpoint, Mission Complete | `PRAGYA AI Robot Companion`, `Floating AI robot companion`, `PRAGYA AI pixel-art robot companion`, `PRAGYA AI Companion`, `PRAGYA AI Robot Mentor`, `Happy PRAGYA AI Companion` | `587,591` chars |
| `../../images/rusty_robot_pixel.jpg` | `5` | Course Adventures, Course Intro, Course Gameplay, Learning Checkpoint, Mission Complete | `Rusty the Lost Robot pixel sprite`, `Rusty Mission Guide`, `Rusty on start tile`, `Rusty the Lost Robot`, `Happy Rusty` | `925,759` chars |
| `../../images/rusty_junk_planet.jpg` | `4` | Course Adventures, Course Intro, Course Gameplay, Learning Checkpoint | `Rusty the Lost Robot Junk Planet 3D adventure`, `Junk Planet 3D Adventure Environment`, `Junk Planet Broken Bridge 3D Environment`, `Junk Planet Crater Field Scene` | `1,246,607` chars |
| `../../images/hero_world_preview.jpg` | `2` | Landing Page, Login & Registration | `PRAGYA AI 3D Fantasy World Preview`, `Floating magical islands and glowing portal in the PRAGYA AI universe` | `1,213,839` chars |
| `../../images/world_fantasy_map.jpg` | `2` | Student Dashboard, Explore Worlds | `Isometric 3D Fantasy Open-World Educational Kingdoms`, `Full 3D Fantasy World Map` | `1,081,475` chars |
| `../../images/kingdom_python_emblem.jpg` | `2` | Student Dashboard, Course Details | `Python Kingdom emblem`, `Python Kingdom Emblem` | `869,731` chars |
| `../../images/video_lesson_thumb.jpg` | `1` | Video Learning | `Python Functions & Closures lesson` | `1,098,363` chars |
| `../../images/dungeon_knowledge_arena.jpg` | `1` | Dungeon of Knowledge — RPG Quiz | `3D Fantasy Dungeon of Knowledge` | `937,459` chars |
| `../../images/course_map_junk_planet.jpg` | `1` | Course World Map — Junk Planet | `Junk Planet 5-Location World Map` | `1,369,667` chars |

> **Engineering Note:** Inlining `52` duplicate base64 strings inflates standalone Stitch HTML exports (`528 KB` to `3.79 MB` per file). When translating to React, extract these `10` distinct images into `public/images/` or bundled static assets to avoid ~50 MB of duplicated payloads. Note also `3` decorative robot thumbnails (`1` in `Quiz Game`, `2` in `AI Companion`) omit descriptive `alt` text (`alt=""`).

---

## 2. Vector Graphics (`19` Inline SVGs)
- **`PRAGYA AI` Brand Mark (`svg`, `viewBox="0 0 24 24"`, `stroke-width="1.8"`):** Appears identically `19` times inside the header logo container (`w-9 h-9 rounded bg-primary-container border border-primary/50`) across the marketing, auth, dungeon, and core shell screens (`4` adventure-only subscreens `#20`–`#23` omit the header brand mark).
- **SVG Canvas/Chart Elements (`canvasCount`):** `0` `<canvas>` elements across all `23` screens (charts/3D views are currently rendered via styled progress bars, DOM grids, and 3D render images).

---

## 3. Iconography (`Material Symbols Outlined` · `72` Unique Glyphs)

Loaded via `Material+Symbols+Outlined:wght,FILL@100..700,0..1` and rendered with `.material-symbols-outlined` (`w: 1em; h: 1em`).

### Categorized Glyph Inventory
- **Core Navigation (`14`):** `dashboard`, `explore`, `school`, `insights`, `quiz`, `library_books`, `description`, `menu_book`, `smart_toy`, `leaderboard`, `help`, `settings`, `arrow_back`, `arrow_forward`
- **Gamification, HUD & Rewards (`11`):** `monetization_on`, `favorite`, `local_fire_department`, `notifications`, `emoji_events`, `military_tech`, `workspace_premium`, `bolt`, `battery_charging_full`, `verified`, `lock`
- **World Landmarks & Quest Genres (`18`):** `public`, `castle`, `park`, `dns`, `waves`, `map`, `attractions`, `skillet`, `hub`, `rocket_launch`, `memory`, `train`, `style`, `neurology`, `shield_lock`, `home_work`, `precision_manufacturing`, `3d_rotation`
- **Media, Learning & Quiz Controls (`17`):** `play_arrow`, `play_circle`, `pause`, `timer`, `schedule`, `open_in_full`, `lightbulb`, `flag`, `warning`, `check_circle`, `radio_button_checked`, `radio_button_unchecked`, `inventory_2`, `backpack`, `picture_as_pdf`, `slideshow`, `sticky_note_2`
- **UI, Auth, Chat & Forms (`12`):** `account_circle`, `code`, `visibility`, `expand_more`, `search`, `auto_awesome`, `autorenew`, `attach_file`, `upload_file`, `thumb_up`, `thumb_down`, `logout`

---

## 4. External Styles, Fonts & Config Assets (`<head>`)
1. **Tailwind CSS CDN:** `https://cdn.tailwindcss.com?plugins=forms,container-queries`
2. **Tailwind Theme Config (`../../tailwind.config.js`):** Embedded inline as `<script id="tailwind-config">` in all `23` screens.
3. **Motion Stylesheet (`../../pragya-animations.css`):** Embedded inline as `<style>` in all `23` screens.
4. **Google Fonts CSS (`2` stylesheets):**
   - `Space Grotesk` (`500;600;700`), `Ubuntu` (`400;500;700`), `Space Mono` (`400;700`)
   - `Material Symbols Outlined` (`wght,FILL@100..700,0..1`)
