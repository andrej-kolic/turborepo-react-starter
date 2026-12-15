import { screen, within } from '@testing-library/react';
import { renderAt } from '../../../app/__test__/render-at';

describe('Header', () => {
  it('showsTitlePageLinksAndThemeButton_whenPageOpened', async () => {
    renderAt('/about');

    const header = within(await screen.findByRole('banner'));
    expect(header.getByText('Test app')).toBeInTheDocument();
    expect(header.getByRole('link', { name: 'Settings' })).toBeInTheDocument();
    expect(header.getByRole('button', { name: /theme/ })).toBeInTheDocument();
  });
});
