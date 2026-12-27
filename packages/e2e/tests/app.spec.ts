import { environmentSchema } from '@repo/client-types/env-schema';
import { expect, test } from '../fixtures/app-target';
import { BUILD_ENV } from '../lib/build-env';
import { AppPage } from '../pages/app.page';
import { ShowcasePage } from '../pages/showcase.page'; // demo: the showcase feature

test.describe('app smoke', () => {
  // @smoke: CI runs only this test on the dev servers.
  test(
    'loads the home page and other pages with no console errors',
    { tag: '@smoke' },
    async ({ page, appTarget }) => {
      const appPage = new AppPage(page);
      const consoleErrors = appPage.trackConsoleErrors();

      const response = await appPage.goto();
      expect(response?.status()).toBeLessThan(500);
      appPage.expectOnOrigin(appTarget.url);
      await appPage.expectRegisteredRegionsVisible();

      await appPage.openSettingsByLink();
      await expect(appPage.settingsPage).toBeVisible();
      expect(new URL(page.url()).pathname).toBe('/settings');

      // demo: the showcase feature
      {
        const showcase = new ShowcasePage(page);
        const deepLink = await showcase.gotoAssetImports();
        expect(deepLink?.status()).toBeLessThan(500);
        await showcase.expectAssetsLoaded();
      }

      expect(consoleErrors).toEqual([]);
    },
  );

  test('opens the architecture page from the Docs link in the menu', async ({
    page,
  }) => {
    const appPage = new AppPage(page);
    await appPage.goto();

    await appPage.openDocsByLink();

    await expect(
      appPage.architecturePage.getByRole('heading', { level: 1 }),
    ).toBeVisible();
    expect(new URL(page.url()).pathname).toBe('/docs/architecture');
  });

  test('shows the APP_REACT_TITLE of the build in the header', async ({
    page,
  }) => {
    const title = BUILD_ENV.APP_REACT_TITLE ?? '';
    // Every header contains an empty text, so with an empty title the last
    // check would always pass.
    expect(title, 'APP_REACT_TITLE').not.toBe('');
    const appPage = new AppPage(page);
    await appPage.goto();

    await expect(appPage.header).toContainText(title);
  });

  test('shows the build version, environment and bundler in the footer', async ({
    page,
  }) => {
    const appPage = new AppPage(page);
    await appPage.goto();

    // Format, not exact values: a TARGET_URL preview may be built from another
    // .env.
    const environments = environmentSchema.shape.BUILD_ENVIRONMENT.options;
    await expect(appPage.footer).toContainText(
      new RegExp(
        String.raw`v\d+\.\d+\.\d+\S* · (${environments.join('|')}) · web-\w+`,
      ),
    );
  });
});
