# Riya Roy — Portfolio

A dark-themed, computer-vision-inspired portfolio built with React + Vite.

## Getting started

```bash
npm install
npm run dev
```

Then open the local URL shown in your terminal (usually `http://localhost:5173`).

To build for deployment:

```bash
npm run build
```

This outputs a static site to `dist/`, which you can deploy anywhere (Vercel, Netlify, GitHub Pages, etc).

## Editing your content

**You should only need to touch one file: `src/data/info.js`.**

Everything on the site — your name, tagline, about text, experience, projects,
skills, and publications — is pulled from that file. Open it and fill in your
details.

A few things to know:

- **Highlighting text**: wrap any phrase in `{{hl:your phrase}}` inside a text
  field and it'll render in the cobalt-blue highlight color, e.g.
  `"I work in {{hl:computer vision}} and robotics."`
- **Project links**: each project has `liveUrl` and `githubUrl` fields. Leave
  either one as `""` and that button will automatically appear disabled/greyed
  out on the site. Add the link later and the button becomes active — no code
  changes needed.
- **Resume button**: same pattern — leave `profile.resumeUrl` empty to disable
  the "Download Resume" button in the hero.
- **Adding/removing entries**: `experience`, `projects`, `skills`, and
  `publications` are all arrays — add or remove objects freely and the page
  will re-render with however many items you give it. If an array is empty,
  that whole section hides itself automatically.

## Structure

```
src/
  data/
    info.js          ← all your content lives here
  components/
    Hero.jsx / .css
    About.jsx / .css
    Experience.jsx / .css
    Projects.jsx / .css
    Skills.jsx / .css
    Publications.jsx / .css
    Footer.jsx / .css
    Nav.jsx / .css
    buttons.css       ← shared button styles (incl. disabled state)
    section.css        ← shared section header styles
  utils/
    highlightText.jsx  ← parses {{hl:...}} syntax
  index.css             ← design tokens (colors, fonts) + global styles
```

## Design tokens

All colors/fonts are CSS variables defined in `src/index.css`:

```css
--bg: #0a0a0d        /* page background */
--panel: #131215     /* card background */
--ink: #fafafc        /* primary text */
--ink-dim: #98959e    /* secondary text */
--red: #ff2942        /* primary accent */
--amber: #ffb020      /* secondary accent */
--cobalt: #3b5bff     /* tertiary accent */
```

Change these in one place to retheme the whole site.
