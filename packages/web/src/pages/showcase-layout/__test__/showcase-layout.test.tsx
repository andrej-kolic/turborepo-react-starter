import { fireEvent, screen, within } from '@testing-library/react';
import { renderAt } from '../../../app/__test__/render-at';

function findMenu() {
  return screen.findByRole('navigation', { name: 'Showcase pages' });
}

describe('showcase layout', () => {
  it('opensFirstPageInMenu_whenShowcaseOpened', async () => {
    const router = renderAt('/showcase');

    const links = within(await findMenu()).getAllByRole('link');
    expect(links.map((link) => link.textContent)).toEqual([
      'Asset imports',
      'Errors',
      'Scroller',
    ]);
    expect(links[0]).toHaveAttribute('aria-current', 'page');
    expect(router.state.location.pathname).toBe('/showcase/asset-imports');
  });

  it('marksOnlyTheOpenPageInMenu_whenComponentPageOpened', async () => {
    renderAt('/showcase/errors');

    const menu = within(await findMenu());
    expect(
      menu
        .getAllByRole('link', { current: 'page' })
        .map((link) => link.textContent),
    ).toEqual(['Errors']);
  });

  it('opensOtherPageAndKeepsMenu_whenMenuLinkClicked', async () => {
    const router = renderAt('/showcase/errors');

    fireEvent.click(
      within(await findMenu()).getByRole('link', { name: 'Asset imports' }),
    );

    expect(
      await screen.findByRole('region', { name: 'Resources' }),
    ).toBeInTheDocument();
    expect(router.state.location.pathname).toBe('/showcase/asset-imports');
    expect(await findMenu()).toBeInTheDocument();
  });

  it('showsNoMenu_whenPageOutsideShowcaseOpened', async () => {
    renderAt('/settings');

    await screen.findByRole('region', { name: 'Settings' });
    expect(
      screen.queryByRole('navigation', { name: 'Showcase pages' }),
    ).not.toBeInTheDocument();
  });
});
