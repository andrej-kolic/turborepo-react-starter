import { fireEvent, screen, within } from '@testing-library/react';
import { renderAt } from '../../../app/__test__/render-at';

describe('/showcase', () => {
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
});
