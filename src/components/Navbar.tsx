import { useState } from 'react';
import { asset, NAV_LINKS, SCENES } from '../data/content';
import type { Scene } from '../types';

export default function Navbar({ onNavigate }: { onNavigate: (scene: Scene) => void }) {
  const [open, setOpen] = useState(false);
  const go = (scene: Scene) => () => {
    onNavigate(scene);
    setOpen(false);
  };

  return (
    <nav className="absolute inset-x-0 top-0 z-[2] flex items-center justify-between gap-4 px-[4.6vw] py-6">
      <button className="flex" onClick={go(SCENES.HERO)}>
        <img src={asset('logo.png')} alt="Nitro" width="72" height="17" />
      </button>
      <button
        className="ml-auto hidden portrait:block"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
      >
        Menu
      </button>
      <div
        className={`flex w-[44vw] justify-between portrait:absolute portrait:left-0 portrait:top-full portrait:w-full portrait:flex-col portrait:gap-4 portrait:bg-black portrait:p-6 ${open ? '' : 'portrait:hidden'}`}
      >
        {NAV_LINKS.map(({ label, scene }) => (
          <button
            key={label}
            className="font-normal transition-colors hover:text-brand"
            onClick={go(scene)}
          >
            {label}
          </button>
        ))}
      </div>
      <button
        className="bg-brand px-[45px] py-2.5 text-black transition hover:brightness-[.82] portrait:px-4 portrait:py-2"
        onClick={go(SCENES.PRODUCTS)}
      >
        Buy Now
      </button>
    </nav>
  );
}
