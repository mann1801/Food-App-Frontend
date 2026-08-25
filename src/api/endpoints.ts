/**
 * API endpoint constants.
 *
 * All endpoint paths are defined here — never hard-coded in services or components.
 * Paths are relative to the API base URL.
 */

const V1 = '/api/v1';

export const endpoints = {
  health: `${V1}/health`,

  // Phase 1+ endpoints (defined here now, implemented later)
  // auth: {
  //   signIn: `${V1}/auth/sign-in`,
  //   signUp: `${V1}/auth/sign-up`,
  //   signOut: `${V1}/auth/sign-out`,
  //   refresh: `${V1}/auth/refresh`,
  // },
  // products: {
  //   list: `${V1}/products`,
  //   detail: (id: string) => `${V1}/products/${id}`,
  //   search: `${V1}/products/search`,
  //   barcode: (code: string) => `${V1}/products/barcode/${code}`,
  // },
  // scans: {
  //   list: `${V1}/scans`,
  //   create: `${V1}/scans`,
  //   detail: (id: string) => `${V1}/scans/${id}`,
  // },
} as const;
