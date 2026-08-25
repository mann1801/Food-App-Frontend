/**
 * Application-wide constants.
 * Add values here when they need to be referenced in multiple places.
 */

export const APP_NAME = 'Food AI';
export const APP_VERSION = '1.0.0';

// ─── API ──────────────────────────────────────────────────────────────────────

export const API_TIMEOUT_MS = 15_000;
export const API_VERSION = 'v1';

// ─── Pagination ───────────────────────────────────────────────────────────────

export const DEFAULT_PAGE_SIZE = 20;
export const MAX_PAGE_SIZE = 100;

// ─── Animation ───────────────────────────────────────────────────────────────

export const ANIMATION_DURATION_FAST = 150;
export const ANIMATION_DURATION_BASE = 250;
export const ANIMATION_DURATION_SLOW = 400;

// ─── Storage Keys ─────────────────────────────────────────────────────────────

export const STORAGE_KEYS = {
  authToken: '@food_ai/auth_token',
  user: '@food_ai/user',
  theme: '@food_ai/theme',
} as const;
