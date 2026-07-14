# Santhosh B — Portfolio

A production-grade personal portfolio built with React (Vite), Tailwind CSS v4,
Framer Motion, Typed.js, react-scroll, and the GitHub REST API.

## Getting started

```bash
npm install
npm run dev       # local dev server
npm run build     # production build -> dist/
npm run preview   # preview the production build
```

## Before you deploy — fill these in

Open `src/utils/siteConfig.js` and set:

- `github.username` / `github.url` — your real GitHub profile. The GitHub
  section uses this to fetch live repo stats; until it's set, it shows a
  friendly placeholder instead of fake data.
- `linkedin` — your LinkedIn URL.
- `emailjs.serviceId` / `templateId` / `publicKey` — from a free
  [EmailJS](https://www.emailjs.com/) account. Until configured, the
  contact form falls back to opening the visitor's email client via
  `mailto:` instead of sending in-page — it still works, just less slick.

The resume PDF you uploaded is already wired up at `/Santhosh_B_Resume.pdf`
and the navbar/hero "Resume" buttons download it directly. Replace
`public/Santhosh_B_Resume.pdf` any time you update your resume — no code
changes needed.

Project GitHub repo / live demo links are intentionally left blank in
`src/utils/data.js` (`github: ""`, `demo: ""`) since they weren't in the
resume — add them once those projects are public.

## Structure

```
src/
  components/   shared UI: Navbar, SideTrace, Footer, Reveal, etc.
  sections/     one file per page section (Hero, About, Skills, ...)
  hooks/        useActiveSection, useScrolled, useGithubStats
  utils/        data.js (resume content), siteConfig.js (your settings)
```

## Design notes

The visual system ("Signal Trace") borrows from PCB circuitry and terminal
aesthetics — a nod to Santhosh's electronics background carried into a
software-engineer presentation. The signature element is the left-edge
circuit trace navigation (`SideTrace.jsx`) that lights up as you scroll.
