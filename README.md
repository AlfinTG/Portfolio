# Alfin Tom George — Portfolio

Personal site of **Alfin Tom George**, a B.Tech Computer Science and Engineering undergraduate at Acropolis Institute of Technology and Research, Indore (2025 – present, Second Year). Content follows the resume dated 18 December 2026.

Built with Vite, React, TypeScript and Tailwind CSS v4. Animations use CSS transitions and small vanilla JavaScript. Lenis adds smooth wheel scrolling on desktop only.

## Run it locally

Requires Node.js 18+.

```bash
npm install
npm run dev       # local dev server (http://localhost:5173)
npm run build     # type check and production bundle
npm run preview   # preview the production build
```

GitHub Pages deploy runs from `.github/workflows/deploy.yml` on pushes to `main`.

## Night Shift — the palette

A night-shift palette for a developer who works late: ink-blue night, cool signal blue, warm ember highlight, and one small code-green for live state.

| Swatch | Name | Hex | Use |
| --- | --- | --- | --- |
| ![#0A0D12](https://img.shields.io/badge/-0A0D12-0A0D12?style=flat-square) | Base / night | `#0A0D12` | Page background, near-black ink blue |
| ![#121822](https://img.shields.io/badge/-121822-121822?style=flat-square) | Raised surface | `#121822` | Cards, panels, inputs |
| ![#1F2937](https://img.shields.io/badge/-1F2937-1F2937?style=flat-square) | Soft line | `#1F2937` | Borders, dividers, blueprint grid |
| ![#E8ECF2](https://img.shields.io/badge/-E8ECF2-E8ECF2?style=flat-square) | Main text | `#E8ECF2` | Headlines and body text |
| ![#8A94A6](https://img.shields.io/badge/-8A94A6-8A94A6?style=flat-square) | Muted text | `#8A94A6` | Secondary text and metadata |
| ![#4D8DFF](https://img.shields.io/badge/-4D8DFF-4D8DFF?style=flat-square) | Signal blue | `#4D8DFF` | Primary accent, labels, buttons, links |
| ![#FF9E4A](https://img.shields.io/badge/-FF9E4A-FF9E4A?style=flat-square) | Warm ember | `#FF9E4A` | Highlight accent, research section, hover chips |
| ![#3DDC97](https://img.shields.io/badge/-3DDC97-3DDC97?style=flat-square) | Code green | `#3DDC97` | Small live dots and status only |

Typography: **Space Grotesk** for headlines and body, **JetBrains Mono** for labels, numbers, tags and terminal touches, **Instrument Serif** italic for one human phrase in the hero and a few section titles.

## What is on the site

- **Hero** — short statement, first-person intro, live Indore clock, a "currently" strip (GATE 2028 prep · CS50 · building projects), and a terminal-style profile window.
- **Selected work** — seven resume projects (Hotspot 311, NIVARA, CodeSentinel, SignalIQ, DayVoice, SAVRA, Nexus Data AI) with category filters, designed geometric covers, and a detail dialog with a terminal-style preview, full resume text, tags, and GitHub links. Keyboard: arrow keys browse, Esc closes. A quieter list links to CivicLens, CareerX, ARGUS, SIFT, HotelPro, Space-War and KIT.
- **What I do** — four lanes: Writing & Editing, Documentation, Teaching Support, Project Development.
- **Research & Publication** — first-author paper at RAMSITA-2026, published 28 May 2026, Certificate of Recognition.
- **Education, Certifications, Hackathons & Competitions** — B.Tech only, NPTEL and C++ training, four competitions.
- **Contact** — email, phone, GitHub, LinkedIn, and a mailto form with no backend.

## Project structure

```
src/
  data/portfolio.ts          ← all resume content and links
  hooks/smoothScroll.tsx     ← Lenis smooth scroll (desktop, fine pointer only)
  hooks/useRevealOnScroll.ts ← IntersectionObserver scroll reveals
  hooks/useMedia.ts          ← media query helpers
  components/Header.tsx      ← top bar, pill nav, mobile menu
  components/Hero.tsx        ← hero statement, clock, terminal window, magnetic buttons
  components/Work.tsx        ← filters, project cards, more-projects list
  components/CoverArt.tsx    ← designed SVG covers (no fake screenshots)
  components/ProjectOverlay.tsx ← accessible project dialog
  components/Lanes.tsx       ← "What I do" tabs with crossfade
  components/Research.tsx    ← research and publication block
  components/Credentials.tsx ← education, certifications, hackathons
  components/Contact.tsx     ← contact details, mailto form, footer
  components/Cursor.tsx      ← subtle trailing cursor (desktop only)
  index.css                  ← Night Shift tokens, layout, motion
```
