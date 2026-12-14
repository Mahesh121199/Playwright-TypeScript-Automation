
//MULTIPLE WINDOWS/TABS

import { test, expect } from '@playwright/test';

test('opens a new window', async ({ page }) => {
await page.goto('https://the-internet.herokuapp.com/windows');
await page.getByText('Click here').click();
const newPage = page.waitForEvent('popup');
page.waitForEvent('popup');
const newPage1 = await newPage;
await newPage1.waitForLoadState();
console.log(await page.title());
await expect(newPage1).toHaveTitle('New Window');
/*
  const newPage = await Promise.all([
    page.waitForEvent('popup'),
    page.getByRole('link', { name: 'Click here' }).click(),
  ]);

  await newPage.waitForLoadState();

  await expect(newPage).toHaveTitle('New Window');
  await expect(newPage.getByRole('heading', { name: 'New Window' })).toBeVisible();
});

test('opens a new window and verifies its title', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/windows');

  const [newPage] = await Promise.all([
    page.waitForEvent('popup'),
    page.getByRole('link', { name: 'Click here' }).click(),
  ]);

  await newPage.waitForLoadState();
  const title = await newPage.title();

  expect(title).toBe('New Window');
  */
});