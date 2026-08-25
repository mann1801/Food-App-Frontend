import type { AxiosError } from 'axios';
import type { AppError } from '../types';

/**
 * Normalize any error — network error, Axios error, or unknown — into
 * a consistent AppError shape.
 *
 * Screens should call this on caught errors instead of inspecting raw errors.
 */
export function normalizeError(error: unknown): AppError {
  // Axios error with a response from the server
  if (isAxiosError(error)) {
    if (error.response) {
      const data = error.response.data as { message?: string; error?: { code?: string } };
      return {
        message: data?.message ?? 'Request failed',
        code: data?.error?.code ?? 'API_ERROR',
        statusCode: error.response.status,
      };
    }

    // Network error (no response received)
    if (error.request) {
      return {
        message: 'Network error — check your connection',
        code: 'NETWORK_ERROR',
      };
    }

    // Axios config error
    return {
      message: error.message ?? 'Request configuration error',
      code: 'REQUEST_ERROR',
    };
  }

  // Standard JS Error
  if (error instanceof Error) {
    return {
      message: error.message,
      code: 'UNKNOWN_ERROR',
    };
  }

  return {
    message: 'An unexpected error occurred',
    code: 'UNKNOWN_ERROR',
  };
}

/**
 * Type guard for Axios errors.
 */
function isAxiosError(error: unknown): error is AxiosError {
  return (
    typeof error === 'object' &&
    error !== null &&
    'isAxiosError' in error &&
    (error as AxiosError).isAxiosError === true
  );
}

/**
 * Returns a user-friendly message for common error codes.
 */
export function getErrorMessage(code: string): string {
  const messages: Record<string, string> = {
    NETWORK_ERROR: 'No internet connection. Please check your network.',
    UNAUTHORIZED: 'Please sign in to continue.',
    FORBIDDEN: "You don't have permission to do that.",
    NOT_FOUND: 'The requested resource was not found.',
    INTERNAL_SERVER_ERROR: 'Something went wrong on our end. Please try again.',
  };

  return messages[code] ?? 'Something went wrong. Please try again.';
}
