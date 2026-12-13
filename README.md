# Nitro Energy Drink

A responsive, animated landing page built from a Figma design for the Ontenet Digital Ltd. frontend developer task.

**Live demo:** [https://3d-animation-energy-drink-six.vercel.app/](https://3d-animation-energy-drink-six.vercel.app/)
**Figma design:** [3D Animation Energy Drink Website](https://www.figma.com/design/cD0AuCsGC0zrupvtxeeUzI/3d-Animation-Energy-Drink-Website-%E2%9A%A1--Community-?node-id=1-2&t=0LgbsX7zqkkRSvE1-0)

## Tech stack

- React 18 and TypeScript
- Tailwind CSS for the interface
- Vite 5
- Custom CSS for transitions and can compositing (no 3D or animation library)
- GitHub Actions build check

## Run locally

Requires Node.js 18 or newer.

```bash
npm install
npm run dev       # development server
npm run typecheck # type check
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
src/
  App.tsx            page composition and scaling
  main.tsx           entry point
  components/        Navbar, Showcase, Can, HeroFooter, ProductLineup
  types.ts           shared types
  hooks/             useViewport, useSceneNavigation
  config/layouts.ts  scene positions for landscape and portrait
  data/content.ts    links and product data
  styles/global.css  styling, blending and responsive rules
public/assets/       images exported from Figma
```

## Controls

| Action          | Input                                             |
| --------------- | ------------------------------------------------- |
| Next scene      | Click, scroll down, swipe up, Down or Right arrow |
| Previous scene  | Scroll up, swipe down, Up or Left arrow           |
| Jump to a scene | Menu links and buttons                            |

## Deployment

Import the repository in Vercel and deploy with the Vite preset (build `npm run build`, output `dist`).

## Known limitations

- Portrait and landscape are scaled canvases, so text becomes small on very small screens.
- Buttons and social links have no real destinations yet.

## Design decisions

- The Figma file has no mobile design, so the portrait layout is my own.
- Display lettering and side cans are exported from Figma as images to match the design.
- "Galleru" in the design is written as "Gallery".
- Text such as "Worem ipsum" is placeholder copy kept from the design.
- Buy buttons lead to the product lineup; social links are placeholders.
