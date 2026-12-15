// demo: the showcase feature, whole file
import { fireEvent, screen, within } from '@testing-library/react';
import { renderAt } from '../../../app/__test__/render-at';

function todosAndShowcaseHrefs(container: HTMLElement) {
  return within(container)
    .getAllByRole('link')
    .map((link) => link.getAttribute('href'))
    .filter((href) => href === '/todos' || href === '/showcase');
}

describe('/', () => {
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

    fireEvent.click(
      within(home).getByRole('link', { name: 'See the showcase' }),
    );

    expect(
      await screen.findByRole('region', { name: 'Resources' }),
    ).toBeInTheDocument();
    expect(router.state.location.pathname).toBe('/showcase/asset-imports');
  });
});
