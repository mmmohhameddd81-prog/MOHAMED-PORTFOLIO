# Mohamed Adel Zaki — Portfolio

A premium, futuristic front-end developer portfolio built with React, TypeScript and Vite. Dark cinematic environment, layered particle background, interactive 3D hero, and scroll-driven motion throughout.

The site is bilingual: **English (LTR)** and **Arabic (RTL)**, with the choice saved in `localStorage`.

## About the content

- **Name:** Mohamed Adel Zaki
- **Title:** Front-End Developer & React Developer
- **Confirmed skills:** HTML5, CSS3, JavaScript, Bootstrap, React, Vite, Git/GitHub

Only those technologies are presented as personal skills. The libraries used to *build this website* are listed separately below.

## Site stack

- **React 19 + TypeScript** with Vite
- **Three.js** for the interactive hero scene (lazy-loaded)
- **GSAP + ScrollTrigger** for hero parallax
- **Framer Motion** for reveals, hovers and micro-interactions
- **Canvas 2D** for the ambient starfield, node network and light trails
- Plain CSS design tokens (no framework)

## Getting started

```bash
npm install
npm run dev
```

Build with:

```bash
npm run build
npm run preview
```

## Language system

- `src/i18n/content.ts` holds every English and Arabic string, typed so both languages stay in sync.
- `src/i18n/LanguageContext.tsx` provides the active language, sets `<html lang>` / `<html dir>`, updates the document title and description, and persists the choice under `portfolio-language`.
- The switcher lives in the main navbar (`src/components/LanguageSwitcher.tsx`) and is visible on desktop and mobile. It shows the language you can switch **to**: `AR` in English mode, `EN` in Arabic mode.
- Arabic typography uses IBM Plex Sans Arabic, with RTL-specific spacing/line-height rules in `src/index.css`. Code-like surfaces (terminal, code snippet, marquee) stay LTR.

## Project structure

```
index.html                  Meta tags, fonts, favicon
public/                     favicon.svg, robots.txt
src/
  App.tsx                   Page composition
  index.css                 Design system, layout, RTL and responsive rules
  data/projects.ts          Project metadata (copy lives in i18n/content.ts)
  i18n/                     English/Arabic content and language context
  hooks/                    Media queries
  components/
    Background.tsx          Starfield + nodes + trails (Canvas 2D)
    HeroScene.tsx           Three.js wireframe scene (lazy)
    Hero.tsx                Hero layout, entrance motion, parallax
    Terminal.tsx            Typing terminal with reduced-motion fallback
    Navbar.tsx              Sticky nav, active section, language switcher, mobile menu
    LanguageSwitcher.tsx    EN/AR toggle
    Projects.tsx            Filters + grid
    ProjectCard.tsx         Tilt, cursor glow, animated border
    About.tsx               Profile card, skills, principles, focus cards
    Contact.tsx             Email, socials, availability
    Marquee.tsx             Infinite tech strip
    Magnetic.tsx            Magnetic wrapper for CTAs
    Reveal.tsx              Scroll reveal primitive
    ScrollProgress.tsx      Top progress bar
    CursorGlow.tsx          Pointer glow (desktop only)
    icons.tsx               Inline SVG icons
```

## Customizing

- **Brand:** update `nav.brand` in `src/i18n/content.ts` (both languages).
- **Contact links:** the email and social profiles are defined in `src/components/Contact.tsx`; the mobile-menu mailto link is in `src/components/Navbar.tsx`.
- **Projects:** edit names/links/tags in `src/data/projects.ts`; edit taglines and descriptions in `src/i18n/content.ts`.
- **Terminal:** edit `terminal.script` in `src/i18n/content.ts`.
- **Resume/CV:** add a PDF to `public/` and point a CTA at it if desired.

## Performance & accessibility

- Single rAF loop for the canvas background, capped DPR, capped particle counts, paused when the tab is hidden.
- Three.js is code-split and only mounted on desktop widths; the scene pauses off-screen.
- Mouse-only effects (tilt, magnetic, cursor glow, spotlight) are disabled on touch devices.
- `prefers-reduced-motion` disables the canvas loop, 3D animation, GSAP parallax, typing animation and marquee.
- Semantic landmarks, skip link, visible focus styles, and Lighthouse scores of 100 for Accessibility, Best Practices and SEO in both English and Arabic.
