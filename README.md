# mywebsite

Single-page brand website for **AdvanMind Technology Limited** — built with React 18, Vite and Tailwind CSS 3 (utility-only styling, no custom CSS files).

> What you can imagine can be achieved!

**Live:** https://stamhkg.github.io/mywebsite/

## Features

- Immersive "assistant at work" hero: mountain backdrop, arched portrait, glass AI-activity card, editorial display typography
- Dark / light mode with system-preference detection and persistence
- Red primary CTAs repeated at hero, navbar, mid-page band, form and footer
- Animated stats, scroll reveals, animated header logo (reduced-motion safe)
- FAQ accordion, OpenStreetMap integration, validated contact form
- SEO: meta/OG/Twitter tags, JSON-LD Organization data, robots.txt, sitemap.xml

## Getting started

```bash
npm install
npm run dev        # start dev server (http://localhost:5173)
npm run build      # production build → dist/
npm run preview    # serve the production build
npm run deploy     # build + publish to GitHub Pages (gh-pages branch)
```

## Debug tooling (Playwright)

```bash
node scripts/debug.mjs   # 33-check sweep: SEO/a11y structure, responsive
                         # overflow, menu, accordion, theme, form, timings
node scripts/shot.mjs    # full-page screenshots at key breakpoints
```

Screenshots and `report.json` land in `debug-output/` (gitignored).

## Structure

```
index.html            SEO, fonts, theme bootstrap
src/
  components/         Navbar, Hero, Stats, Services, Story, CTABand,
                      Testimonials, FAQ, MapSection, Contact, Footer, …
  hooks/useTheme.js   theme handling
  content.js          shared brand copy
public/
  images/             hero photography (Pexels, free license)
  robots.txt, sitemap.xml
scripts/              Playwright debug scripts
```

## License

© AdvanMind Technology Limited. Photography via [Pexels](https://www.pexels.com/license/) (free to use).
