import { test as base, expect } from '@playwright/test';
import { SauceDemoPage } from '../pages/saucedemo-page';

type TestFixtures = {
  sauceDemoPage: SauceDemoPage;
};

export const test = base.extend<TestFixtures>({
  sauceDemoPage: async ({ page }, use) => {
    await use(new SauceDemoPage(page));
  },
});

export { expect };