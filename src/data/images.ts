import manifest from './image-manifest.json';

export type ImageKey = keyof typeof manifest.slots;
export const images = manifest.slots;
export const socialImage = manifest.social;

export function imageSrcset(key: ImageKey, format: 'avif' | 'webp') {
  return images[key].variants.filter((variant) => variant.format === format)
    .map((variant) => `${variant.src} ${variant.width}w`).join(', ');
}

// Matches the capped, breakpoint-specific page frame in global.css.
const frame = [
  [1568, '1440px'],
  [1200, 'calc(100vw - 128px)'],
  [1024, 'calc(100vw - 96px)'],
  [768, 'calc(100vw - 80px)'],
  [480, 'calc(100vw - 48px)'],
  [360, 'calc(100vw - 40px)'],
] as const;

function gridSizes(columns: (min: number, width: string) => string) {
  return [...frame.map(([min, width]) => `(min-width: ${min}px) ${columns(min, width)}`), 'calc(100vw - 32px)'].join(', ');
}

const fraction = (width: string, span: number, cols: number, gutter: number) =>
  `calc((${width} + ${gutter}px) * ${span} / ${cols} - ${gutter}px)`;

export const heroPortraitQuery = '(width < 768px) and (aspect-ratio <= 3/4)';

export const imageSizes = {
  hero: `${heroPortraitQuery} max(100vw, 60svh), max(100vw, 178svh)`,
  process: '(min-width: 1600px) 949px, ' +
    gridSizes((min, width) => min >= 1024 ? fraction(width, 8, 12, 24) : width),
  espressoMenu: '(min-width: 1600px) 827px, ' +
    gridSizes((min, width) => min >= 1200 ? fraction(width, 7, 12, 24) : width),
  milkCoffee: '(min-width: 1600px) 459px, (min-width: 1568px) 464px, ' +
    '(min-width: 1200px) calc((100vw - 104px) / 3 - 24px), (min-width: 768px) 112px, (min-width: 360px) 96px, 80px',
  manualBrew: '(min-width: 768px) 112px, (min-width: 360px) 96px, 80px',
  roast: '(min-width: 1600px) calc((1440px + 32px) * 7 / 12 - 32px), ' +
    gridSizes((min, width) => min >= 1024 ? fraction(width, 7, 12, 24) : width),
  interior: '(min-width: 1600px) 459px, (min-width: 1568px) 464px, (min-width: 1200px) calc((100vw - 104px) / 3 - 24px), ' +
    '(min-width: 1024px) calc((100vw - 72px) / 3 - 24px), (min-width: 768px) calc(50vw - 50px), ' +
    '(min-width: 480px) calc((100vw - 48px) * .8), (min-width: 360px) calc((100vw - 40px) * .8), calc((100vw - 32px) * .8)',
  lifestyle: '(min-width: 1600px) 1072px, ' +
    gridSizes((min, width) => min >= 1024 ? fraction(width, 9, 12, 24) : width),
};

export const heroPicture = {
  image: 'heroWide',
  mobile: { image: 'heroPortrait', media: heroPortraitQuery },
  sizes: imageSizes.hero,
} as const;

export const heroPreloads = [
  heroPicture.mobile, { image: heroPicture.image, media: '(width >= 768px), (aspect-ratio > 3/4)' },
] as const;
