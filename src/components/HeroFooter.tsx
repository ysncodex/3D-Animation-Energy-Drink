import { asset, SCENES, SOCIALS } from '../data/content';
import type { Layout, Scene } from '../types';

interface Props {
  layout: Layout;
  scene: Scene;
  edge: number;
  onNavigate: (scene: Scene) => void;
}

export default function HeroFooter({ layout: L, scene, edge: ex, onNavigate }: Props) {
  const lift = scene ? -L.lift : 0;
  return (
    <div
      className="move fade"
      style={{ transform: `translateY(${lift}px)`, opacity: scene ? 0 : 1 }}
      {...(scene ? { inert: '' } : {})}
    >
      <p
        className="absolute text-base uppercase leading-normal portrait:text-center portrait:text-[26px]"
        style={{ left: L.text[0] - ex, top: L.text[1], width: L.text[2] }}
      >
        Worem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vulputate libero et velit
        interdum, ac.
      </p>
      <div className="absolute flex gap-[33px]" style={{ left: L.cta[0], top: L.cta[1] }}>
        <button
          className="whitespace-nowrap border border-solid border-white px-[45px] py-2.5 transition hover:brightness-[.82] portrait:text-[24px] bg-white text-black"
          onClick={() => onNavigate(SCENES.PRODUCTS)}
        >
          Buy Now
        </button>
        <button
          className="whitespace-nowrap border border-solid border-white px-[45px] py-2.5 transition hover:brightness-[.82] portrait:text-[24px] bg-transparent text-white"
          onClick={() => onNavigate(SCENES.STORY)}
        >
          More info
        </button>
      </div>
      <div className="absolute flex gap-8" style={{ left: L.social[0] + ex, top: L.social[1] }}>
        {SOCIALS.map((n) => (
          <a
            key={n}
            className="grid h-[42px] w-[42px] place-items-center rounded-full border border-solid border-brand transition hover:brightness-[.82] portrait:h-[54px] portrait:w-[54px]"
            href={`https://${n}.com`}
            target="_blank"
            rel="noreferrer"
            aria-label={n}
          >
            <img src={asset(`${n}.svg`)} alt="" />
          </a>
        ))}
      </div>
    </div>
  );
}
