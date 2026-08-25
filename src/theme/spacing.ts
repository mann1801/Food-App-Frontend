/**
 * Spacing system for the Food AI application.
 *
 * Based on an 8pt grid. All spacing values are multiples of 4px.
 * Components should use these tokens instead of hard-coded values.
 */

export const spacing = {
  /** 0px */
  none: 0,
  /** 2px — hairline */
  px: 2,
  /** 4px — micro */
  '0.5': 4,
  /** 8px — tight */
  '1': 8,
  /** 12px — small */
  '1.5': 12,
  /** 16px — base unit */
  '2': 16,
  /** 20px */
  '2.5': 20,
  /** 24px — medium */
  '3': 24,
  /** 32px — comfortable */
  '4': 32,
  /** 40px — generous */
  '5': 40,
  /** 48px */
  '6': 48,
  /** 56px */
  '7': 56,
  /** 64px — large */
  '8': 64,
  /** 80px */
  '10': 80,
  /** 96px */
  '12': 96,
  /** 128px */
  '16': 128,
} as const;

/**
 * Semantic spacing aliases.
 * Use these in components for intent-based spacing.
 */
export const space = {
  // ─── Screen ─────────────────────────────────────────────────────────────
  /** Horizontal padding for screen edges */
  screenHorizontal: spacing['2'],
  /** Vertical padding for screen content */
  screenVertical: spacing['3'],

  // ─── Card ────────────────────────────────────────────────────────────────
  cardPadding: spacing['2'],
  cardPaddingLarge: spacing['3'],
  cardGap: spacing['1.5'],

  // ─── Section ─────────────────────────────────────────────────────────────
  sectionGap: spacing['4'],
  sectionHeaderGap: spacing['1.5'],

  // ─── List ────────────────────────────────────────────────────────────────
  listItemGap: spacing['1'],
  listItemPadding: spacing['1.5'],

  // ─── Button ──────────────────────────────────────────────────────────────
  buttonPaddingVertical: spacing['1.5'],
  buttonPaddingHorizontal: spacing['3'],
  buttonPaddingVerticalSm: spacing['1'],
  buttonPaddingHorizontalSm: spacing['2'],

  // ─── Form ────────────────────────────────────────────────────────────────
  inputPaddingVertical: spacing['1.5'],
  inputPaddingHorizontal: spacing['2'],
  inputGap: spacing['1.5'],

  // ─── Icon ────────────────────────────────────────────────────────────────
  iconGap: spacing['1'],
} as const;

export type SpacingKey = keyof typeof spacing;
