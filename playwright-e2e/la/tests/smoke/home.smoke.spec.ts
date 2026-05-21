import { test, expect } from '../../fixtures';

test.describe('Home page smoke tests', () => {
  test('should load the home page', async ({ homePage }) => {
    await test.step('wait for page ready state', async () => {
      await homePage.waitForLoad();
    });

    await test.step('verify homepage logo', async () => {
      await expect(homePage.homepageLogoLocator()).toBeVisible();
    });
  });
});