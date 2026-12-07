# Mahi — Personal Developer Portfolio

Personal portfolio built with Next.js (App Router), TypeScript, Tailwind CSS, and Framer Motion, featuring an editorial dark/light theme (`prefers-color-scheme` + manual toggle), self-hosted `Instrument Serif`, `Plus Jakarta Sans`, and `JetBrains Mono` typography via `next/font/local`, and interactive case-study drawers.

All portfolio copy, projects, skills, and achievements live in `src/data/*.ts`, so content updates require no component edits. Zero environment variables are needed to deploy on Vercel.

---

## Screenshots

### Hero & Persistent HUD (Dark Mode)
![Hero and persistent HUD in dark mode](docs/screenshots/hero-dark.png)

### Selected Work Case Studies
![Selected Work grid](docs/screenshots/selected-work-dark.png)

### Frosted-Glass Case Study Drawer & Mobile View
| Case Study Drawer | Mobile (`360px`) |
|---|---|
| ![Case study drawer](docs/screenshots/case-study-drawer.png) | ![Mobile responsive layout](docs/screenshots/mobile-360.png) |

---

## Tech Stack

- **Framework:** Next.js 16 (App Router), React 19, TypeScript
- **Styling:** Tailwind CSS v4 (PostCSS) with CSS custom properties for dark & light themes
- **Typography:** `Instrument Serif` (display & italic accents), `Plus Jakarta Sans` (UI/body), `JetBrains Mono` (metadata & stack tags) via `next/font/local`
- **Motion & Icons:** Framer Motion (`<MotionConfig reducedMotion="user">`), Lucide React, `next/image`

---

## Getting Started

```bash
# Install dependencies
npm install

# Run local development server
npm run dev

# Build production bundle
npm run build

# Run ESLint
npm run lint
```

Open [http://localhost:3000](http://localhost:3000) in your browser after starting `npm run dev`.

---

## Project Structure & Content Editing

- `src/data/site.ts` — Identity, HUD metadata, contact links (`YOUR_EMAIL`, `YOUR_LINKEDIN`, `/resume.pdf` placeholders marked `TODO`), and navigation
- `src/data/projects.ts` — Selected Work case studies (`Virtual Closet`, `Healthcare Appointment Manager`, `CreditIQ Explainable AI`, `SudokuVerse`, `ZeroTrace`, `Customer Churn & Revenue Forecasting`, `Bond Pricing Engine`)
- `src/data/skills.ts` — Grouped technical capabilities
- `src/data/achievements.ts` — Hackathon placements and certifications timeline
- `public/mahi.jpg` — Hero portrait photo
