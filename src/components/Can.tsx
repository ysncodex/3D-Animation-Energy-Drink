import { asset } from '../data/content';
import type { CanPose } from '../types';

export default function Can({
  pos: [x, y, w, r],
  labelOffset,
}: {
  pos: CanPose;
  labelOffset: number;
}) {
  const h = w * 2.636;
  return (
    <div
      className="move can absolute"
      style={{ left: x - w / 2, top: y - h / 2, width: w, height: h, transform: `rotate(${r}deg)` }}
    >
      <img src={asset('can.png')} alt="" />
      <div className="wrap">
        <div className="label move" style={{ left: `${labelOffset}%` }}>
          <img src={asset('label.png')} alt="" />
        </div>
      </div>
    </div>
  );
}
