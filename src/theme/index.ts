/**
 * Theme index — re-exports all design tokens.
 *
 * Usage in components:
 *   import { colors, spacing, radius, shadows, textStyles } from '../theme';
 */

export { colors, palette } from './colors';
export type { ColorKey } from './colors';

export {
  fontSize,
  fontWeight,
  lineHeight,
  letterSpacing,
  textStyles,
} from './typography';
export type { TextStyleKey } from './typography';

export { spacing, space } from './spacing';
export type { SpacingKey } from './spacing';

export { radius } from './radius';
export type { RadiusKey } from './radius';

export { shadows } from './shadows';
export type { ShadowStyle, ShadowKey } from './shadows';

/**
 * Full theme object — useful when passing the entire theme via context.
 */
import { colors, palette } from './colors';
import { fontSize, fontWeight, lineHeight, letterSpacing, textStyles } from './typography';
import { spacing, space } from './spacing';
import { radius } from './radius';
import { shadows } from './shadows';

export const theme = {
  colors,
  palette,
  fontSize,
  fontWeight,
  lineHeight,
  letterSpacing,
  textStyles,
  spacing,
  space,
  radius,
  shadows,
} as const;

export type Theme = typeof theme;
