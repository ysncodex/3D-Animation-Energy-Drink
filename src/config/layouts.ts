import type { Layout } from '../types';

// Boxes are [left, top, width, height] in design px. Cans are [centerX, centerY, width, rotation].
export const desktop: Layout = {
  size: [1920, 1098],
  title: [
    [109, 298],
    [109, -772],
    [109, -772],
  ],
  titleSize: 1758,
  photo: [
    [64, 1301, 884, 920],
    [64, 122, 884, 920],
    [64, -1181, 884, 920],
  ],
  tagline: [
    [1268, 1454],
    [1268, 232],
    [1268, -1028],
  ],
  taglineSize: 570,
  main: [
    [960, 488, 340, 90],
    [960, 571, 564, 90],
    [960, 541, 257, 0],
  ],
  text: [88, 892, 464],
  cta: [787, 898],
  social: [1569, 894],
  lift: 1071,
  sides: [
    [204, 613, 168],
    [566, 573, 198],
    [1387, 573, 198],
    [1718, 613, 168],
  ],
  info: [
    [207, 880],
    [580, 880],
    [964, 915],
    [1387, 880],
    [1718, 880],
  ],
  infoW: 168,
};
export const mobile: Layout = {
  size: [750, 1500],
  title: [
    [39, 370],
    [39, -600],
    [39, -600],
  ],
  titleSize: 672,
  photo: [
    [40, 1600, 670, 700],
    [40, 150, 670, 700],
    [40, -900, 670, 700],
  ],
  tagline: [
    [60, 1900],
    [60, 900],
    [60, -900],
  ],
  taglineSize: 493,
  main: [
    [375, 610, 270, 90],
    [375, 740, 250, 90],
    [375, 360, 160, 0],
  ],
  text: [40, 1020, 670],
  cta: [202, 1170],
  social: [243, 1300],
  lift: 1500,
  sides: [
    [190, 835, 85],
    [560, 835, 85],
    [190, 1230, 85],
    [560, 1230, 85],
  ],
  info: [
    [190, 970],
    [560, 970],
    [375, 582],
    [190, 1362],
    [560, 1362],
  ],
  infoW: 230,
};

/** Label offset (% of can width) per scene. Sliding the label is what "spins" the can. */
export const LABEL_OFFSETS = [-27.6, -295.3, -163.55];
export const PORTRAIT_RATIO = 0.9;
export const SCENE_COUNT = 3;
