# Site Structure & Routing — Thirta Web Technology Portfolio

## 1. Routes
| Route | Page Component | Purpose |
| :--- | :--- | :--- |
| `/` | `HomePage` | Hero intro, academic identity, quick nav, featured assignments & projects, quick contact |
| `/about` | `AboutPage` | Personal intro, KLE Tech details, technical interests, learning journey, profile placeholder |
| `/learnings` | `LearningsPage` | Overview of 5 Web Technology topics (HTML, CSS, JS, Node.js, React) |
| `/learnings/:slug` | `LearningDetailPage` | Topic concepts, complete programs, live previews, prev/next topic navigation |
| `/assignments` | `AssignmentsPage` | Filterable catalog of all 75+ HTML, CSS/Bootstrap, JS, Node/Express, and React items |
| `/assignments/:slug` | `AssignmentDetailPage` | Title, number, objective, explanation, complete source code (copyable), live preview / setup |
| `/projects` | `ProjectsPage` | Showcase of PILLPOINT, CivicFix, MLFQ Simulator, and Hospital Management System |
| `/projects/:slug` | `ProjectDetailPage` | Problem statement, objectives, features, tech stack, architecture, setup/live link |
| `/devops` | `DevOpsPage` | Git/GitHub workflow, Vite build & deployment pipeline, project config evidence |
| `/certificates` | `CertificatesPage` | Verified certificates & achievements (with honest empty-state notice until files are added) |
| `/contact` | `ContactPage` | Email (`teluguthirta@gmail.com`), GitHub (`Chandu337coder`), accessible contact form |

## 2. Folder Structure
```text
src/
├── components/
│   ├── AssignmentCard.tsx
│   ├── CodeViewer.tsx
│   ├── Footer.tsx
│   ├── Layout.tsx
│   ├── LivePreview.tsx
│   ├── Navbar.tsx
│   ├── ProjectCard.tsx
│   └── SectionHeader.tsx
├── data/
│   ├── assignments.ts
│   ├── devops.ts
│   ├── learnings.ts
│   ├── profile.ts
│   └── projects.ts
├── pages/
│   ├── AboutPage.tsx
│   ├── AssignmentDetailPage.tsx
│   ├── AssignmentsPage.tsx
│   ├── CertificatesPage.tsx
│   ├── ContactPage.tsx
│   ├── DevOpsPage.tsx
│   ├── HomePage.tsx
│   ├── LearningDetailPage.tsx
│   ├── LearningsPage.tsx
│   ├── ProjectDetailPage.tsx
│   └── ProjectsPage.tsx
├── App.tsx
├── index.css
└── main.tsx
```
