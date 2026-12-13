export const asset = (file: string) => `/assets/${file}`;
export const SCENES = { HERO: 0, STORY: 1, PRODUCTS: 2 } as const;
export const NAV_LINKS = [
  { label: 'Home', scene: SCENES.HERO },
  { label: 'Shop', scene: SCENES.PRODUCTS },
  { label: 'About', scene: SCENES.STORY },
  { label: 'Gallery', scene: SCENES.PRODUCTS },
  { label: 'Contact', scene: SCENES.HERO },
];
export const SOCIALS = ['facebook', 'instagram', 'x', 'linkedin'];

// Natural sizes of the exported can images (the extra space holds the shadow).
const small = { bodyWidth: 167.65, headroom: 71, imageWidth: 235, podium: 'small' };
const large = { bodyWidth: 198, headroom: 83, imageWidth: 278, podium: 'mid' };

// Order matches the layout `info` positions. Green uses the animated <Can />.
export const PRODUCTS = [
  { id: 'eng', name: 'ENG', price: '10.58', image: small },
  { id: 'red', name: 'Red', price: '11.00', image: large },
  { id: 'green', name: 'Green', price: '12.00' },
  { id: 'sky', name: 'Sky', price: '11.00', image: large },
  { id: 'blue', name: 'Blue', price: '10.58', image: small },
];
