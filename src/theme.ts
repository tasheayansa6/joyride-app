/**
 * Shared Joy Ride brand tokens — keep in sync with joyride2/src/index.css
 * Purple #820076 · Pink #FF00BF · Ink #1D0C17 · Soft #F3F3F1 · Lime #C8E66B
 */
export const colors = {
  primary: '#820076',
  primaryDark: '#6b0061',
  primarySoft: '#F8E8F5',
  pink: '#FF00BF',
  pinkHover: '#E000A8',
  lime: '#C8E66B',
  ok: '#12805C',
  okSoft: '#E8F8F1',
  ink: '#1D0C17',
  inkSoft: '#2A1520',
  muted: '#5A4652',
  mutedOnDark: '#D8C8D2',
  mutedOnDarkDim: '#CAA',
  line: '#E8E2E5',
  surface: '#FFFFFF',
  canvas: '#F3F3F1',
  map: '#EDE8EB',
  danger: '#E31B23',
  dangerSoft: '#FDE8E8',
  warning: '#B54708',
  warningSoft: '#FFF4E0',
  infoSoft: '#F8E8F5',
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

/** Match website: fields ~12, cards 16, sheets 24, pills full */
export const radius = {
  sm: 12,
  md: 16,
  lg: 24,
  xl: 32,
  full: 999,
} as const

export const fonts = {
  regular: 'PlusJakartaSans_400Regular',
  medium: 'PlusJakartaSans_500Medium',
  semiBold: 'PlusJakartaSans_600SemiBold',
  bold: 'PlusJakartaSans_700Bold',
  extraBold: 'PlusJakartaSans_800ExtraBold',
} as const

/** Professional mobility scale — match joyride2 sizes/style; colors stay Joy Ride */
export const typography = {
  display: {
    fontFamily: fonts.bold,
    fontSize: 34,
    fontWeight: '700' as const,
    letterSpacing: -0.8,
    lineHeight: 40,
  },
  title: {
    fontFamily: fonts.bold,
    fontSize: 24,
    fontWeight: '700' as const,
    letterSpacing: -0.4,
    lineHeight: 30,
  },
  headline: {
    fontFamily: fonts.semiBold,
    fontSize: 18,
    fontWeight: '600' as const,
    letterSpacing: -0.2,
    lineHeight: 24,
  },
  body: {
    fontFamily: fonts.regular,
    fontSize: 16,
    fontWeight: '400' as const,
    letterSpacing: -0.1,
    lineHeight: 25,
  },
  lead: {
    fontFamily: fonts.regular,
    fontSize: 17,
    fontWeight: '400' as const,
    letterSpacing: -0.15,
    lineHeight: 26,
  },
  label: {
    fontFamily: fonts.semiBold,
    fontSize: 15,
    fontWeight: '600' as const,
    letterSpacing: -0.1,
    lineHeight: 20,
  },
  caption: {
    fontFamily: fonts.medium,
    fontSize: 13,
    fontWeight: '500' as const,
    letterSpacing: 0,
    lineHeight: 18,
  },
  eyebrow: {
    fontFamily: fonts.bold,
    fontSize: 12,
    fontWeight: '700' as const,
    letterSpacing: 1.2,
    lineHeight: 16,
    textTransform: 'uppercase' as const,
    color: colors.primary,
  },
  brand: {
    fontFamily: fonts.bold,
    fontSize: 28,
    fontWeight: '700' as const,
    letterSpacing: -0.5,
    color: colors.pink,
  },
} as const
