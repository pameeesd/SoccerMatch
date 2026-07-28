import { TextStyle } from 'react-native';

export const typography = {
  display: {
    xl: { fontSize: 36, fontWeight: '700', lineHeight: 44 } as TextStyle,
    lg: { fontSize: 30, fontWeight: '700', lineHeight: 38 } as TextStyle,
    md: { fontSize: 26, fontWeight: '700', lineHeight: 34 } as TextStyle,
  },
  headline: {
    lg: { fontSize: 22, fontWeight: '600', lineHeight: 28 } as TextStyle,
    md: { fontSize: 18, fontWeight: '600', lineHeight: 24 } as TextStyle,
    sm: { fontSize: 16, fontWeight: '600', lineHeight: 22 } as TextStyle,
  },
  body: {
    lg: { fontSize: 16, fontWeight: '400', lineHeight: 24 } as TextStyle,
    md: { fontSize: 14, fontWeight: '400', lineHeight: 20 } as TextStyle,
    sm: { fontSize: 12, fontWeight: '400', lineHeight: 18 } as TextStyle,
  },
} as const;
