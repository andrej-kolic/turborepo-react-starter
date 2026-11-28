import React from 'react';
import { fireEvent, render, screen, within } from '@testing-library/react';
import { createMemoryHistory, RouterProvider } from '@tanstack/react-router';
import { AppErrorBoundary } from '../components/AppErrorBoundary';
import { createAppRouter } from '../router';

function renderAt(path: string) {
  const router = createAppRouter(
    createMemoryHistory({ initialEntries: [path] }),
  );
  // as in WebApp, so a test can tell the route error screen from the app error screen
  render(
    <AppErrorBoundary>
      <RouterProvider router={router} context={{ title: 'Test app' }} />
    </AppErrorBoundary>,
  );
  return router;
}

function todosAndShowcaseHrefs(container: HTMLElement) {
  return within(container)
    .getAllByRole('link')
    .map((link) => link.getAttribute('href'))
    .filter((href) => href === '/todos' || href === '/showcase');
}

describe('router', () => {
  it('rendersPageInLayoutWithContextTitle_whenOpenedAtItsPath', async () => {
    renderAt('/about');

    expect(
      await screen.findByRole('heading', { name: 'About' }),
    ).toBeInTheDocument();
    expect(screen.getByRole('banner')).toHaveTextContent('Test app');
    expect(
      screen.getByRole('navigation', { name: 'Main' }),
    ).toBeInTheDocument();
  });

  it('showsLinkedPage_whenNavLinkClicked', async () => {
    const router = renderAt('/about');
    await screen.findByRole('heading', { name: 'About' });

    fireEvent.click(screen.getByRole('link', { name: 'Showcase' }));

    expect(
      await screen.findByRole('heading', { name: 'Showcase' }),
    ).toBeInTheDocument();
    expect(router.state.location.pathname).toBe('/showcase');
    expect(
      screen.queryByRole('heading', { name: 'About' }),
    ).not.toBeInTheDocument();
  });

  it('linksToTodosBeforeShowcase_onHomePageAndInNav', async () => {
    renderAt('/');
    const home = await screen.findByRole('region', { name: 'Home' });
    const nav = screen.getByRole('navigation', { name: 'Main' });

    expect(todosAndShowcaseHrefs(home)).toEqual(['/todos', '/showcase']);
    expect(todosAndShowcaseHrefs(nav)).toEqual(['/todos', '/showcase']);
  });

  it('showsShowcase_whenHomePageLinkClicked', async () => {
    const router = renderAt('/');
    const home = await screen.findByRole('region', { name: 'Home' });

    fireEvent.click(within(home).getByRole('link', { name: 'showcase' }));

    expect(
      await screen.findByRole('heading', { name: 'Showcase' }),
    ).toBeInTheDocument();
    expect(router.state.location.pathname).toBe('/showcase');
  });

  it('listsComponentPagesAlphabetically_onShowcasePage', async () => {
    renderAt('/showcase');
    const showcase = await screen.findByRole('region', { name: 'Showcase' });

    expect(
      within(showcase)
        .getAllByRole('link')
        .map((link) => link.textContent),
    ).toEqual(['Asset imports', 'Errors', 'Scroller']);
  });

  it('showsComponentPage_whenShowcaseLinkClicked', async () => {
    const router = renderAt('/showcase');
    const showcase = await screen.findByRole('region', { name: 'Showcase' });

    fireEvent.click(
      within(showcase).getByRole('link', { name: 'Asset imports' }),
    );

    expect(
      await screen.findByRole('region', { name: 'Resources' }),
    ).toBeInTheDocument();
    expect(router.state.location.pathname).toBe('/showcase/asset-imports');
  });

  it('showsNotFoundInLayout_whenNoRouteMatches', async () => {
    renderAt('/no-such-page');

    expect(
      await screen.findByRole('region', { name: 'Page not found' }),
    ).toBeInTheDocument();
    expect(screen.getByRole('banner')).toBeInTheDocument();
  });

  describe('on the errors page', () => {
    beforeEach(() => {
      // React logs every caught render error; keep the test output clean.
      vi.spyOn(console, 'error').mockImplementation(() => {});
    });

    afterEach(() => {
      vi.restoreAllMocks();
    });

    it('showsRouteErrorInLayout_whenThrowRouteErrorClicked', async () => {
      renderAt('/showcase/errors');

      fireEvent.click(
        await screen.findByRole('button', { name: 'Throw route error' }),
      );

      expect(await screen.findByRole('alert')).toHaveTextContent(
        'Demo error from the "Route error" card',
      );
      expect(
        screen.getByRole('navigation', { name: 'Main' }),
      ).toBeInTheDocument();
    });

    it('showsErrorDemosAgain_whenTryAgainClickedAfterRouteError', async () => {
      renderAt('/showcase/errors');

      fireEvent.click(
        await screen.findByRole('button', { name: 'Throw route error' }),
      );
      fireEvent.click(await screen.findByRole('button', { name: 'Try again' }));

      expect(
        await screen.findByRole('region', { name: 'Errors' }),
      ).toBeInTheDocument();
      expect(screen.queryByRole('alert')).not.toBeInTheDocument();
    });
  });
});
