/**
 * Shared Joy Ride brand — inspired by Feres green + RIDE yellow.
 * Keep in sync with joyride2/src/index.css
 */
export const colors = {
  primary: '#0A8F3C',
  primaryDark: '#087A33',
  primarySoft: '#E6F6EC',
  pink: '#F5C518',
  pinkHover: '#E0B310',
  lime: '#53D498',
  ok: '#0A8F3C',
  okSoft: '#E8F8F1',
  ink: '#1A2B2E',
  inkSoft: '#24363A',
  muted: '#4A5C62',
  mutedOnDark: '#C5D0D3',
  mutedOnDarkDim: '#9AA8AD',
  line: '#DCE5E2',
  surface: '#FFFFFF',
  canvas: '#F0F7F2',
  map: '#E4EEE8',
  danger: '#E31B23',
  dangerSoft: '#FDE8E8',
  warning: '#B54708',
  warningSoft: '#FFF4E0',
  infoSoft: '#E6F6EC',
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

export const typography = {
  display: {
    fontFamily: fonts.bold,
    fontSize: 32,
    fontWeight: '700' as const,
    letterSpacing: -0.6,
    lineHeight: 38,
  },
  title: {
    fontFamily: fonts.semiBold,
    fontSize: 22,
    fontWeight: '600' as const,
    letterSpacing: -0.2,
    lineHeight: 28,
  },
  headline: {
    fontFamily: fonts.semiBold,
    fontSize: 18,
    fontWeight: '600' as const,
    lineHeight: 24,
  },
  body: {
    fontFamily: fonts.regular,
    fontSize: 16,
    fontWeight: '400' as const,
    lineHeight: 24,
  },
  label: {
    fontFamily: fonts.semiBold,
    fontSize: 15,
    fontWeight: '600' as const,
    lineHeight: 20,
  },
  caption: {
    fontFamily: fonts.medium,
    fontSize: 12,
    fontWeight: '500' as const,
    lineHeight: 16,
  },
  brand: {
    fontFamily: fonts.bold,
    fontSize: 28,
    fontWeight: '700' as const,
    letterSpacing: -0.5,
    color: colors.primary,
  },
} as const
