/** Matches joyride2 website tokens (Lyft-style Joy Ride Ethiopia). */
export const colors = {
  primary: '#820076',
  primaryDark: '#6b0061',
  primarySoft: '#F8E8F5',
  pink: '#FF00BF',
  lime: '#C8E66B',
  ok: '#12805C',
  ink: '#1D0C17',
  muted: '#5A4652',
  line: '#E8E2E5',
  surface: '#FFFFFF',
  canvas: '#F3F3F1',
  map: '#EDE8EB',
  danger: '#B42318',
  warning: '#B54708',
  white: '#FFFFFF',
  black: '#000000',
} as const

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
} as const

export const radius = {
  sm: 10,
  md: 16,
  lg: 24,
  xl: 32,
  full: 999,
} as const

export const typography = {
  display: { fontSize: 34, fontWeight: '700' as const, letterSpacing: -0.6, lineHeight: 40 },
  title: { fontSize: 22, fontWeight: '600' as const, letterSpacing: -0.2, lineHeight: 28 },
  headline: { fontSize: 18, fontWeight: '600' as const, lineHeight: 24 },
  body: { fontSize: 16, fontWeight: '400' as const, lineHeight: 24 },
  label: { fontSize: 14, fontWeight: '600' as const, lineHeight: 20 },
  caption: { fontSize: 12, fontWeight: '500' as const, lineHeight: 16 },
} as const
