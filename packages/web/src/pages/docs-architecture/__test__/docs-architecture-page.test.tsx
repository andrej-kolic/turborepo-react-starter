import { screen, within } from '@testing-library/react';
import { renderAt } from '../../../app/__test__/render-at';

async function openPage() {
  renderAt('/docs/architecture');
  return within(await screen.findByRole('region', { name: 'Architecture' }));
}

describe('/docs/architecture', () => {
  it('saysWhatEachArrowConnects_forScreenReaders', async () => {
    const page = await openPage();

    for (const sentence of [
      'Each app in apps/ wraps @repo/web',
      'Your next client would reuse @repo/core',
      '@repo/web loads data through @repo/core',
      '@repo/web builds screens from @repo/ui',
      '@repo/core calls your API over HTTP',
      '@repo/core calls the mocked API in development',
      'Storybook displays @repo/ui',
    ]) {
      expect(page.getByText(sentence)).toBeInTheDocument();
    }
  });

  it('linksOnlyBoxesWithCodeInTheRepo_toTheirFolders', async () => {
    const page = await openPage();
    const links = page
      .getAllByRole('link')
      .map((link) => [link.textContent, link.getAttribute('href')]);

    const main =
      'https://github.com/andrej-kolic/turborepo-react-starter/tree/main';
    expect(links).toEqual([
      ['apps/', `${main}/apps`],
      ['@repo/web', `${main}/packages/web`],
      ['@repo/core', `${main}/packages/core`],
      ['@repo/ui', `${main}/packages/ui`],
      ['Mocked API', `${main}/packages/core/src/mocks`],
      ['Storybook', `${main}/apps/ui-storybook`],
    ]);
    expect(
      page.getByRole('heading', { name: 'Your next client' }),
    ).toBeInTheDocument();
    expect(page.getByRole('heading', { name: 'Your API' })).toBeInTheDocument();
  });
});
