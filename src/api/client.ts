import axios, { type AxiosInstance, type AxiosResponse, type InternalAxiosRequestConfig } from 'axios';
import { API_URL } from '../config/env';
import { API_TIMEOUT_MS } from '../constants';

/**
 * Centralized Axios API client.
 *
 * All HTTP calls in the application go through this instance.
 * Never import axios directly in services — always use this client.
 *
 * Configuration:
 * - baseURL from environment config
 * - 15 second timeout
 * - JSON content type
 * - Request/response interceptors for auth and error handling
 */
const apiClient: AxiosInstance = axios.create({
  baseURL: API_URL,
  timeout: API_TIMEOUT_MS,
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
});

// ─── Request Interceptor ──────────────────────────────────────────────────────
// Attach auth token to every request once auth is implemented.

apiClient.interceptors.request.use(
  (config: InternalAxiosRequestConfig): InternalAxiosRequestConfig => {
    // Phase 1+: Retrieve and attach auth token
    // const token = await AsyncStorage.getItem(STORAGE_KEYS.authToken);
    // if (token) {
    //   config.headers.Authorization = `Bearer ${token}`;
    // }
    return config;
  },
  (error: unknown) => {
    return Promise.reject(error);
  },
);

// ─── Response Interceptor ─────────────────────────────────────────────────────
// Handle token expiry, normalize 401 responses, etc.

apiClient.interceptors.response.use(
  (response: AxiosResponse): AxiosResponse => {
    return response;
  },
  (error: unknown) => {
    // Phase 1+: Handle 401 → trigger token refresh or sign-out
    // if (axios.isAxiosError(error) && error.response?.status === 401) {
    //   signOut();
    // }
    return Promise.reject(error);
  },
);

export default apiClient;
