// Design tokens — espejo del sistema CSS de web-calleros.html
export const colors = {
  bg: '#0a0a0a',
  surface: '#111111',
  surfaceHover: '#1a1a1a',
  border: 'rgba(255,255,255,0.06)',
  text: '#f0f0f0',
  textMuted: 'rgba(240,240,240,0.45)',
  textDim: 'rgba(240,240,240,0.7)',
  accent: '#c8a96e',
  accentDark: 'rgba(200,169,110,0.12)',
  accentGlow: 'rgba(200,169,110,0.18)',
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
  section: 64,
};

export const radius = {
  sm: 4,
  md: 8,
  lg: 12,
  xl: 16,
  pill: 999,
};

export const font = {
  mono: 'monospace' as const,
  size: {
    xs: 11,
    sm: 13,
    base: 15,
    md: 17,
    lg: 20,
    xl: 24,
    xxl: 32,
    hero: 42,
  },
  weight: {
    normal: '400' as const,
    medium: '500' as const,
    semibold: '600' as const,
    bold: '700' as const,
  },
  lineHeight: {
    tight: 1.2,
    normal: 1.5,
    relaxed: 1.7,
  },
};
