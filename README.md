<div align="center">

![Muhammad Qaseem Ul Hassan — Portfolio Banner](./public/images/social-preview.png)

# Muhammad Qaseem Ul Hassan — Personal Portfolio

**Video Editor · Graphic Designer · AI Workflow Specialist · Prompt Engineer · AI-Assisted Developer**

[![Live Portfolio](https://img.shields.io/badge/Live%20Site-mqh--portfolio.vercel.app-00E5FF?style=for-the-badge&logo=vercel&logoColor=030817)](https://mqh-portfolio.vercel.app)
[![Download CV](https://img.shields.io/badge/ATS%20CV-Download%20PDF-168BFF?style=for-the-badge&logo=adobeacrobatreader&logoColor=white)](https://mqh-portfolio.vercel.app/cv/MQH-CV.pdf)
[![GitHub](https://img.shields.io/badge/GitHub-qaseemulhassan18123--arch-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/qaseemulhassan18123-arch)
[![Next.js](https://img.shields.io/badge/Next.js-15-000000?style=for-the-badge&logo=nextdotjs&logoColor=white)](https://nextjs.org)

</div>

---

A custom dark-navy & glowing-cyan personal brand portfolio built with **Next.js (App Router)**, **React**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, and **Lucide Icons**, including a secure server-side **Google Sheets** contact form integration.

- **Live URL:** [https://mqh-portfolio.vercel.app](https://mqh-portfolio.vercel.app)
- **Live ATS CV:** [https://mqh-portfolio.vercel.app/cv/MQH-CV.pdf](https://mqh-portfolio.vercel.app/cv/MQH-CV.pdf)
- **GitHub:** [https://github.com/qaseemulhassan18123-arch](https://github.com/qaseemulhassan18123-arch)
- **Local Directory:** `D:\prot`

---

## Features Built

- **Sticky Glassmorphism Navigation (`Navbar.tsx`)** — Custom `MQH` brand mark, smooth scroll navigation with active section highlighting, downloadable ATS-friendly CV PDF, Dark/Light mode toggle, and responsive mobile drawer.
- **Hero Section (`Hero.tsx`)** — Two-column agency-style layout featuring Muhammad Qaseem Ul Hassan's high-resolution portrait cutout (`public/images/profile.png`) with cyan circular aura, rotating orbital ring, 4 floating glassmorphism cards, availability badge, and social links.
- **About Me (`About.tsx`)** — 6 months hands-on experience overview, ICS — Kalar Kahar Science College, Chakwal, Pakistan, focus checklist, and direct CV download.
- **Skills (`Skills.tsx`)** — 4 categories (Video Editing, Graphic Designing, After Effects, AI & Development) with authentic official tool logos and editable self-assessed focus indicators clearly distinguished from verified metrics.
- **Services (`Services.tsx`)** — 6 service cards (`01`–`06`) that scroll to the Contact form and pre-select the matching project category.
- **Projects Showcase (`Projects.tsx`)** — Filterable gallery (`All Projects`, `Video Editing`, `Graphic Design`, `Motion Graphics`, `Websites`, `AI Applications`) with editable placeholder cards, detail modal, live URL support, and embedded MP4 / YouTube / Vimeo video player.
- **AI & Development Workflow (`AIWorkflow.tsx`)** — Official logos for Google Gemini Pro, ChatGPT, Claude, and Google Antigravity + animated 6-step horizontal development workflow + technical clarification regarding Vercel (web hosting) vs. Android APK distribution.
- **Technology Stack (`TechStack.tsx`)** — Clean grouped ecosystem using local official SVG icons (`public/icons/`).
- **Work Process (`Process.tsx`)** — 6-step animated neon timeline (`Discover → Plan → Design → Develop → Review → Deliver`).
- **Testimonials & Highlights (`Testimonials.tsx`)** — Slider ready for verified client reviews (shows an honest collaboration invitation while empty) + strictly verified highlights.
- **Contact Form + Google Sheets API (`Contact.tsx`, `/api/contact`)** — Clickable email, phone, and WhatsApp links, Zod client + server validation, honeypot spam protection, per-IP rate limiting, and secure server-side webhook forwarding.
- **SEO & Accessibility** — Metadata, Open Graph banner (`public/images/social-preview.png`), `sitemap.ts`, `robots.ts`, `icon.svg`, keyboard/focus styles, and `prefers-reduced-motion` support.

---

## Local Development

```bash
cd D:\prot
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

---

## Where to Update Your Information

| Item | File |
| --- | --- |
| Personal details (email, phone, location, education, CV URL) | `src/data/siteConfig.ts` |
| Social media URLs (LinkedIn, Instagram, Facebook, GitHub, YouTube, WhatsApp) | `src/data/socialLinks.ts` |
| Skills & editable self-assessed progress bars | `src/data/skills.ts` |
| Services | `src/data/services.ts` |
| Projects (replace thumbnails, videos, live URLs, set `isPlaceholder: false`) | `src/data/projects.ts` |
| Client testimonials (add approved real quotes when available) | `src/data/testimonials.ts` |
| Portrait image & social preview banner | `public/images/profile.png` & `public/images/social-preview.png` |
| Downloadable ATS CV PDF | `public/cv/MQH-CV.pdf` |

---

## Google Sheets Contact Form Setup

Private credentials are **never** exposed in frontend code. Submissions flow:
`Contact Form → POST /api/contact (Next.js Server) → Google Apps Script Web App → Google Sheet`

1. Create a Google Sheet named **`MQH Portfolio Inquiries`** with sheet tab **`Submissions`**.
2. Put these exact headers in **Row 1 (`A1:H1`)**:
   `Submission ID` | `Date` | `Name` | `Email` | `Subject` | `Project Category` | `Message` | `Status`
3. Open **Extensions → Apps Script** and paste [`google-apps-script/Code.gs`](./google-apps-script/Code.gs).
4. *(Recommended)* In **Project Settings → Script Properties**, add `WEBHOOK_SECRET` with a strong random string.
5. Click **Deploy → New deployment → Web app** (`Execute as: Me`, `Who has access: Anyone`) and copy the Web App URL.
6. Set `GOOGLE_SHEETS_WEBHOOK_URL` (and matching `GOOGLE_SHEETS_WEBHOOK_SECRET`) in `.env.local` and **Vercel Project Settings → Environment Variables**, then redeploy.

> **Important Technical Note:** Vercel is designed for web application deployment, not native Android APK distribution. Android APKs are distributed separately via suitable Android channels (e.g., GitHub Releases, Google Play, Firebase App Distribution, or direct downloadable APK hosting).
