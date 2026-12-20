import { screen, within } from '@testing-library/react';
import { renderAt } from '../../../app/__test__/render-at';

describe('/ feature cards', () => {
  it('linksEachCardTitle_toItsSectionOfFeaturesMd', async () => {
    renderAt('/');
    const home = await screen.findByRole('region', { name: 'Home' });
    const links = within(home)
      .getAllByRole('heading', { level: 2 })
      .map((heading) => {
        const link = within(heading).getByRole('link');
        return [link.textContent, link.getAttribute('href')];
      });

    const features =
      'https://github.com/andrej-kolic/turborepo-react-starter/blob/main/docs/template/features.md';
    expect(links).toEqual([
      [
        'Bundler-independent',
        `${features}#share-code-across-bundlers-and-clients`,
      ],
      ['Ready-made stack', `${features}#build-the-app`],
      ['Shared logic', `${features}#share-code-across-bundlers-and-clients`],
      ['Built for coding agents', `${features}#work-with-coding-agents`],
      ['Tested on every bundler', `${features}#test-it`],
      ['AWS or Netlify', `${features}#ship-and-monitor-it`],
    ]);
  });
});
