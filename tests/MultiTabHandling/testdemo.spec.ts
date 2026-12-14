import { expect, test } from '../fixtures/test';
//import { env } from 'node:process';

test('standard user can log in and view inventory', async ({ page, sauceDemoPage }) => {
  await sauceDemoPage.open();
  await expect(page).toHaveTitle('Swag Labs');
  await expect(page).toHaveURL(/\/$/);
  await expect(sauceDemoPage.usernameInput).toBeVisible();
  await expect(sauceDemoPage.usernameInput).toBeEnabled();
  await expect(sauceDemoPage.passwordInput).toBeVisible();
  await expect(sauceDemoPage.passwordInput).toBeEnabled();
  await expect(sauceDemoPage.loginButton).toBeVisible();
  await expect(sauceDemoPage.loginButton).toBeEnabled();

//Differnt ways to import env variable in playwright test file
  /*await sauceDemoPage.login(
    env.SAUCE_USERNAME ?? 'standard_user',
    env.SAUCE_PASSWORD ?? 'secret_sauce',
    */
  await sauceDemoPage.login('standard_user','secret_sauce');
  await expect(page).toHaveURL(/\/inventory\.html$/);
  await page.waitForTimeout(5000);

  await expect(sauceDemoPage.logo).toHaveText('Swag Labs');
  await expect(sauceDemoPage.bannerBrand).toBeVisible();
  await expect(sauceDemoPage.inventoryItemNames).toHaveCount(6);

  const itemNames = await sauceDemoPage.getInventoryItemNames();
  expect(itemNames[1]).toBe('Sauce Labs Bike Light');
  console.log('Inventory Item Names:', itemNames[1]);
});
