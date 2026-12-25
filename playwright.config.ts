import { defineConfig, devices } from '@playwright/test';
import { defineBddConfig } from 'playwright-bdd';
import 'dotenv/config';
import { STANDARD_USER_AUTH } from './web/fixtures/fixtures';

const bddTestDir = defineBddConfig({
  features: 'web/features/*.feature',
  steps: ['web/steps/*.steps.ts', 'web/fixtures/fixtures.ts'],
  featuresRoot: 'web/features',
  outputDir: '.features-gen',
  // @skip (dipakai untuk @clarification) otomatis di-generate sebagai test.skip.
});

export default defineConfig({
  timeout: 30_000,
  expect: { timeout: 10_000 },
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: 0,
  workers: process.env.CI ? 2 : undefined,
  reporter: [
    ['list'],
    ['html', { open: 'never' }],
    // S-B3: Allure (Categories + Environment). Generate: bash scripts/allure-report.sh
    [
      'allure-playwright',
      {
        resultsDir: process.env.ALLURE_RESULTS_DIR || 'allure-results',
        environmentInfo: {
          platform: 'web',
          device: 'Desktop Chrome (Playwright Chromium)',
          app: process.env.BASE_URL || 'https://www.saucedemo.com',
          commit: process.env.GITHUB_SHA || 'local',
          node: process.version,
        },
        // Urutan penting: kategori pertama yang cocok dipakai (pola = kategori triase di skill test-failure-triage).
        categories: [
          {
            name: 'Locator',
            messageRegex:
              '[\\s\\S]*(waiting for (getBy|locator)|strict mode violation|resolved to \\d+ elements)[\\s\\S]*',
          },
          {
            name: 'Environment',
            messageRegex:
              '[\\s\\S]*(ECONNREFUSED|ENOTFOUND|ETIMEDOUT|net::ERR_|Environment: |Received: 5\\d\\d)[\\s\\S]*',
          },
          { name: 'Data', messageRegex: '[\\s\\S]*(Received: 40[134]|Unknown checkout data)[\\s\\S]*' },
          { name: 'Timing', messageRegex: '[\\s\\S]*(Timeout \\d+ms exceeded|timed out)[\\s\\S]*' },
          { name: 'Bug aplikasi (assertion)', matchedStatuses: ['failed'] },
          { name: 'Test rusak (error non-assertion)', matchedStatuses: ['broken'] },
        ],
      },
    ],
  ],
  use: {
    baseURL: process.env.BASE_URL || 'https://www.saucedemo.com',
    testIdAttribute: 'data-test',
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
    video: 'off',
  },
  projects: [
    {
      name: 'setup',
      testDir: './web/setup',
      testMatch: /auth\.setup\.ts/,
      use: { ...devices['Desktop Chrome'] },
    },
    {
      // Golden suite (BDD). Default pakai sesi standard_user;
      // feature bertag @no-auth (login) jalan di context kosong via fixture.
      name: 'golden',
      testDir: bddTestDir,
      dependencies: ['setup'],
      use: { ...devices['Desktop Chrome'], storageState: STANDARD_USER_AUTH },
      // @visual hanya jalan dengan VISUAL=1 (baseline khusus macOS lokal, ROADMAP F1.5).
      grepInvert: process.env.VISUAL ? undefined : /@visual/,
      // Snapshot disimpan di luar .features-gen/ (di-gitignore) supaya baseline ikut di-commit.
      snapshotPathTemplate: 'web/__screenshots__/{testFilePath}/{arg}{-projectName}{-platform}{ext}',
    },
    {
      // API fungsional (roadmap A2). Restful Booker = server demo publik, hanya smoke.
      name: 'api',
      testDir: './api',
      testMatch: /.*\.api\.spec\.ts/,
      testIgnore: /.*\.contract\.api\.spec\.ts/,
      use: { baseURL: process.env.API_BASE_URL || 'https://restful-booker.herokuapp.com' },
    },
    {
      // Contract test (S-D2) terhadap Petstore publik: project & job CI sendiri, supaya outage
      // Petstore tidak memerahkan API fungsional Restful Booker.
      name: 'api-contract',
      testDir: './api',
      testMatch: /.*\.contract\.api\.spec\.ts/,
    },
  ],
});
