import { test as base, expect, type Page } from '@playwright/test';

export const test = base.extend<{ login: Page }>({
  login: async ({ page }, use) => {

     // Setup: Login
    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
    await page.getByRole('textbox', { name: 'Username' }).fill('Admin');
    await page.getByRole('textbox', { name: 'Password' }).fill('admin123');
    await page.getByRole('button', { name: 'Login' }).click();

    // Provide logged-in page to test
        await use(page);

        // Teardown
        console.log('Login fixture completed');

    }
  
});
export { expect };