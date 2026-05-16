# Stitch Prompt — Personal Portfolio Prototype (Zhu Keqing)

Use the following prompt in Stitch to generate a **high-fidelity wireframe / UI prototype** for a personal portfolio website. **Do not use any photos, avatars, profile images, or image placeholders** — use typography, color blocks, icons (optional), and layout only.

---

## Prompt (copy from here)

Design a single-page personal portfolio website prototype for **Zhu Keqing (祝可晴)** — an **AIPM** (AI Product Manager). The site showcases professional work and personal brand. Language: **English UI labels** are fine; the hero may include the bilingual line “Hi, I am Zhu Keqing” / “Hi 我是祝可晴”.

### Constraints
- **No images**: no headshots, avatars, stock photos, or image frames. No “upload photo” placeholders.
- **Prototype only**: focus on layout, hierarchy, spacing, and visual style — not final copywriting.
- **Desktop-first** (1440px width); show one scrollable page with anchor sections.

---

### Site goal
Personal homepage to present portfolio, experience, skills, and learning interests in a cohesive, editorial brand experience.

---

### Page structure (4 sections, vertical scroll)

1. **About Me (关于我)** — *anchor: `#about`*
   - Full-viewport hero with **large typographic impact** (headline-scale type, not images).
   - Primary headline: **“Hi, I am Zhu Keqing”** (optional secondary: “Hi 我是祝可晴”).
   - Subtitle / role badge: **AIPM**.
   - Background: main brand color with subtle **rose-particle** or soft decorative motif (abstract shapes or dots only — **not** a person or photo).
   - Optional short bio paragraph area (2–3 lines placeholder).
   - One primary CTA button (e.g. “View my work” or “Contact”) — rose-red style.

2. **Work Experience (工作经历)** — *anchor: `#experience`*
   - Section title: **Work Experience**.
   - Display as a **vertical timeline**: left or center line with nodes; each node has role title, company, date range, and 2–3 bullet placeholders.
   - Show 3–4 timeline items as sample structure.

3. **Skills & Strengths (技能特长)** — *anchor: `#skills`*
   - Section title: **Skills & Strengths**.
   - Grid or card layout (e.g. 2×3 or 3×2): category labels + short skill tags (placeholder chips).
   - Examples of categories: Product, AI/ML, Research, Tools, Communication — use generic labels only.

4. **Learning & Exploration (学习与探索)** — *anchor: `#learning`*
   - Section title: **Learning & Exploration**.
   - List or card row for topics, courses, side projects, or reading — title + one-line description placeholders.
   - Show 3–4 items.

---

### Navigation
- **Fixed top-right** navigation bar (stays visible on scroll).
- Nav background: dark shade **`#381015`**.
- Logo / site mark (text only, e.g. “ZK” or “Zhu Keqing”) in **rose-red accent**.
- Menu items (anchor links): **About** · **Experience** · **Skills** · **Learning**.
- Hover state: accent **`#F99AAC`** on nav links.
- No hamburger required for desktop prototype; optional minimal mobile note is OK.

---

### Color system

| Role | Hex | Usage |
|------|-----|--------|
| Main background | `#B73E54` | Page / hero base |
| Dark secondary | `#381015` | Nav bar, deep panels, timeline accents |
| Large headline text | `#F9EDC1` | Hero and major headings |
| Body text | `#FFFFFF` | Paragraphs, labels |
| Soft border | `#E88E8C` | Cards, dividers, timeline strokes |
| Emphasis / hover | `#F99AAC` | Link hover, highlights, active states |
| Primary CTA | Rose red (align with `#B73E54` family) | Buttons, primary actions |

Overall mood: **warm rose / burgundy editorial** — elegant, confident, not corporate-blue.

---

### Typography
- **Headings**: Playfair Display (serif, editorial).
- **Body / UI**: DM Sans (clean sans-serif).
- Clear hierarchy: hero display size → H2 section titles → H3 card titles → body.

---

### Visual style & motion (describe in prototype annotations if needed)
- **About section**: full-screen typographic hero; abstract rose-particle or soft glow decoration (CSS-style, no photos).
- **Scroll**: sections fade in and move up slightly on enter (soft reveal).
- **Borders**: cards and timeline use **`#E88E8C`** borders with **~400ms** fade-in on hover or scroll-into-view.
- **Buttons**: filled rose-red primary; hover shifts toward **`#F99AAC`** or slightly lighter rose.
- **Spacing**: generous whitespace; max content width ~1100–1200px centered.
- **Corners**: subtle rounded corners on cards and buttons (8–12px).

---

### Components to include
- Fixed top-right nav
- Full-viewport About hero (text-only)
- Timeline (Work Experience)
- Skill cards / tag chips
- Learning list or cards
- Footer strip optional: minimal text line + placeholder social icon shapes (no brand logos required)

---

### Deliverable expectation
One cohesive **single-page** prototype with all four sections visible in the scroll flow, consistent color and type system, and **zero photographic or avatar content**.

---

## End of prompt
