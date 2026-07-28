export const colors = {
  bg: {
    canvas: '#1A1D1C',
    surface: '#2B2F2E',
    surfaceRaised: '#353A38',
    sunken: '#1F2322',
    input: '#18382ABF',
    inputFocused: '#18382AE6',
    overlay: '#000000B3',
  },
  brand: {
    primary: '#07BB65',
    primaryPressed: '#059C55',
    primarySubtle: '#07BB6529',
    accent: '#19E28C',
  },
  text: {
    primary: '#FFFFFF',
    secondary: '#B5B8B7',
    muted: '#8A8E8D',
    disabled: '#5C5F5E',
    inverse: '#1A1D1C',
  },
  border: {
    subtle: '#FFFFFF0F',
    default: '#FFFFFF1F',
    strong: '#FFFFFF33',
    brand: '#07BB65',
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
