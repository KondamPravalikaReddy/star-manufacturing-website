# Technical Summary — Star Manufacturing Unit India

## Overview
Responsive single-page marketing frontend implemented from the supplied PNG/SVG references and `CONTENT_AND_DESIGN.txt`. The page uses React 18, Vite 5, semantic HTML elements and CSS Modules. Supplied marketing copy and brand assets are used without adding unsupported claims or certifications.

## Component structure
- **Header** (`src/components/Header.jsx`): logo anchor, Home/Capabilities/Contact navigation and a keyboard-operable mobile menu button with `aria-expanded` and `aria-controls`.
- **Hero** (`src/components/Hero.jsx`): eyebrow, headline, supplied production illustration with descriptive alt text, supporting paragraph and `#capabilities` CTA.
- **Capabilities** (`src/components/Capabilities.jsx`): semantic section and three capability articles rendered from a small data array.
- **Contact** (`src/components/Contact.jsx`): supplied contact copy and link to the static enquiry guide. No form or personal-data collection is implemented.
- **Footer** (`src/components/Footer.jsx`): brand label, unit name and `#top` link.

`src/App.jsx` composes the components. Every component has a colocated CSS Module. Global typography, box sizing, smooth scrolling and visible keyboard focus are defined in `src/App.module.css`.

## Design and responsive approach
- Palette: navy `#10283B`, teal `#007E80`, ink `#17354A`, muted `#526878`, pale `#EAF5F3`, white and amber `#F5B544`.
- Typeface: Arial/Helvetica/sans-serif; 16px base.
- Fluid content widths with a 1280px maximum and responsive image sizing.
- Desktop uses a split hero and three-column capability cards. Tablet/mobile stack the hero and cards. Mobile navigation opens/closes through a button and closes after selecting a link.
- Breakpoint styling is mobile-first with refinements at 600px and 900px; content remains fluid between those widths.

## Dependencies
Runtime: React 18.3.1, React DOM 18.3.1. Development/build: Vite 5.4.21. No additional libraries.

## Local setup and build
Requires Node 20.19+ or 22.x.
```bash
npm install
npm run dev
npm run build
npm run preview
```
Vite production output is `dist/`. Deploy with Vercel/Netlify using `npm run build` and `dist` as the output directory. Keep the repository private and invite only the authorized reviewer.

## Verification status and limitations
The source package includes the client's QA cases. In this execution environment, `npm install` did not complete before timeout, so Vite was unavailable and `npm run build` could not run. No browser automation/browser session was available to produce genuine viewport screenshots or verify runtime console behavior. Accordingly, QA rows remain NOT_RUN; no deployment or GitHub repository URL has been created. Complete the listed QA locally and deploy using the freelancer's authorized accounts before final client submission.
