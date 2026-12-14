
//MULTIPLE WINDOWS/TABS

import { test, expect } from '@playwright/test';

test('opens a new window', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/windows');

  const [newPage] = await Promise.all([
    page.waitForEvent('popup'),
    page.getByText('Click here').click(),
  ]);

  await newPage.waitForLoadState();
  await expect(newPage).toHaveTitle('New Window');
});