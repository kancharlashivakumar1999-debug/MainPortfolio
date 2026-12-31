# Shivakumar Kancharla — Portfolio

Monochrome, gravity-inspired developer portfolio (styled after `salman-gravity.netlify.app`) built with **React 18**, **TypeScript**, **Tailwind CSS v4**, and **Vite 5**. All factual content comes strictly from `public/resume.pdf` (`Shivakumar_Kancharla 2.pdf`).

## Local Development

```bash
npm install
npm run dev      # Start local dev server
npm run build    # Type-check and build production bundle to dist/
npm run preview  # Preview production build locally
```

## Updating Content (`src/data.ts`)

All portfolio content lives in **`src/data.ts`**:
- **Missing links to add when ready:**
  - `profile.linkedin`: Full LinkedIn URL (the resume PDF contains only the name text `"Shivakumar Kancharla"`)
  - `profile.github`: GitHub profile URL (not listed in resume)
  - `projects[].links`: Optional `live` / `github` URLs for Quixy, Caddie, or RecruitMate
  - `certifications`: Add any certifications if applicable
- **Contact form delivery:** Set `siteConfig.contactForm.provider` to `"formspree"`, `"web3forms"`, `"netlify"`, or `"none"` (pre-filled `mailto:` fallback to `kancharlashivakumar1999@gmail.com`).
- **Privacy-friendly analytics:** Set `siteConfig.analytics.provider` to `"plausible"`, `"umami"`, `"vercel"`, or `"none"`.

## Features Included

- Pure monochrome **Dark / Light mode** following OS setting with persistent manual toggle
- Subtle film-grain overlay, frosted glass navbar, and scroll progress hairline
- Lightweight interactive **gravity particle canvas** in the hero (respects `prefers-reduced-motion`)
- Floating resume snapshot card with verified resume metrics (`3+` years, `30%`, `40%`, `v14→17`, Spotlight Award)
- Infinite **Skill Loop marquee** + category-filtered hover-invert skill cards
- Experience timeline + Leadership & Collaboration strip
- Mouse-tracking **Chroma spotlight** project cards with filters and accessible case-study modal
- Achievements & Education cards
- Validated contact form with honeypot, timing check, and submit cooldown
- Keyboard-accessible **Command Palette (`Ctrl+K` / `⌘K`)**
- SEO meta tags, JSON-LD `Person` schema, and `1200×630` Open Graph image (`public/og-image.png`)
- Native cursor preserved for full WCAG 2.2 AA accessibility

## Deployment

### Vercel
1. Push to GitHub/GitLab/Bitbucket.
2. Import at [vercel.com/new](https://vercel.com/new) (`vercel.json` preconfigured: build `npm run build`, output `dist`).
3. Click **Deploy**.

### Netlify
1. Push to GitHub/GitLab/Bitbucket.
2. Import at [app.netlify.com](https://app.netlify.com) (`netlify.toml` preconfigured: build `npm run build`, publish `dist`).
3. To enable Netlify Forms, set `siteConfig.contactForm.provider = "netlify"` in `src/data.ts` and redeploy.
