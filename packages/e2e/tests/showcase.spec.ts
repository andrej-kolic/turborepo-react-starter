// demo: the showcase feature, whole file
import { expect, test } from '../fixtures/app-target';
import { AppPage } from '../pages/app.page';
import { ShowcasePage } from '../pages/showcase.page';

test.describe('showcase', () => {
  test('opens the first component page from the home page and the others from the menu', async ({
    page,
  }) => {
    const showcase = new ShowcasePage(page);
    await page.goto('/');

    await showcase.openShowcaseFromHome();
    await expect(showcase.resourceCards).toBeVisible();
    expect(new URL(page.url()).pathname).toBe('/showcase/asset-imports');

    // /showcase redirects, so Back must skip it
    await page.goBack();
    await expect(showcase.homePage).toBeVisible();
    await showcase.openShowcaseFromHome();

    await showcase.openFromMenu('Scroller');
    await expect(showcase.scroller).toBeVisible();
    expect(new URL(page.url()).pathname).toBe('/showcase/scroller');

    await showcase.openFromMenu('Errors');
    await expect(showcase.errorDemos).toBeVisible();
    expect(new URL(page.url()).pathname).toBe('/showcase/errors');
  });

  test('shows the route error screen on a page error and recovers on Try again', async ({
    page,
  }) => {
    const app = new AppPage(page);
    const showcase = new ShowcasePage(page);
    await showcase.gotoErrors();

    await showcase.throwRouteError();
    await expect(app.routeError).toContainText('Something went wrong');
    await expect(showcase.errorDemos).toBeHidden();
    // the layout around the page stays
    await expect(app.header).toBeVisible();
    await expect(app.appError).toBeHidden();

    await app.tryAgain();
    await expect(app.routeError).toBeHidden();
    await expect(showcase.errorDemos).toBeVisible();
  });

  test('shows the app error screen on an error outside the router and recovers on Try again', async ({
    page,
  }) => {
    const app = new AppPage(page);
    const showcase = new ShowcasePage(page);
    await showcase.gotoErrors();

    await showcase.throwAppError();
    await expect(app.appError).toContainText('Something went wrong');
    // the whole app is replaced, layout included
    await expect(app.header).toBeHidden();

    await app.tryAgain();
    await expect(app.appError).toBeHidden();
    await expect(showcase.errorDemos).toBeVisible();
  });
});
