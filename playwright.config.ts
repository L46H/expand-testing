import { defineConfig, devices } from '@playwright/test';
import dotenv from 'dotenv';

// Load environment variables from the .env file into process.env.
dotenv.config();

const baseURL = process.env.BASE_URL;
if (!baseURL) {
  throw new Error('BASE_URL environment variable is required');
}

export default defineConfig({
  testDir: './tests',
  timeout: 30_000,

  expect: {
    timeout: 15_000
  },

  // Allow parallel execution of tests within the same file.
  fullyParallel: true,

  // Prevent accidental use of test.only() in CI.
  forbidOnly: !!process.env.CI,

  // Retry failed tests up to twice in CI, without retries locally.
  retries: process.env.CI ? 2 : 0,

  // Limit resource usage in CI by running tests sequentially.
  workers: process.env.CI ? 1 : undefined,

  // In CI, display test results in the console and generate an HTML report.
  // Locally, open the HTML report automatically only if tests fail.
  reporter: process.env.CI
    ? [['list'], ['html', { open: 'never' }]]
    : [['html', { open: 'on-failure' }]],

  use: {
    baseURL,

    // Record a trace on the first retry for debugging failed tests.
    trace: 'on-first-retry'
  },

  projects: [
    {
      name: 'ui',
      testDir: './tests/ui',
      use: {
        ...devices['Desktop Chrome']
      }
    },
    {
      name: 'api',
      testDir: './tests/api'
    }
  ]
});
