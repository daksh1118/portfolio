# DEVSPACE — Daksh Bana Developer Portfolio

An application-style personal engineering workspace built with **React**, **TypeScript**, **Vite**, **Tailwind CSS**, **Framer Motion**, and **Lucide React**. Designed around a persistent collapsible sidebar, bento dashboard, global command palette (`Ctrl+K` / `Cmd+K`), Recruiter Mode, and 10 interactive screens.

## Screens & Interactive Capabilities

1. **Overview Dashboard:** Personalized hero panel, configurable availability status, and a 6-card responsive Bento Grid (Featured Projects, Currently Building, Technical Snapshot, Achievements, Developer Journey, Quick Links).
2. **About Me:** Profile workspace with biography, development philosophy, technical & career interests, and engineering timeline.
3. **Project Library:** Searchable, filterable (by category and technology), and sortable showcase of 6 projects with honest statuses (`Deployed`, `In Progress`, `Planned`).
4. **Project Details Workspace:** Dedicated case study view covering Problem Statement, Proposed Solution, Key Features, Layered Architecture Overview, Development Process, Contribution, Challenges & Solutions, Results, and image lightbox previews.
5. **Tech Stack:** Categorized technology catalog with SVG icons and clickable project associations (zero fabricated percentages or progress bars).
6. **Achievements & Education:** Hackathon awards (`GCEM Hacks 4.0` 1st Place, `AWS Student Builder Group Hackathon` 2nd Place), academic record, milestone timeline, and 4 certifications with credential modals.
7. **Developer Wrapped:** 7-slide keyboard-navigable recap driven by real computed portfolio statistics.
8. **Interactive Terminal:** Simulated portfolio CLI supporting `help`, `about`, `skills`, `projects`, `open <id>`, `achievements`, `education`, `github`, `contact`, `resume`, and `clear`, with command history and Tab autocomplete.
9. **AI Portfolio Assistant:** Conversational UI preview grounded on local portfolio data with suggested prompts and clear mock-mode transparency.
10. **Contact Workspace:** Direct channels, resume download, and validated contact form with error/loading/feedback states.

**Global Controls:** Persistent collapsible sidebar with icon-only tooltips, mobile drawer, `Ctrl+K` / `Cmd+K` Command Palette, Dark/Light theme switcher persisted in `localStorage`, Settings modal, and Recruiter Mode toggle.

## Technology Stack

- **UI & Types:** React 19, TypeScript 5
- **Build Tool:** Vite 6
- **Styling:** Tailwind CSS v4 + CSS custom properties (`#0B0D0C`, `#101411`, `#151A16`, `#1C231D`, `#A3E635`, `#F5F7F4`, `#929B93`, `#29312B`)
- **Typography:** Space Grotesk, Inter, JetBrains Mono
- **Motion & Icons:** Framer Motion (`MotionConfig reducedMotion="user"`), Lucide React

## Project Structure

```text
devspace/
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
├── vercel.json
├── public/
│   ├── favicon.svg
│   └── assets/
│       └── images/
│           ├── profile-placeholder.svg
│           ├── og-preview.svg
│           └── projects/*.svg
└── src/
    ├── index.css
    ├── main.tsx
    ├── App.tsx
    ├── types/portfolio.ts
    ├── data/portfolioData.ts
    ├── components/
    │   ├── layout/ (Sidebar, TopBar, CommandPalette, SettingsModal)
    │   └── ui/ (Primitives, TechIcon, Modal, Toast)
    └── screens/ (All 10 screens)
```

## Local Development

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## Configuration Guide

Update all personal details, links, verified metrics, and assets inside [`src/data/portfolioData.ts`](src/data/portfolioData.ts):

- **Personal & Social Links:** Set `personal.email`, `personal.githubUrl`, `personal.linkedinUrl`.
- **Profile & Resume:** Place your photo at `public/assets/images/profile.jpg` (updating `personal.profileImage`), and place your actual PDF at `public/assets/resume.pdf` with `resume.available = true`.
- **Verification Items:** Confirm `personal.cgpa` (`9.0 / 10`), `education.institution`, certification completion dates/URLs, project `githubUrl` / `liveUrl` links, and enable `PyTorch` (`verified: true`) only if confirmed.

## Deployment (Vercel / GitHub Pages)

- **Vercel:** Connect the GitHub repository; `vercel.json` is preconfigured with `npm run build` and `dist` output + SPA rewrites.
- **GitHub Pages:** Run `npm run build` and publish the `dist/` directory (setting `base` in `vite.config.ts` if deploying under `/<repo-name>/`).
