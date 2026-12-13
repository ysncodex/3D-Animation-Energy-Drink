export type Point = [left: number, top: number];
export type Box = [left: number, top: number, width: number, height: number];
export type CanPose = [centerX: number, centerY: number, width: number, rotation: number];
export type Scene = 0 | 1 | 2;

export interface Layout {
  size: Point;
  title: Point[];
  titleSize: number;
  photo: Box[];
  tagline: Point[];
  taglineSize: number;
  main: CanPose[];
  text: [left: number, top: number, width: number];
  cta: Point;
  social: Point;
  lift: number;
  sides: [centerX: number, centerY: number, width: number][];
  info: Point[];
  infoW: number;
}
