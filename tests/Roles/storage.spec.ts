// Admin FIXTURE login test
import { test, expect } from '../fixtures/TestLogin';

test('opens a new window', async ({ login }) => {
  // Using custom login fixture
 
 await login.goto('https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index');
 await expect(login.getByRole('heading', {name : 'Dashboard'})).toBeVisible();







});
// Admin Login Test StorageState check

//import {test, expect} from '@playwright/test';

/*test('checks the OrangeHRM login page title', async ({ page }) => {
  await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
  await page.waitForTimeout(5000);
 await expect(page).toHaveTitle('OrangeHRM');
});*/
