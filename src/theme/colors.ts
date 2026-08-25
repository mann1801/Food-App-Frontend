/**
 * Color palette for the Food AI application.
 *
 * Visual language: muted sage green, dark forest green,
 * warm cream, off-white, dark neutral text.
 */

export const palette = {
  // ─── Greens ──────────────────────────────────────────────────────────────
  /** Deep forest green — primary brand color */
  forestGreen: '#1A3D2B',
  /** Sage green — secondary / accent */
  sageGreen: '#6B8F71',
  /** Muted sage — lighter sage for backgrounds */
  sageLight: '#A8C5AD',
  /** Sage tint — very light, for card surfaces */
  sageTint: '#E8F0E9',
  /** Mint — fresh accent for highlights */
  mintAccent: '#4CAF7D',

  // ─── Creams & Neutrals ───────────────────────────────────────────────────
  /** Warm cream — primary background */
  cream: '#FAF7F2',
  /** Off-white — card surface */
  offWhite: '#F5F1EB',
  /** Warm beige — subtle dividers, inactive elements */
  warmBeige: '#E8E0D5',
  /** Sand — slightly darker warm neutral */
  sand: '#D4C9B8',

  // ─── Text ────────────────────────────────────────────────────────────────
  /** Primary text — dark, warm charcoal */
  textPrimary: '#1C1917',
  /** Secondary text — medium warm gray */
  textSecondary: '#5C5852',
  /** Tertiary text — light warm gray for captions */
  textTertiary: '#9C9690',
  /** Inverse text — for dark backgrounds */
  textInverse: '#FAF7F2',

  // ─── Functional ──────────────────────────────────────────────────────────
  success: '#4CAF7D',
  warning: '#E6A94A',
  error: '#D64045',
  info: '#4A90D9',

  // ─── Base ────────────────────────────────────────────────────────────────
  white: '#FFFFFF',
  black: '#000000',
  transparent: 'transparent',

  // ─── Overlays ────────────────────────────────────────────────────────────
  overlayLight: 'rgba(26, 61, 43, 0.05)',
  overlayMedium: 'rgba(26, 61, 43, 0.15)',
  overlayDark: 'rgba(26, 61, 43, 0.60)',
} as const;

/**
 * Semantic color tokens.
 * Components should use these rather than raw palette values.
 */
export const colors = {
  // ─── Backgrounds ─────────────────────────────────────────────────────────
  background: {
    primary: palette.cream,
    secondary: palette.offWhite,
    card: palette.white,
    accent: palette.sageTint,
    inverse: palette.forestGreen,
  },

  // ─── Brand ───────────────────────────────────────────────────────────────
  brand: {
    primary: palette.forestGreen,
    secondary: palette.sageGreen,
    accent: palette.mintAccent,
    light: palette.sageLight,
    tint: palette.sageTint,
  },

  // ─── Text ────────────────────────────────────────────────────────────────
  text: {
    primary: palette.textPrimary,
    secondary: palette.textSecondary,
    tertiary: palette.textTertiary,
    inverse: palette.textInverse,
    accent: palette.forestGreen,
  },

  // ─── Border ──────────────────────────────────────────────────────────────
  border: {
    light: palette.warmBeige,
    medium: palette.sand,
    accent: palette.sageLight,
  },

  // ─── Functional ──────────────────────────────────────────────────────────
  status: {
    success: palette.success,
    warning: palette.warning,
    error: palette.error,
    info: palette.info,
  },

  // ─── Navigation ──────────────────────────────────────────────────────────
  navigation: {
    tabBar: palette.white,
    tabBarBorder: palette.warmBeige,
    tabActive: palette.forestGreen,
    tabInactive: palette.textTertiary,
    header: palette.cream,
    headerText: palette.textPrimary,
  },

  // ─── Overlay ─────────────────────────────────────────────────────────────
  overlay: {
    light: palette.overlayLight,
    medium: palette.overlayMedium,
    dark: palette.overlayDark,
  },
} as const;

export type ColorKey = keyof typeof colors;
