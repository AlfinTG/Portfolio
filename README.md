# Alfin Tom George — Portfolio

Personal site of **Alfin Tom George**, a B.Tech Computer Science and Engineering student at Acropolis Institute of Technology and Research, Indore (2025 – present, Second Year).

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

## A mixed scrapbook theme

Each section has its own room instead of one repeated look. Warm paper, ink type, one orange accent, and a handful of flat colour cards with hard black borders and offset shadows. Handwritten notes in Caveat sit beside a big Fraunces serif and Source Sans 3 body text.

| Swatch | Name | Hex | Where it shows |
| --- | --- | --- | --- |
| ![#F4EFE4](https://img.shields.io/badge/-F4EFE4-F4EFE4?style=flat-square) | Paper | `#F4EFE4` | Hero, page base, timeline cards |
| ![#17181C](https://img.shields.io/badge/-17181C-17181C?style=flat-square) | Ink | `#17181C` | Text, borders, ticker, contact room |
| ![#E4572E](https://img.shields.io/badge/-E4572E-E4572E?style=flat-square) | Vermilion | `#E4572E` | Kickers, handwritten labels, accents |
| ![#F2C14E](https://img.shields.io/badge/-F2C14E-F2C14E?style=flat-square) | Mustard | `#F2C14E` | Hero "right now" card, Events room |
| ![#15181D](https://img.shields.io/badge/-15181D-15181D?style=flat-square) | Night | `#15181D` | Selected work room |
| ![#2757E6](https://img.shields.io/badge/-2757E6-2757E6?style=flat-square) | Cobalt | `#2757E6` | Stats card, SIFT card |
| ![#26493F](https://img.shields.io/badge/-26493F-26493F?style=flat-square) | Forest | `#26493F` | Writing & research room |
| ![#CFE4D0](https://img.shields.io/badge/-CFE4D0-CFE4D0?style=flat-square) | Sage | `#CFE4D0` | Client work room |
| ![#E6DCF5](https://img.shields.io/badge/-E6DCF5-E6DCF5?style=flat-square) | Lilac | `#E6DCF5` | Services room |
| ![#BFDCB9](https://img.shields.io/badge/-BFDCB9-BFDCB9?style=flat-square) | Mint | `#BFDCB9` | NIVARA card, stickers |
| ![#BFD9F2](https://img.shields.io/badge/-BFD9F2-BFD9F2?style=flat-square) | Sky | `#BFD9F2` | SignalIQ card, client cards |
| ![#F4C6CF](https://img.shields.io/badge/-F4C6CF-F4C6CF?style=flat-square) | Rose | `#F4C6CF` | DayVoice card, client cards |
| ![#F28D6B](https://img.shields.io/badge/-F28D6B-F28D6B?style=flat-square) | Coral | `#F28D6B` | HotelPro card, REALMS 2.0 card |

Typography: **Fraunces** for display headings and project names, **Source Sans 3** for body text and labels, **Caveat** for handwritten notes and stickers.

## What is on the site

- **Hero** — "hey, I'm Alfin Tom George." on paper, four real sticker wins, and a tilted "right now" card (HACKxCRAFT Round 2, SIFT & HotelPro live, pitch sites for Indore) with a stats card (9 projects, 8 events, 1 paper, 3 client sites).
- **Ticker** — one scrolling ink strip of real wins.
- **01 Selected work (dark room)** — numbered colour cards for Hotspot 311 (5th at SYNAPSE AI), SIFT (104 tests, 99.28% accuracy, live), HotelPro (MERN, 89 tests, live), NIVARA, CodeSentinel, SignalIQ, DayVoice, SAVRA and Nexus Data AI, plus a quieter GitHub list for CivicLens, CareerX, ARGUS, Space-War and KIT. Category filters included.
- **02 Events & hackathons (mustard room)** — SYNAPSE AI, HACKxCRAFT at LNCT Bhopal, REALMS 2.0, ASIA Hackathon (DevHarbour), Smart India Hackathon, WhyCode.4u, Build Battle and Qiskit Fall Fest 2026.
- **03 The journey (white room)** — a short timeline (2025 to HACKxCRAFT Round 2 on 20–21 Dec 2026) next to an "On paper" card with the B.Tech degree and five certificates.
- **04 Writing & research (forest room)** — the RAMSITA-2026 paper with a "Read the paper" link to the Atlantis Press proceedings, the YouThinkistan article, and the Qiskit quantum machine learning essay.
- **05 Client work (sage room)** — live pitch sites for Mangosteen Cafe, Eminent Dental Clinic and Rediscover Aesthetics.
- **06 Work with me (lilac room)** — five service cards (writing, documentation, teaching support, research help, entry-level tech support) and the tools list.
- **07 Say hi (ink room)** — email, phone, GitHub and LinkedIn cards, plus keyboard shortcuts: `E`, `P`, `G`, `L`.

## Project structure

```
src/
  data/portfolio.ts            ← all content and links
  hooks/smoothScroll.tsx       ← Lenis smooth scroll (desktop, fine pointer only)
  hooks/useRevealOnScroll.ts   ← IntersectionObserver scroll reveals
  hooks/useMedia.ts            ← media query helpers
  components/Header.tsx        ← paper bar, nav, mobile menu
  components/Hero.tsx          ← intro, stickers, "right now" collage
  components/Ticker.tsx        ← scrolling strip
  components/Work.tsx          ← filters and numbered project cards
  components/Events.tsx        ← event and hackathon cards
  components/Journey.tsx       ← timeline, education, certificates
  components/Writing.tsx       ← research paper and articles
  components/Clients.tsx       ← client pitch sites
  components/Services.tsx      ← part-time work and tools
  components/Contact.tsx       ← contact cards, keyboard shortcuts, footer
  styles/                      ← one stylesheet per room plus shared base
```
