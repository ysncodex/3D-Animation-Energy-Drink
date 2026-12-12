# Nitro Energy Drink

A responsive, animated landing page built from a Figma design for the Ontenet Digital Ltd. frontend developer task.

**Live demo:** ADD-YOUR-VERCEL-LINK

## Tech stack

- React 18
- Vite 5
- Plain CSS (transitions for all animation, no 3D or animation library)

## Run locally

Requires Node.js 18 or newer.

```bash
npm install
npm run dev       # development server
npm run build     # production build in dist/
npm run preview   # preview the production build
```

## Features

- Three scenes (hero, brand story, product lineup) with the prototype's 2.3s ease-in-out transition
- Change scenes by click, scroll, swipe, arrow keys or the menu
- Separate layouts for landscape and portrait screens, with a collapsible menu on portrait
- Respects the "reduced motion" system setting

## How it works

- **3D-style can:** a flat label slides inside a can-shaped mask while the can rotates.
- **Scaling:** each layout is positioned on a fixed design canvas that is scaled to fit the viewport.

## Project structure

```
src/main.jsx     components, scene positions and interactions
src/styles.css   styling, blending and responsive rules
public/assets/   images exported from Figma
```

## Design decisions

- The Figma file has no mobile design, so the portrait layout is my own.
- Display lettering and side cans are exported from Figma as images to match the design.
- "Galleru" in the design is written as "Gallery".
- Text such as "Worem ipsum" is placeholder copy kept from the design.
- Buy buttons lead to the product lineup; social links are placeholders.
