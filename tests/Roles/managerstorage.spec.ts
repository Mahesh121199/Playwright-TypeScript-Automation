import {test, expect} from '@playwright/test';

test('opens a new window', async ({ page }) => {
  await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
  await page.waitForTimeout(5000);
 await expect(page).toHaveTitle('OrangeHRM');
 //await expect(page.getByRole('heading', { name: 'Login' })).toBeVisible();
 //console.log('Invalid credentials error message is visible');
 await expect(page.getByRole('heading', {name : 'Dashboard'})).toBeVisible();
 console.log('Priya Testerson is visible');
 await page.waitForTimeout(5000);
});
  
