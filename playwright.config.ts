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
  reporter: [['list'], ['html', { open: 'never' }]],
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
    },
    {
      // API fungsional (roadmap A2). Restful Booker = server demo publik, hanya smoke.
      name: 'api',
      testDir: './api',
      testMatch: /.*\.api\.spec\.ts/,
      use: { baseURL: process.env.API_BASE_URL || 'https://restful-booker.herokuapp.com' },
    },
  ],
});
