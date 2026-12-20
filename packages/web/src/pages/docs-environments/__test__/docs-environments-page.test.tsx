import { render, screen, within } from '@testing-library/react';

async function renderPage() {
  // The app reads these values once, on import, so import it after setting
  // them.
  vi.resetModules();
  const { EnvironmentsPage } = await import('..');
  render(<EnvironmentsPage />);
  return within(screen.getByRole('region', { name: 'Environments' }));
}

function thisBuild(page: Awaited<ReturnType<typeof renderPage>>) {
  return page
    .getAllByRole('term')
    .map((term) => [term.textContent, term.nextElementSibling?.textContent]);
}

describe('/docs/environments', () => {
  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it('showsStageBundlerMockedApiAndErrorReportingOn_whenBuiltWithDsn', async () => {
    vi.stubEnv('BUILD_ENVIRONMENT', 'staging');
    vi.stubEnv('BUNDLER', 'web-rspack');
    vi.stubEnv('APP_REACT_API_URL', 'mock');
    vi.stubEnv('PROD', true);
    vi.stubEnv('APP_REACT_SENTRY_DSN', 'https://key@o0.ingest.sentry.io/0');

    const page = await renderPage();

    expect(thisBuild(page)).toEqual([
      ['Stage', 'staging'],
      ['Bundler', 'web-rspack'],
      ['API', 'Mocked in the browser'],
      ['Error reporting', 'On'],
    ]);
    expect(page.queryByText(/ingest\.sentry\.io/)).not.toBeInTheDocument();
  });

  it('showsApiUrlAndErrorReportingOff_whenBuiltWithoutDsn', async () => {
    vi.stubEnv('APP_REACT_API_URL', 'https://api.example.com');
    vi.stubEnv('PROD', true);
    vi.stubEnv('APP_REACT_SENTRY_DSN', '');

    const page = await renderPage();

    expect(thisBuild(page)).toContainEqual(['API', 'https://api.example.com']);
    expect(thisBuild(page)).toContainEqual(['Error reporting', 'Off']);
  });

  it('listsEachStageWithItsAddress_andMarksNone_whenServedFromElsewhere', async () => {
    const page = await renderPage();

    const rows = page
      .getAllByRole('row')
      .slice(1)
      .map((row) =>
        within(row)
          .getAllByRole('cell')
          .map((cell) => cell.textContent),
      );
    expect(rows).toEqual([
      ['production', 'trs.andrejkolic.com', 'Mocked in the browser'],
      ['staging', 'trs-staging.andrejkolic.com', 'Mocked in the browser'],
      ['development', 'trs-dev.andrejkolic.com', 'Mocked in the browser'],
    ]);
    expect(
      page.getByRole('link', { name: 'trs-staging.andrejkolic.com' }),
    ).toHaveAttribute('href', 'https://trs-staging.andrejkolic.com');
  });
});
