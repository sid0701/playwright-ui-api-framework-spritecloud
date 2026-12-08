// ESLint flat config: TypeScript + Playwright rules, formatting left to Prettier.
import { defineConfig } from 'eslint/config';
import js from '@eslint/js';
import tseslint from 'typescript-eslint';
import playwright from 'eslint-plugin-playwright';
import prettier from 'eslint-config-prettier';

export default defineConfig(
  // Generated output is never linted
  {
    ignores: ['node_modules/', 'playwright-report/', 'test-results/', 'blob-report/'],
  },

  js.configs.recommended,
  tseslint.configs.recommended,

  // Type-aware rules for all TypeScript files (pages, flows, api, tests, config)
  {
    files: ['**/*.ts'],
    languageOptions: {
      parserOptions: {
        projectService: true,
        tsconfigRootDir: import.meta.dirname,
      },
    },
    rules: {
      // A promise that is not awaited: the classic cause of flaky Playwright tests
      '@typescript-eslint/no-floating-promises': 'error',
      // Imports used only as types must say `type`, so they are always erased
      '@typescript-eslint/consistent-type-imports': [
        'error',
        { prefer: 'type-imports', fixStyle: 'inline-type-imports' },
      ],
      '@typescript-eslint/explicit-function-return-type': 'error',
    },
  },

  // Playwright-specific rules for spec files
  {
    ...playwright.configs['flat/recommended'],
    files: ['tests/**/*.ts'],
    rules: {
      ...playwright.configs['flat/recommended'].rules,
      'playwright/no-wait-for-timeout': 'error', // no hard waits
      'playwright/no-focused-test': 'error', // no leftover test.only
    },
  },

  // Must stay last: turns off rules that would clash with Prettier
  prettier,
  { rules: { curly: ['error', 'all'] } },
);
