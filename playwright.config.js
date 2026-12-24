// @ts-check
import { defineConfig, devices } from '@playwright/test';

/**
 * @see https://playwright.dev/docs/test-configuration
 */
export default defineConfig({
  testDir: './e2e',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: 'html',

  /* Global test timeout */
  timeout: 90000,

  /* Global timeout for expect() assertions */
  expect: {
    timeout: 30000,
  },

  use: {
    /* Take screenshot for every test */
    screenshot: 'on',

    /* Keep trace when test fails */
    trace: 'retain-on-failure',

    /* Run with a visible browser */
    headless: false,

    /* Slow down every Playwright operation by 2 seconds */
    launchOptions: {
      slowMo: 2000,
    },
  },

  /* Chromium only for now */
  projects: [
    {
      name: 'chromium',
      use: {
        ...devices['Desktop Chrome'],
      },
    },
  ],
});