import { test, expect } from '@playwright/test';

test('verifies Admin dashboard storage state', async ({ page }) => {
  await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index');
  await expect(page.getByRole('heading', { name: 'Dashboard' })).toBeVisible();







});
// Admin Login Test StorageState check

//import {test, expect} from '@playwright/test';

/*test('checks the OrangeHRM login page title', async ({ page }) => {
  await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
  await page.waitForTimeout(5000);
 await expect(page).toHaveTitle('OrangeHRM');
});*/
