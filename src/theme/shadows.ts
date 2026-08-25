// Shadow tokens — cross-platform (iOS shadow props + Android elevation)

/**
 * Shadow tokens for the Food AI application.
 *
 * React Native requires separate handling for iOS (shadow* props)
 * and Android (elevation prop). Each token provides both.
 */

export interface ShadowStyle {
  // iOS
  shadowColor: string;
  shadowOffset: { width: number; height: number };
  shadowOpacity: number;
  shadowRadius: number;
  // Android
  elevation: number;
}

/** Warm dark green shadow to match the app's green palette */
const SHADOW_COLOR = '#1A3D2B';

export const shadows: Record<string, ShadowStyle> = {
  /** No shadow */
  none: {
    shadowColor: SHADOW_COLOR,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0,
    shadowRadius: 0,
    elevation: 0,
  },
  /** Subtle — for input fields and tags */
  xs: {
    shadowColor: SHADOW_COLOR,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 2,
    elevation: 1,
  },
  /** Soft — default card shadow */
  sm: {
    shadowColor: SHADOW_COLOR,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 6,
    elevation: 2,
  },
  /** Medium — prominent cards, modals */
  md: {
    shadowColor: SHADOW_COLOR,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.10,
    shadowRadius: 12,
    elevation: 4,
  },
  /** Large — bottom sheets, FABs */
  lg: {
    shadowColor: SHADOW_COLOR,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.14,
    shadowRadius: 20,
    elevation: 8,
  },
  /** Extra large — overlay panels */
  xl: {
    shadowColor: SHADOW_COLOR,
    shadowOffset: { width: 0, height: 16 },
    shadowOpacity: 0.18,
    shadowRadius: 32,
    elevation: 16,
  },
} as const;

export type ShadowKey = keyof typeof shadows;
