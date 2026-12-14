//Manager Login Setup
/*import { test , expect } from '@playwright/test';

test('Login As Manager', async ({ page }) => {
    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
    await page.getByRole('textbox', { name: 'Username' }).fill('manager');
    await page.getByRole('textbox', { name: 'Password' }).fill('manager1234');
    await page.getByRole('button', { name: 'Login' }).click();
    await expect(page).toHaveURL('https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index');
    await page.context().storageState({path : 'Users/.auth/Manager.json'});
});*/