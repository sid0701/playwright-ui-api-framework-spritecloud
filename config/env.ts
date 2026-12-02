import dotenv from 'dotenv';
import path from 'path';

/**
 * Loads environment settings once, for the whole framework.
 *
 * - Locally: values come from `.env` (or `.env.<TEST_ENV>`, e.g. `.env.staging`).
 * - In CI: values come from GitHub Actions secrets/variables. dotenv never
 *   overrides variables that already exist, so CI values always win.
 */
const testEnv = process.env.TEST_ENV;
dotenv.config({
  path: path.resolve(process.cwd(), testEnv ? `.env.${testEnv}` : '.env'),
});

/** Fail fast with a clear message instead of a vague error deep inside a test. */
function required(name: string): string {
  const value = process.env[name];
  if (!value) {
    throw new Error(
      `Missing environment variable "${name}". Copy .env.example to .env and fill it in.`,
    );
  }
  return value;
}

export const env = {
  ui: {
    baseUrl: required('UI_BASE_URL'),
    standardUser: required('UI_STANDARD_USER'),
    lockedOutUser: required('UI_LOCKED_OUT_USER'),
    password: required('UI_PASSWORD'),
  },
  api: {
    baseUrl: required('API_BASE_URL'),
    username: required('API_USERNAME'),
    password: required('API_PASSWORD'),
  },
} as const;
