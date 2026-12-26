import js from '@eslint/js';
import tseslint from 'typescript-eslint';
import playwright from 'eslint-plugin-playwright';
import globals from 'globals';

// Disesuaikan dari kit ke struktur repo ini (lihat Peta path di docs/GAP.md).
export default tseslint.config(
  {
    ignores: [
      '**/node_modules/**',
      '**/playwright-report/**',
      '**/test-results/**',
      '**/allure-*/**',
      '.features-gen/**',
      'playwright/.auth/**',
      'perf/reports/**',
      'reports/**',
    ],
  },
  js.configs.recommended,
  ...tseslint.configs.recommended,
  {
    // Web (BDD): page object, steps, fixtures, setup
    files: ['web/**/*.ts', 'api/**/*.ts'],
    ...playwright.configs['flat/recommended'],
    // playwright-bdd: Given/When/Then = blok test (assertion wajib di Then, lihat CLAUDE.md)
    settings: { playwright: { globalAliases: { test: ['Given', 'When', 'Then'] } } },
    rules: {
      ...playwright.configs['flat/recommended'].rules,
      'playwright/no-wait-for-timeout': 'error',
      'playwright/expect-expect': [
        'warn',
        { assertFunctionPatterns: ['^expect', '\\.expect[A-Z]\\w*$', 'storageState$'] },
      ],
      'playwright/no-skipped-test': 'warn',
    },
  },
  {
    // Given/When sengaja tanpa assertion; assertion ada di step Then (konvensi BDD repo ini)
    files: ['web/steps/**/*.ts'],
    rules: { 'playwright/expect-expect': 'off' },
  },
  {
    // Native: WebdriverIO + Mocha
    files: ['mobile/**/*.ts'],
    languageOptions: {
      globals: {
        ...globals.mocha,
        ...globals.node,
        driver: 'readonly',
        browser: 'readonly',
        $: 'readonly',
        $$: 'readonly',
        expect: 'readonly',
      },
    },
    rules: {
      'no-restricted-syntax': [
        'error',
        {
          selector: "CallExpression[callee.property.name='pause']",
          message: 'Jangan pakai pause(); pakai waitForDisplayed / waitUntil.',
        },
      ],
    },
  },
  {
    // k6
    files: ['perf/**/*.js'],
    languageOptions: {
      globals: { __ENV: 'readonly', __VU: 'readonly', __ITER: 'readonly', open: 'readonly' },
    },
  },
);
