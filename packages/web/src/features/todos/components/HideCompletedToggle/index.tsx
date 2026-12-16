/**
 * The "Hide completed todos" checkbox: turns the setting on and off, and the
 * todo list hides completed todos while it is on.
 */

import { Checkbox } from '@repo/ui';
import { useSettings } from '../../../../stores/settings';

export function HideCompletedToggle() {
  const hideCompleted = useSettings((state) => state.hideCompleted);
  const setHideCompleted = useSettings((state) => state.setHideCompleted);

  return (
    <label>
      Hide completed todos
      <Checkbox checked={hideCompleted} onCheckedChange={setHideCompleted} />
    </label>
  );
}
