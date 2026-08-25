import apiClient from '../api/client';
import { endpoints } from '../api/endpoints';
import { normalizeError } from '../utils/errorUtils';
import type { ApiSuccessResponse, HealthData, AppError } from '../types';

type HealthResult =
  | { ok: true; data: HealthData; message: string }
  | { ok: false; error: AppError };

/**
 * Check the backend API health endpoint.
 *
 * Returns a discriminated union — callers check `result.ok` to branch.
 *
 * Usage:
 *   const result = await healthService.check();
 *   if (result.ok) {
 *     console.log(result.data.status);
 *   } else {
 *     console.error(result.error.message);
 *   }
 */
async function check(): Promise<HealthResult> {
  try {
    const response = await apiClient.get<ApiSuccessResponse<HealthData>>(
      endpoints.health,
    );
    const body = response.data;

    if (!body.success || !body.data) {
      return {
        ok: false,
        error: { message: body.message ?? 'Health check failed', code: 'API_ERROR' },
      };
    }

    return { ok: true, data: body.data, message: body.message };
  } catch (err) {
    return { ok: false, error: normalizeError(err) };
  }
}

export const healthService = { check };
