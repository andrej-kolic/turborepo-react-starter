/**
 * The "Hide completed todos" checkbox: turns the setting on and off, and the
 * todo list hides completed todos while it is on.
 */

import { useSettings } from '../../../../stores/settings';

export function HideCompletedToggle() {
  const hideCompleted = useSettings((state) => state.hideCompleted);
  const setHideCompleted = useSettings((state) => state.setHideCompleted);

  return (
    <label className="flex items-center gap-2">
      <input
        type="checkbox"
        checked={hideCompleted}
        onChange={(event) => setHideCompleted(event.target.checked)}
      />
      Hide completed todos
    </label>
  );
}
