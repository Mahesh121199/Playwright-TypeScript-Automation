import { test, expect } from '@playwright/test';


test('has title', async ({ page }) => {
  await page.goto('https://playwright.dev/', { waitUntil: 'commit' });

  let title:string = await page.title();
  console.log("Title :", title);
  // Expect a title "to contain" a substring.
  await expect(page).toHaveTitle(/Playwright/);
});