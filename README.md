# Qalam — Landing Page

> **Qalam** *(قلم — "the pen")* is the brand name for the school operating system: website + CRM + hosting, in one package, for small private schools in Morocco.

This repo is the **trilingual landing page** (French · Arabic · English) — built with Vite, React 18, TypeScript and Tailwind CSS. Mobile-first, RTL-aware, conversion-optimised.

---

## 🚀 Quick start

```bash
# 1 · install
npm install

# 2 · dev server (http://localhost:5173)
npm run dev

# 3 · production build
npm run build

# 4 · preview the build locally
npm run preview
```

> Tested with Node ≥ 18.

---

## 🧱 Stack

- **Vite 5** — fast dev + production builds
- **React 18 + TypeScript 5** — strict typing
- **Tailwind CSS 3.4** — utility-first, mobile-first, RTL-aware via `dir="rtl"`
- **Google Fonts** — Instrument Serif (display), Inter (body), Tajawal (Arabic), JetBrains Mono

No backend, no auth, no DB — this is a pure marketing front-end. The demo form is the single conversion endpoint and currently logs to the console; wire it up before launch (see below).

---

## 🌍 Trilingual (FR · AR · EN)

The language switcher lives in the top nav (and in the mobile drawer). Language preference is persisted to `localStorage`, auto-detected from `navigator.language` on first visit, with **French as the default fallback** (Moroccan school market).

When the user selects Arabic:
- The whole document switches to `dir="rtl"`
- Tajawal becomes the default font
- Tailwind's logical utilities (`start`/`end`, `me`/`ms`, `ps`/`pe`) handle the layout automatically
- Pricing numerals remain LTR for clarity (`.ltr-nums` utility)

All copy lives in **`src/i18n.tsx`** — one file, three dictionaries, identical key shape. To change wording or add Spanish later, edit that file only.

---

## 🎨 Brand & design system

- **Primary accent**: `#C84323` (terracotta — terra in Tailwind)
- **Gold highlight**: `#D89A2A`
- **Deep ink**: `#0B0B09`
- **Warm canvas**: `#FAF8F4`
- **Display font**: Instrument Serif (with italic for emphasis)
- **Logo**: see `src/components/Logo.tsx` — a slanted pen stroke + terracotta ink dot. Edit the SVG path there to refine.

Customise the entire palette and typography from one place: **`tailwind.config.js`**.

---

## 📁 Project structure

```
qalam-landing/
├── index.html                # entry HTML, Google Fonts, meta tags
├── package.json
├── vite.config.ts
├── tailwind.config.js        # design tokens live here
├── postcss.config.js
├── tsconfig.json
├── public/
│   └── favicon.svg
└── src/
    ├── main.tsx              # React mount
    ├── App.tsx               # orchestrates all sections
    ├── index.css             # Tailwind directives + custom utilities
    ├── i18n.tsx              # all translations + useI18n hook + provider
    ├── types.ts              # shared types (Lang, Dir, DemoFormData)
    ├── components/
    │   ├── Logo.tsx          # SVG mark + wordmark
    │   ├── Nav.tsx           # sticky nav + mobile drawer
    │   └── LangSwitcher.tsx  # FR · AR · EN toggle
    └── sections/
        ├── Hero.tsx
        ├── Problem.tsx       # pain-point statistics
        ├── Solution.tsx      # 3 components grid
        ├── Features.tsx      # CRM dashboard mockup + feature grid
        ├── Pricing.tsx       # 3 plans, Growth featured
        ├── Proof.tsx         # EducaZenKids testimonial
        ├── HowItWorks.tsx    # 4-step onboarding timeline
        ├── FAQ.tsx           # 6 accordion items
        ├── DemoForm.tsx      # the conversion form
        └── Footer.tsx
```

Each section is ~80–200 lines, fully self-contained, and pulls all copy from `useI18n()` — so changing any text is a one-file edit.

---

## 📩 Wiring up the demo form

Right now, **`src/sections/DemoForm.tsx`** has a `submitToBackend()` function at the top that logs the payload to the console and resolves after ~900 ms. It's wired through validation, success state, and a honeypot for bot protection.

Before launch, swap that for a real call. Three good options for a static landing page:

### Option A · Formspree (simplest, no backend)
```ts
async function submitToBackend(data: DemoFormData): Promise<void> {
  if (data.trap) return;
  await fetch("https://formspree.io/f/YOUR_FORM_ID", {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify(data),
  });
}
```

### Option B · Your own VPS API endpoint
```ts
async function submitToBackend(data: DemoFormData): Promise<void> {
  if (data.trap) return;
  const res = await fetch("https://api.qalam.school/leads", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error("Failed to submit");
}
```

### Option C · Webhook (Make.com / n8n / Zapier)
Drop the webhook URL in and have the automation email you + write to the CRM + send the demo link.

The payload shape is already typed (`DemoFormData` in `src/types.ts`).

---

## 📱 Mobile & accessibility

- Mobile-first breakpoints (`sm` 640 / `md` 768 / `lg` 1024)
- Touch-friendly tap targets (min 40×40 px on nav controls)
- Focus-visible outlines on all interactive elements
- `prefers-reduced-motion` respected
- Semantic HTML (`<header>`, `<main>`, `<section>`, `<footer>`, proper headings)
- Form inputs have associated labels and `aria-invalid` on errors
- The mobile nav drawer closes on link tap and hash change

Run Lighthouse before deploy — should hit 95+ on all four axes.

---

## 🚢 Deployment

Any static host works. Recommended:

- **Vercel** — `git push`, it autodetects Vite. Free tier is plenty.
- **Netlify** — same. `npm run build`, publish dir `dist/`.
- **Hostinger** (your existing VPS) — upload `dist/` to the web root, point Nginx at it.

Set up:
- Custom domain (e.g. `qalam.school` or `qalam.ma`)
- Meta Pixel + Google Analytics tags in `index.html` once you have IDs
- 301 redirects from any old URLs

---

## 🛠 Things to do before launch

- [ ] Final brand-name lock (Qalam vs. alternative) and trademark check
- [ ] Wire `submitToBackend()` to the real endpoint
- [ ] Replace placeholder phone & email in `i18n.tsx` (search for `+212 6 00 00 00 00`)
- [ ] Add real EducaZenKids quote with director's permission + photo
- [ ] Add OG image (`public/og.jpg` referenced from `index.html`)
- [ ] Add Meta Pixel + GA4 snippets
- [ ] Test the form end-to-end (real email arrives, link works)
- [ ] Run Lighthouse + axe-core on prod build
- [ ] Test RTL Arabic flow on real mobile devices (iOS Safari + Android Chrome)
- [ ] Add `robots.txt` + `sitemap.xml`

---

## 📜 License

Internal — © 2026 Qalam. All rights reserved.
