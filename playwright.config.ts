import 'dotenv/config';
import { defineConfig, devices } from '@playwright/test';

const isCI = process.env.CI === 'true' || process.env.CI === '1';

/**
 * Read environment variables from file.
 * https://github.com/motdotla/dotenv
 */
// import dotenv from 'dotenv';
// import path from 'path';
// dotenv.config({ path: path.resolve(__dirname, '.env') });

/**
 * See https://playwright.dev/docs/test-configuration.
 */
export default defineConfig({
  


  testDir: './tests',
  testMatch: '**/*.spec.ts',
  fullyParallel: true,
  forbidOnly: isCI,
  retries: isCI ? 2 : 0,
  workers: isCI ? 2 : undefined,
  timeout: 30_000,
  expect: {
    timeout: 5_000,
  },
  reporter: 
    //isCI
   // ? [['github'], ['html', { outputFolder: 'playwright-report', open: 'never' }]]
   // : [['list'], ['html', { outputFolder: 'playwright-report', open: 'never' }]],
[
  ['list'],
  ['html', { outputFolder: 'playwright-report', open: 'never' }],
  ['junit', { outputFile: 'results.xml' }],
],

    
  outputDir: 'test-results',
  use: {
    baseURL: process.env.BASE_URL ?? 'https://www.saucedemo.com',
    actionTimeout: 10_000,
    navigationTimeout: 15_000,
    screenshot: 'only-on-failure',
    trace: 'retain-on-failure',
    video: 'retain-on-failure',
  },
 
 

  /* Configure projects for major browsers */
  projects: [
     // Project 1: Login setup
   // ADMIN SETUP
        {
            name: 'admin-setup',
            testMatch: /admin\.setup\.ts/
        },

        // MANAGER SETUP
        {
            name: 'manager-setup',
            testMatch: /manager\.setup\.ts/
        },

  // Project 2: Only storage.spec.ts uses setup
  {
   name: 'Admin', 

    testMatch: 'storage.spec.ts',
    testIgnore: 'admin.setup.ts', 
    dependencies: ['admin-setup'],
    use: {
      ...devices['Desktop Chrome'],
      headless: isCI ? true : false,
      storageState: 'Users/.auth/Admin.json',
      
    },

    
  },
{
   name: 'Manager', 

   testMatch: 'managerstorage.spec.ts',
    testIgnore: 'manager.setup.ts', 
    dependencies: ['manager-setup'],
    use: {
      ...devices['Desktop Chrome'],
      headless: isCI ? true : false,
      storageState: 'Users/.auth/Manager.json',
      
    }
}, 
 {
    
     name: 'chromium',
     testIgnore: ['admin.setup.ts', 'storage.spec.ts', 'managerstorage.spec.ts', 'manager.setup.ts'],
     use: {
       ...devices['Desktop Chrome'],
       headless: isCI ? true : false,
       launchOptions: { slowMo: isCI ? 0 : 2000 },
     },


    },

    /*{
      name: 'firefox',
      use: { ...devices['Desktop Firefox'] },
    },

    {
      name: 'webkit',
      use: { ...devices['Desktop Safari'] },
    },
*/
    /* Test against mobile viewports. */
    // {
    //   name: 'Mobile Chrome',
    //   use: { ...devices['Pixel 5'] },
    // },
    // {
    //   name: 'Mobile Safari',
    //   use: { ...devices['iPhone 12'] },
    // },

    /* Test against branded browsers. */
    // {
    //   name: 'Microsoft Edge',
    //   use: { ...devices['Desktop Edge'], channel: 'msedge' },
    // },
    // {
    //   name: 'Google Chrome',
    //   use: { ...devices['Desktop Chrome'], channel: 'chrome' },
    // },
  ],

  /* Run your local dev server before starting the tests */
  // webServer: {
  //   command: 'npm run start',
  //   url: 'http://localhost:3000',
  //   reuseExistingServer: !process.env.CI,
  // },
});
