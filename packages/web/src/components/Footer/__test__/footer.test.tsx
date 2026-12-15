import { screen, within } from '@testing-library/react';
import { renderAt } from '../../../app/__test__/render-at';
import { getEnvironmentVariables } from '../../../config/environment';

describe('Footer', () => {
  it('showsEnvironmentAndSourceLink_whenPageOpened', async () => {
    const { BUILD_ENVIRONMENT } = getEnvironmentVariables();
    renderAt('/settings');

    const footer = within(await screen.findByRole('contentinfo'));
    // Only the environment: unit tests have no version, the E2E tests check it.
    expect(
      footer.getByText(BUILD_ENVIRONMENT, { exact: false }),
    ).toBeInTheDocument();
    expect(footer.getByRole('link', { name: 'GitHub' })).toBeInTheDocument();
  });
});
