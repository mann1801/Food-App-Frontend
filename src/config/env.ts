/**
 * Environment configuration for the React Native application.
 *
 * Environment values are injected at build time via babel-plugin-dotenv
 * (react-native-dotenv). They are read from .env files.
 *
 * Never access process.env directly in React Native code.
 * Always go through this module.
 */

// @ts-ignore — react-native-dotenv provides these at build time
import { API_BASE_URL, ENVIRONMENT } from '@env';

export type AppEnvironment = 'development' | 'staging' | 'production';

/**
 * The base URL of the Food AI backend API.
 *
 * - Android emulator: http://10.0.2.2:3000 (10.0.2.2 routes to host machine)
 * - iOS simulator: http://localhost:3000
 * - Physical device: your machine's local IP, e.g. http://192.168.1.x:3000
 */
export const API_URL: string = API_BASE_URL ?? 'http://10.0.2.2:3000';

export const CURRENT_ENVIRONMENT: AppEnvironment =
  (ENVIRONMENT as AppEnvironment) ?? 'development';

export const isDevelopment = CURRENT_ENVIRONMENT === 'development';
export const isProduction = CURRENT_ENVIRONMENT === 'production';
