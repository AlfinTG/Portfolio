# Alfin Tom George — Portfolio

Personal site of **Alfin Tom George**, a B.Tech Computer Science and Engineering student at Acropolis Institute of Technology and Research, Indore (2025 – present, Second Year). He writes first and builds after.

Built with Vite, React, TypeScript and Tailwind CSS v4. Motion is CSS plus a little vanilla JavaScript. Lenis adds smooth wheel scrolling on desktop only.

## Run it locally

Requires Node.js 18+.

```bash
npm install
npm run dev       # local dev server (http://localhost:5173)
npm run build     # type check and production bundle
npm run preview   # preview the production build
```

GitHub Pages deploy runs from `.github/workflows/deploy.yml` on pushes to `main`.

## A house of many colours

Every section is its own room with its own colour, so the page shows the range of Alfin's work instead of one repeating template. One type pairing holds it together: **Fraunces** for display, **Source Sans 3** for body, **Caveat** for handwritten notes and dates.

| Room | Background | Text | Accent | Notes |
| --- | --- | --- | --- | --- |
| Hero | Butter cream `#FBF2DD` | Indigo `#1C2A6B` | Rust `#B8421E`, Teal `#0E7C74` | Name, short intro, "at my desk in Indore" note, "right now" card in mustard, totals card in deep teal |
| Ticker | Plum `#3D1F55` | Cream | Mustard | Scrolling strip of real wins |
| 01 Writing & research | Indigo `#1D2A6B` | Cream | Mustard `#F6C453` | Cream paper card for the RAMSITA-2026 paper, two article cards |
| 02 Things I built | Deep teal `#0F3D3B` | Cream | Mustard | Colour cards: rust, indigo, mustard, teal, plum, sky, rose, cream, mint |
| 03 Events & hackathons | Mustard `#F0B93A` | Dark plum `#241436` | Rust | Eight colour ticket cards |
| 04 How it came together | Rust `#8C3A20` | Cream | Peach `#FFD08A` | Plain written chapters, no map; cream record sheet with degree and certificates |
| 05 Client work | Sage `#CFE8DC` | Deep green | Rust, mustard, teal | Browser-style cards for the three live pitch sites |
| 06 Work with me | Lilac `#E3D8F8` | Ink | Mustard, teal, rust, indigo, plum | Five service cards and the tools row |
| 07 Say hi | Navy `#111731` | Cream | Mustard, coral, teal | Contact cards with keyboard shortcuts `E`, `P`, `G`, `L` |

## What is on the site

- **Hero** — "Alfin Tom George." in indigo on butter cream, a teal squiggle, a short intro that puts writing first, three plain facts, a mustard "right now" desk card (HACKxCRAFT Round 2, SIFT and HotelPro are live, pitch sites for Indore) and a teal totals card (9 projects, 8 events, 1 paper, 3 client sites).
- **Ticker** — a plum strip of real wins that scrolls sideways.
- **01 Writing & research (indigo room)** — the first-author RAMSITA-2026 paper with a "Read the paper" link to the Atlantis Press proceedings, the YouThinkistan article, and the Qiskit Fall Fest essay.
- **02 Things I built (teal room)** — 9 colour cards for Hotspot 311, SIFT, HotelPro, NIVARA, CodeSentinel, SignalIQ, DayVoice, SAVRA and Nexus Data AI, with category filters and links to live apps and repos, plus a quieter list for CivicLens, CareerX, ARGUS, Space-War and KIT.
- **03 Events & hackathons (mustard room)** — 8 event cards: SYNAPSE AI, HACKxCRAFT at LNCT Bhopal, REALMS 2.0, ASIA Hackathon, Smart India Hackathon, WhyCode.4u, Build Battle and Qiskit Fall Fest 2026.
- **04 How it came together (rust room)** — five short chapters in plain prose, next to a cream record sheet with the B.Tech degree and five certificates.
- **05 Client work (sage room)** — live pitch sites for Mangosteen Cafe, Eminent Dental Clinic and Rediscover Aesthetics.
- **06 Work with me (lilac room)** — five part-time service cards and the tools list.
- **07 Say hi (navy room)** — email, phone, GitHub and LinkedIn cards, plus keyboard shortcuts: `E`, `P`, `G`, `L`.

## Project structure

```
src/
  data/portfolio.ts            ← all content and links
  hooks/smoothScroll.tsx       ← Lenis smooth scroll (desktop, fine pointer only)
  hooks/useRevealOnScroll.ts   ← IntersectionObserver scroll reveals
  components/Header.tsx        ← butter bar, nav, mobile menu
  components/Hero.tsx          ← intro, "right now" card, totals
  components/Ticker.tsx        ← scrolling plum strip
  components/Writing.tsx       ← paper card and articles
  components/Work.tsx          ← filters and colour project cards
  components/Events.tsx        ← event cards
  components/Journey.tsx       ← chapters and record sheet
  components/Clients.tsx       ← client pitch sites
  components/Services.tsx      ← part-time work and tools
  components/Contact.tsx       ← contact cards, keyboard shortcuts, footer
  styles/                      ← base tokens and one stylesheet per group of rooms
```
