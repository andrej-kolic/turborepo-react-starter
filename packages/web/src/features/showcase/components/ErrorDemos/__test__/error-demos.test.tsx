import React from 'react';
import { fireEvent, screen, render } from '@testing-library/react';

async function renderInApp() {
  vi.stubEnv('BUILD_ENVIRONMENT', 'staging');
  // The app reads this value once, on import, so import it after setting it.
  vi.resetModules();
  const { ErrorDemos } = await import('..');
  const { AppErrorBoundary } =
    await import('../../../../../components/AppErrorBoundary');
  const { AppErrorThrower } = await import('../../AppErrorThrower');

  render(
    <AppErrorBoundary>
      <ErrorDemos />
      <AppErrorThrower />
    </AppErrorBoundary>,
  );
}

describe('ErrorDemos', () => {
  beforeEach(() => {
    // React logs every caught render error; keep the test output clean.
    vi.spyOn(console, 'error').mockImplementation(() => {});
  });

  afterEach(() => {
    vi.restoreAllMocks();
    vi.unstubAllEnvs();
  });

  it('showsErrorFallbackFromThrower_whenThrowAppErrorClicked', async () => {
    await renderInApp();

    fireEvent.click(screen.getByRole('button', { name: 'Throw app error' }));

    expect(screen.getByRole('alert')).toHaveTextContent(
      'Demo error from outside the router',
    );
  });

  it('showsDemosAgain_whenTryAgainClickedAfterAppError', async () => {
    await renderInApp();

    fireEvent.click(screen.getByRole('button', { name: 'Throw app error' }));
    fireEvent.click(screen.getByRole('button', { name: 'Try again' }));

    expect(screen.getByRole('region', { name: 'Errors' })).toBeInTheDocument();
  });
});
