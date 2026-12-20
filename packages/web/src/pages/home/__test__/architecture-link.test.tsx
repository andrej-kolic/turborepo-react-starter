import { fireEvent, screen, within } from '@testing-library/react';
import { renderAt } from '../../../app/__test__/render-at';

describe('/ architecture link', () => {
  it('opensArchitectureInDocs_whenHomePageButtonClicked', async () => {
    const router = renderAt('/');
    const home = await screen.findByRole('region', { name: 'Home' });

    fireEvent.click(
      within(home).getByRole('link', { name: 'See the architecture' }),
    );

    expect(
      await screen.findByRole('region', { name: 'Architecture' }),
    ).toBeInTheDocument();
    expect(router.state.location.pathname).toBe('/docs/architecture');
  });
});
