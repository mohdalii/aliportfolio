# Mohammed Ali: Portfolio

My personal portfolio: a single-page site built with React, TypeScript and Tailwind CSS, with animated sections, light and dark themes and a keyboard command palette.

**Live site: [mohdali.vercel.app](https://mohdali.vercel.app/)**

![Home section of the portfolio](docs/screenshots/home.jpg)

## Features

- **Eight sections** on one page: home, about, skills, projects, timeline, certifications, experience and contact, with smooth scrolling between them
- **Command palette**: press `Ctrl+K` (or `⌘K`) to search sections and actions, and use the arrow keys and Enter to run one
- **Light and dark themes**: follows the visitor's system setting first, then remembers their choice
- **Project details** in a pop-up, with links to the code and live demo
- **Contact form** with validation on every field
- **Effects**: particle canvas, cursor spotlight, 3D tilt cards, scroll reveals and a hidden Konami code
- **Responsive** from phones to wide screens

![Projects section](docs/screenshots/projects.jpg)

## Tech stack

| Technology | Used for |
| --- | --- |
| React 18 + TypeScript | Components, with typed props and data |
| Vite 5 | Development server and production build |
| Tailwind CSS 3 | Styling, theme colours and animations |
| Framer Motion | Reveal animations, pop-ups and tilt effects |
| Lenis | Smooth scrolling |
| React Hook Form + Zod | Contact form state and validation rules |
| EmailJS | Sending contact messages without a back end (optional) |
| Lucide | Icons |
| Vercel | Hosting, with a new deployment on every push to `main` |

## How it is organised

All the text on the site lives in one file, [`src/data/portfolio.ts`](src/data/portfolio.ts). The sections read from it, so adding a project or changing a date never means editing a component.

```mermaid
flowchart LR
    D["data/portfolio.ts<br/>projects, skills, timeline"] --> S["sections/<br/>Hero, About, Projects ..."]
    D --> C["Command palette"]
    T["ThemeContext<br/>light or dark"] --> S
    U["ui/ and effects/<br/>reveal, tilt, particles"] --> S
    S --> A["App.tsx"]
    C --> A
    A --> V["Vite build"] --> W["Vercel"]
```

```
src/
  data/portfolio.ts       all site content
  components/sections/    one component per section, plus the project pop-up
  components/ui/          reusable pieces: reveal, tilt card, spotlight card, magnetic button
  components/effects/     background, particles, cursor, scroll progress, click ripple
  context/ThemeContext    light and dark theme
  hooks/useLenis          smooth scrolling
public/                   photo, resume, favicon
```

## Run it locally

You need Node.js 20 or newer.

```bash
git clone https://github.com/mohdalii/aliportfolio.git
cd aliportfolio
npm install
npm run dev
```

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Build the site into `dist/` |
| `npm run preview` | Preview the production build |
| `npm run typecheck` | Check the TypeScript types |
| `npm run lint` | Run ESLint |

### Contact form

With an [EmailJS](https://www.emailjs.com/) account, the form sends messages directly. Put these in a `.env` file locally, and in the project's environment variables on Vercel. Without them, the form opens the visitor's email app with the message already filled in.

```
VITE_EMAILJS_SERVICE_ID=
VITE_EMAILJS_TEMPLATE_ID=
VITE_EMAILJS_PUBLIC_KEY=
```

## Author

**Mohammed Ali**: [Portfolio](https://mohdali.vercel.app/) · [GitHub](https://github.com/mohdalii)
