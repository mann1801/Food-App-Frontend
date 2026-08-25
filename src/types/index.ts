/**
 * Shared TypeScript types and interfaces for the Food AI mobile application.
 */

// ─── API Response Envelopes ───────────────────────────────────────────────────

export interface ApiSuccessResponse<T = unknown> {
  success: true;
  message: string;
  data?: T;
  meta?: ApiMeta;
}

export interface ApiErrorResponse {
  success: false;
  message: string;
  error: ApiError;
}

export type ApiResponse<T = unknown> = ApiSuccessResponse<T> | ApiErrorResponse;

export interface ApiError {
  code: string;
  details?: Record<string, unknown>;
}

export interface ApiMeta {
  page?: number;
  limit?: number;
  total?: number;
  totalPages?: number;
}

// ─── App-level ────────────────────────────────────────────────────────────────

export interface AppError {
  message: string;
  code?: string;
  statusCode?: number;
}

// ─── Health ───────────────────────────────────────────────────────────────────

export interface HealthData {
  status: string;
  environment: string;
  timestamp: string;
  uptime: number;
}

// ─── Navigation ───────────────────────────────────────────────────────────────

export type RootStackParamList = {
  Home: undefined;
  // Phase 1+ screens will be added here:
  // ProductDetail: { productId: string };
  // ScanResult: { barcode: string };
  // Profile: undefined;
};
