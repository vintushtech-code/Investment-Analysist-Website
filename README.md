# Kaveri Research — Investment Analysis & Equity Research Website

A multi-page, fully responsive institutional equity research and investor education website built with semantic HTML5, modern CSS custom properties, and modular ES6+ JavaScript—with zero external build or framework dependencies.

## Features

- **7-Page Multi-Page Architecture:**
  - `index.html` — Executive overview, dual-pillar summary, recent equity research preview, analytical suite callout, and operating principles.
  - `research.html` — Filterable equity research ledger (`Swing Setup`, `Value Compounder`, `Special Situation`), 4-stage forensic screening methodology, and sample initiation memo structure.
  - `academy.html` — Structured curriculum tracks, corporate case studies, and Academy FAQs.
  - `calculators.html` — Interactive **Wealth & CAGR Modeler**, **Position Sizing & Risk-Reward Calculator**, and **Asymmetric Drawdown Recovery Table**.
  - `about.html` — Fixed 6-step client onboarding sequence, transparent fee-only pricing tiers, and out-of-scope boundaries.
  - `compliance.html` — SEBI Registration Particulars, Monthly & Annual Investor Complaints tables, MITC (Most Important Terms & Conditions), and Grievance Escalation Matrix (SEBI SCORES & Smart ODR).
  - `contact.html` — Onboarding enquiry form with plan prefill, mandatory KRA KYC checklist, and desk SLA details.
- **Responsive Across All Screen Sizes:**
  - Mobile-first CSS Grid and Flexbox from `320px` mobile through `768px` tablet, `1280px` laptop, `1440px` desktop, and ultrawide displays.
  - Non-clipping top SEBI compliance strip, sticky header with mobile drawer, ≥44px touch targets, and stacked card layout for data tables on narrow screens.
- **Theme & Accessibility Controls:**
  - **Paper (Light)** and **Obsidian (Dark)** theme toggle persisted in `localStorage`.
  - **Font-Size Scaling (`A-` / `A` / `A+`)** and `prefers-reduced-motion` support.
- **Single-File Configuration:**
  - Customize brand name, SEBI/BSE registration numbers, contacts, complaints data, research calls, academy tracks, and pricing in `config/site.js`.

## Project Structure

```text
├── index.html
├── research.html
├── academy.html
├── calculators.html
├── about.html
├── compliance.html
├── contact.html
├── config/
│   └── site.js          # Central brand, regulatory, research & pricing config
├── scripts/
│   └── layout.js        # Shared compliance strip, header, mobile drawer & footer
├── styles/
│   ├── tokens.css       # Light/Dark color tokens & typography scale
│   └── main.css         # Responsive layout, grids, tables & components
└── assets/
    └── images/          # Editorial imagery
```

## Local Development

Because the site uses ES modules (`<script type="module">`), serve the directory over a local HTTP server:

```bash
# Using Python
python -m http.server 4173

# Or using Node.js
npx serve -l 4173
```

Then open `http://localhost:4173` in your browser.

## Customization

Edit `config/site.js` to update:
- `brand` (name, tagline, city)
- `regulatory` (SEBI registration number, BSE enlistment number, NISM certification, Principal & Grievance Officers)
- `contact` (email, grievance email, phone, working hours)
- `monthlyComplaintsTable` & `annualComplaintsTable`
- `researchCalls`, `academyCourses`, and `pricingPlans`

## Disclaimer

This website template is structured for SEBI Research Analyst compliance disclosures. Investment in securities market are subject to market risks; read all related documents carefully before investing.
