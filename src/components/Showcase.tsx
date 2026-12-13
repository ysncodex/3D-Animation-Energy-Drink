import Can from './Can';
import { LABEL_OFFSETS } from '../config/layouts';
import { asset, SCENES } from '../data/content';
import type { Box, Layout, Scene } from '../types';

const box = ([left, top, width, height]: Box) => ({ left, top, width, height });

/** Elements that travel between scenes: title, photo, main can and tagline. */
export default function Showcase({
  layout: L,
  scene,
  edge: ex,
}: {
  layout: Layout;
  scene: Scene;
  edge: number;
}) {
  const down = scene === SCENES.PRODUCTS ? 0 : L.lift;
  return (
    <>
      <img
        className="move absolute"
        src={asset('title.png')}
        alt="Nitro"
        style={{ left: L.title[scene][0], top: L.title[scene][1], width: L.titleSize }}
      />
      <img
        className="move absolute photo"
        src={asset('hero.png')}
        alt="Footballer controlling a ball"
        style={{
          ...box(L.photo[scene]),
          left: L.photo[scene][0] - ex,
          top: 0,
          transform: `translate3d(0, ${L.photo[scene][1]}px, 0)`,
        }}
      />

      {/* drawn before the can so the can stands on top of it */}
      <img
        className="move absolute"
        alt=""
        src={asset('pod-main.png')}
        style={{
          left: L.main[2][0] - L.main[2][2] * 0.632,
          top: L.main[2][1] + L.main[2][2] * 1.094,
          width: L.main[2][2] * 1.265,
          transform: `translateY(${down}px)`,
          opacity: scene === 2 ? 1 : 0,
        }}
      />
      <Can pos={L.main[scene]} labelOffset={LABEL_OFFSETS[scene]} />

      <img
        className="move absolute"
        src={asset('tagline.png')}
        alt="Since 2002 producing"
        style={{ left: L.tagline[scene][0], top: L.tagline[scene][1], width: L.taglineSize }}
      />
    </>
  );
}
