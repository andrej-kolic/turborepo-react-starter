import { fireEvent, screen } from '@testing-library/react';
import { renderAt } from '../../../app/__test__/render-at';

describe('/showcase/errors', () => {
  beforeEach(() => {
    // React logs every caught render error; keep the test output clean.
    vi.spyOn(console, 'error').mockImplementation(() => {});
  });

  afterEach(() => {
    vi.restoreAllMocks();
    vi.unstubAllEnvs();
  });

  it('showsRouteErrorInLayout_whenThrowRouteErrorClicked', async () => {
    vi.stubEnv('BUILD_ENVIRONMENT', 'staging');
    // The app reads this value once, on import, so import it after setting it.
    vi.resetModules();
    const { renderAt: renderStagingAt } =
      await import('../../../app/__test__/render-at');
    renderStagingAt('/showcase/errors');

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
