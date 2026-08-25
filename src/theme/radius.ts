/**
 * Border radius tokens for the Food AI application.
 *
 * The design language favors generously rounded cards (12–16px)
 * with fully rounded pill shapes for buttons and tags.
 */

export const radius = {
  /** 0px — no rounding */
  none: 0,
  /** 4px — subtle rounding for inputs */
  sm: 4,
  /** 8px — standard rounding for chips/badges */
  md: 8,
  /** 12px — card corners */
  lg: 12,
  /** 16px — large card corners */
  xl: 16,
  /** 24px — feature cards, bottom sheets */
  '2xl': 24,
  /** 9999px — fully rounded pills */
  full: 9999,
} as const;

export type RadiusKey = keyof typeof radius;
