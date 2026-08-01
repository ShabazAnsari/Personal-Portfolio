# Md Shabaz Ansari — Personal Portfolio

A premium, fully responsive single-page developer portfolio built from my resume: animated hero, glassmorphism cards, dark/light theme, a ⌘K quick-navigation palette, and a validated contact form.

**Live sections:** Hero · About · Skills · Projects · Achievements · Education · Certifications · Coding Profiles · Contact

## Tech stack

- **Framework:** TanStack Start (React 19 + file-based routing, SSR-ready)
- **Language:** TypeScript
- **Build tool:** Vite
- **Styling:** Tailwind CSS v4 (semantic tokens in `src/styles.css`)
- **UI:** shadcn/ui + Radix primitives
- **Animation:** Framer Motion
- **Icons:** Lucide React
- **Forms:** react-hook-form + zod
- **Command palette:** cmdk
- **Toasts:** sonner

## Getting started

Requires Node.js 20+ (or [Bun](https://bun.sh)).

```sh
git clone <your-repo-url>
cd <repo-name>
bun install      # or: npm install
bun run dev      # or: npm run dev
```

The app runs at http://localhost:8080.

## Scripts

| Command | Description |
| --- | --- |
| `bun run dev` | Start the dev server with HMR |
| `bun run build` | Production build |
| `bun run preview` | Preview the production build locally |
| `bun run lint` | Run ESLint |
| `bun run format` | Format with Prettier |

## Project structure

```
public/
  MdShabazAnsari_Resume.pdf   # downloadable resume
src/
  components/
    portfolio/                # Navbar, Hero, About, Skills, Projects,
                              # Achievements, Education, Certifications,
                              # Profiles, Contact, Footer, CommandMenu,
                              # ThemeToggle, TypingText, AnimatedCounter, Reveal
    ui/                       # shadcn/ui components
  lib/
    portfolio-data.ts         # all resume content (single source of truth)
  routes/
    __root.tsx                # app shell, fonts, global providers
    index.tsx                 # portfolio page + SEO metadata & JSON-LD
  styles.css                  # Tailwind v4 theme, tokens, glass/aurora utilities
```

## Customizing the content

Everything shown on the page comes from **`src/lib/portfolio-data.ts`** — profile details, social links, skill groups, projects, achievements, education, certifications, and coding profiles. Edit that one file to update the site; no component changes needed.

To swap the resume, replace `public/MdShabazAnsari_Resume.pdf` and update `profile.resumeUrl`.

## Features

- **⌘K / Ctrl+K command palette** — jump to any section, toggle theme, download resume, open social links
- **Dark / light theme** — persisted in `localStorage`, applied via the `.dark` class
- **Motion** — typing effect, scroll reveals, animated counters and progress bars
- **SEO** — unique title/description, Open Graph + Twitter cards, canonical link, `Person` JSON-LD
- **Accessibility** — semantic landmarks, aria-labels, visible focus rings, keyboard-navigable menus
- **Responsive** — tuned from 360px mobile up to wide desktop

## Deployment

Run `bun run build` and deploy the output to any Node or edge host (Cloudflare Workers, Vercel, Netlify). In Lovable, use the **Publish** button to ship it with a live URL and optional custom domain.

## Contact

- Email: mdshabazansari835@gmail.com
- LinkedIn: https://in.linkedin.com/in/shabaz-ansari-94603a208
- GitHub: https://github.com/ShabazAnsari
- LeetCode: https://leetcode.com/u/SHABAZANSARI