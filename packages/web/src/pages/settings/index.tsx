/**
 * Settings page (`/settings`): edits the settings, which are saved in the
 * browser as they change.
 */

import { Input } from '@repo/ui';
import { HideCompletedToggle } from '../../features/todos/components/HideCompletedToggle'; // demo: the todos feature
import { useSettings } from '../../stores/settings';
import { ThemeField } from './ThemeField';

export function SettingsPage() {
  const username = useSettings((state) => state.username);
  const setUsername = useSettings((state) => state.setUsername);

  return (
    <section
      className="max-w-sm space-y-4"
      aria-label="Settings"
      data-testid="settings-page"
    >
      <h1>Settings</h1>
      <label htmlFor="username" className="block space-y-1.5">
        Username
        <Input
          id="username"
          value={username}
          onChange={(event) => setUsername(event.target.value)}
        />
      </label>
      <ThemeField />
      {/* demo: the todos feature */}
      <HideCompletedToggle />
    </section>
  );
}
