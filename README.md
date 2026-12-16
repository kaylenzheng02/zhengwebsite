# zhengwebsite

Personal portfolio for Kaylen Zheng — web development & design.

Built from the Figma design with **Vite + React + React Router**, deployed on Vercel.

## Develop

```bash
npm install
npm run dev
```

## Build

```bash
npm run build      # outputs to dist/
npm run preview    # serve the production build locally
```

## Deploy

Vercel auto-detects Vite. `vercel.json` adds the SPA rewrite so client-side
routes like `/work` resolve on a hard refresh.

| Setting          | Value           |
| ---------------- | --------------- |
| Framework preset | Vite            |
| Build command    | `npm run build` |
| Output directory | `dist`          |

## Structure

```
src/
  assets/dot.svg       circle exported from Figma
  components/Dot.jsx   the 52px ellipse, as a link or static dot
  pages/Home.jsx       Figma "Desktop - 1"
  pages/Work.jsx       Figma "Desktop - 2"
  index.css            design tokens + reset
```

Design tokens (colors, display sizes, dot geometry) live as CSS custom
properties at the top of `src/index.css`.
