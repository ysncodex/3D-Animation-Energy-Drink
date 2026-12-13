import { asset, PRODUCTS, SCENES } from '../data/content';
import type { Layout, Scene } from '../types';

export default function ProductLineup({ layout: L, scene }: { layout: Layout; scene: Scene }) {
  const active = scene === SCENES.PRODUCTS;
  // Side cans are every product with an exported image (green is the animated can).
  const sideIds = PRODUCTS.filter((p) => p.image).map((p) => p.id);

  return (
    <section
      className="move fade"
      style={{ transform: `translateY(${active ? 0 : L.lift}px)`, opacity: active ? 1 : 0 }}
    >
      {PRODUCTS.map(({ id, name, price, image }, i) => {
        const [ix, iy] = L.info[i];
        let can = null;
        if (image) {
          const [cx, cy, width] = L.sides[sideIds.indexOf(id)];
          const k = width / image.bodyWidth;
          can = (
            <>
              <img
                className="absolute"
                alt=""
                src={asset(`pod-${image.podium}.png`)}
                style={{ left: cx - width * 0.52, top: cy + width * 1.25, width: width * 1.04 }}
              />
              <img
                className="absolute"
                alt={`Nitro ${name} can`}
                src={asset(`can-${id}.png`)}
                style={{
                  left: cx - width / 2 - k,
                  top: cy - width * 1.318 - image.headroom * k,
                  width: image.imageWidth * k,
                }}
              />
            </>
          );
        }
        return (
          <div key={id}>
            {can}
            <img
              className="absolute"
              src={asset(`info-${id}.png`)}
              alt={`Nitro ${name}, high intensity, ${price} $`}
              style={{ left: ix - L.infoW / 2, top: iy, width: L.infoW }}
            />
          </div>
        );
      })}
    </section>
  );
}
