# Implementation Plan — Thirta Web Technology Portfolio

**Student:** T. Thirta Chandra | KLE Technological University (CSE, 3rd Sem, Div F, Roll No. 629)  
**Stack:** React, Vite, TypeScript, React Router (`react-router-dom`), CSS3 (custom design tokens, no generic Bootstrap)

---

## 1. Design System
- **Theme:** Dark charcoal / black surfaces (`#0a0a0c` base, `#111115` elevated cards, `#18181e` interactive surfaces, `#262630` subtle borders).
- **Accents:** Amber / yellow-orange (`#f59e0b` primary, `#fbbf24` highlight, `#d97706` deep) with subtle `box-shadow` glow (`0 0 24px rgba(245, 158, 11, 0.14)`).
- **Typography:** Clean sans-serif (`Inter` / system UI) for prose, monospace (`JetBrains Mono` / `Fira Code`) for code blocks, clear heading hierarchy.
- **Animations:** Restrained CSS transitions (hover lift, border glow, smooth tab/route transitions).
- **Responsiveness:** Mobile-first grid/flex layouts with collapsible mobile navbar, tablet 2-column grids, desktop 3-column grids.

---

## 2. Technical Architecture
- **Original Coursework Preservation:** All files in `Web Technologies Practice Programs-20261224T125147Z-1-001/` remain **completely untouched**.
- **Centralized Data Layer (`src/data/`):**
  - `profile.ts`: Personal/academic info, skills, contact links.
  - `learnings.ts`: 5 Web Tech topics (`html`, `css`, `javascript`, `nodejs`, `react`) with key concepts and mini-examples.
  - `assignments.ts`: Complete catalog of all 75+ coursework items (17 HTML, 20 CSS/Bootstrap, 28 JS, 10 Node/Express, 4 React projects) with metadata, objectives, explanations, and **complete original source code** loaded/imported cleanly.
  - `projects.ts`: Case studies for **PILLPOINT**, **CivicFix** (`https://civicfix-ashy.vercel.app/`), **MLFQ CPU Scheduling Simulator**, and **Hospital Management System** (`dbm-connectivity`).
  - `devops.ts`: Git/GitHub workflow, Vite build & deployment notes.
- **Reusable Components (`src/components/`):**
  - `Navbar.tsx`, `Footer.tsx`, `Layout.tsx`
  - `CodeViewer.tsx` (syntax-highlighted code block with multi-file tabs + one-click Copy button)
  - `LivePreview.tsx` (sandboxed `iframe` `srcDoc` preview for HTML/CSS/JS programs, with fallback setup instructions for Node.js/React/Full-stack)
  - `AssignmentCard.tsx`, `ProjectCard.tsx`, `SectionHeader.tsx`

---

## 3. Implementation Milestones
1. **Milestone 1 — Project Scaffold & Design System (COMPLETED):** Initialize Vite + React + TypeScript + `react-router-dom`, configure `index.css` design tokens, `Layout`, `Navbar`, and `Footer`.
2. **Milestone 2 — Core Pages & Navigation (COMPLETED):** Build `Home`, `About Me`, `DevOps`, `Certificates & Achievements`, and `Contact` pages.
3. **Milestone 3A — Learnings & Assignments Engine (COMPLETED):** Build `CodeViewer`, `LivePreview`, `learnings.ts`, `assignments.ts` with complete original source code via `?raw` glob imports, and wire `/learnings`, `/learnings/:slug`, `/assignments`, and `/assignments/:slug`.
4. **Milestone 4 — Projects Showcase (COMPLETED):** Build `/projects` and `/projects/:slug` with dedicated case studies for **PILLPOINT**, **CivicFix** (including prominent **"Visit CivicFix"** button), **MLFQ CPU Scheduling Simulator**, and **Hospital Management System**.
5. **Milestone 5 — Verification & Build (COMPLETED):** Run `tsc -b && vite build`, verify all routes and coursework coverage, and create `README.md` and `FINAL_AUDIT.md`.
