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

## Under the Same Sky — the palette

A night sky that turns into dawn. Deep midnight indigo, warm starlight cream text, one planet-peach accent, and a sunrise horizon where the contact section begins. No neon, no terminal.

| Swatch | Name | Hex | Use |
| --- | --- | --- | --- |
| ![#0C102A](https://img.shields.io/badge/-0C102A-0C102A?style=flat-square) | Deep night | `#0C102A` | Page background, night sky |
| ![#131940](https://img.shields.io/badge/-131940-131940?style=flat-square) | Dusk surface | `#131940` | Cards, panels, inputs |
| ![#2A3163](https://img.shields.io/badge/-2A3163-2A3163?style=flat-square) | Twilight line | `#2A3163` | Borders, dividers |
| ![#F6EEE1](https://img.shields.io/badge/-F6EEE1-F6EEE1?style=flat-square) | Starlight cream | `#F6EEE1` | Headlines and body text |
| ![#B7B3CE](https://img.shields.io/badge/-B7B3CE-B7B3CE?style=flat-square) | Moonlit grey | `#B7B3CE` | Secondary text and metadata |
| ![#F5A86F](https://img.shields.io/badge/-F5A86F-F5A86F?style=flat-square) | Planet peach | `#F5A86F` | Primary accent, buttons, labels, italic highlights |
| ![#E7A0B4](https://img.shields.io/badge/-E7A0B4-E7A0B4?style=flat-square) | Nebula rose | `#E7A0B4` | Research card glow, soft highlights |
| ![#A6ADFF](https://img.shields.io/badge/-A6ADFF-A6ADFF?style=flat-square) | Moonlight | `#A6ADFF` | Orbits and small details |
| ![#F6D78B](https://img.shields.io/badge/-F6D78B-F6D78B?style=flat-square) | Star gold | `#F6D78B` | Stars and constellations |
| ![#FBF3E4](https://img.shields.io/badge/-FBF3E4-FBF3E4?style=flat-square) | Dawn cream | `#FBF3E4` | Sunrise contact section and paper card |
| ![#1B1838](https://img.shields.io/badge/-1B1838-1B1838?style=flat-square) | Ink | `#1B1838` | Text on the dawn side |

Typography: **Fraunces** — a warm editorial serif — for headings, project names, and italic accents. **Source Sans 3** — a humanist sans — for body text and small letterspaced labels. No monospace terminal styling.

## What is on the site

- **Hero** — first-person intro, a star atlas that plots the seven selected projects as a constellation, live Indore clock, current moon phase, a "Lately" slip (GATE 2028 prep · CS50 · building projects), and a slow orbit with a ringed planet behind the chart.
- **Selected work** — seven resume projects (Hotspot 311, NIVARA, CodeSentinel, SignalIQ, DayVoice, SAVRA, Nexus Data AI) with category filters, hand-drawn star-chart covers, and a detail dialog with a plain-word flow, full resume text, tags, and GitHub links. Keyboard: arrow keys browse, Esc closes. A quieter list links to CivicLens, CareerX, ARGUS, SIFT, HotelPro, Space-War and KIT.
- **What I do** — four lanes: Writing & Editing, Documentation, Teaching Support, Project Development.
- **Research & Publication** — first-author paper at RAMSITA-2026, published 28 May 2026, Certificate of Recognition, with a "Read the paper" link to the Atlantis Press proceedings.
- **Education, Certifications, Hackathons & Competitions** — B.Tech only at Acropolis Institute of Technology and Research, Indore (2025 – present, Second Year), NPTEL and C++ training, four competitions.
- **Contact** — the night sky gives way to a sunrise horizon and a warm cream "dawn" side: email, phone, GitHub, LinkedIn, and a postcard-style mailto form with no backend. The footer reads "Written from Indore, under the same sky."

Motion: twinkling stars, a slow orbit, a gentle scroll parallax on the hero layers, soft scroll reveals, hover lifts, and springy buttons. Transform and opacity only. All of it stops under `prefers-reduced-motion`. Touch devices use native scroll; Lenis runs on desktop with a fine pointer only.

## Project structure

```
src/
  data/portfolio.ts            ← all resume content and links
  hooks/smoothScroll.tsx       ← Lenis smooth scroll (desktop, fine pointer only)
  hooks/useRevealOnScroll.ts   ← IntersectionObserver scroll reveals
  hooks/useMedia.ts            ← media query helpers
  components/Header.tsx        ← top bar, nav, mobile menu
  components/Hero.tsx          ← hero, star atlas, orbit, clock, magnetic buttons
  components/Sky.tsx           ← seeded star field, moon glyph and phase
  components/Work.tsx          ← filters, project cards, more-projects list
  components/CoverArt.tsx      ← hand-drawn star-chart covers (no fake screenshots)
  components/ProjectOverlay.tsx ← accessible project dialog
  components/Lanes.tsx         ← "What I do" tabs with crossfade
  components/Research.tsx      ← research and publication block
  components/Credentials.tsx   ← education, certifications, hackathons
  components/Contact.tsx       ← sunrise horizon, contact details, mailto form, footer
  components/Cursor.tsx        ← subtle trailing cursor (desktop only)
  styles/                      ← palette tokens, layout and motion per section
```
