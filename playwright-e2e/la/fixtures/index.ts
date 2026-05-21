import { test as base, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';

export const test = base.extend<{ homePage: HomePage; _autoNavigate: void }>({
  homePage: async ({ page }, use) => {
    await use(new HomePage(page));
  },

  _autoNavigate: [
    async ({ page }, use) => {
      await page.goto('/');
      await use();
    },
    { auto: true }
  ]
});

export { expect };