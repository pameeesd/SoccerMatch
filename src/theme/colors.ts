export const colors = {
  bg: {
    canvas: '#2B2F2E',
    surface: '#353A38',
    surfaceRaised: '#3D4340',
    sunken: '#1F2322',
    input: 'rgba(50, 50, 50, 0.58)',
    searchPill: 'rgba(142, 142, 147, 0.51)',
    overlay: 'rgba(0, 0, 0, 0.7)',
  },
  brand: {
    primary: '#07BB65',
    primaryPressed: '#059C55',
    neonAccent: '#10E89C',
    goldAccent: '#C9A961',
  },
  text: {
    primary: '#FFFFFF',
    secondary: '#B5B8B7',
    muted: '#8A8E8D',
    disabled: '#5C5F5E',
    inverse: '#2B2F2E',
  },
  border: {
    subtle: 'rgba(255, 255, 255, 0.08)',
    default: 'rgba(60, 60, 67, 0.6)',
    brand: '#07BB65',
    gold: 'rgba(201, 169, 97, 0.42)',
  },
  semantic: {
    success: '#07BB65',
    warning: '#F5A623',
    danger: '#D64545',
    info: '#4A9EFF',
  },
  rarity: {
    common: '#07BB65',
    uncommon: '#4A9EFF',
    rare: '#A855F7',
    legendary: '#F5A623',
    mythic: '#FF1493',
  },
} as const;
