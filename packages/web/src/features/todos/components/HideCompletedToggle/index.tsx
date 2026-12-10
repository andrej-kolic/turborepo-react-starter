/**
 * The "Hide completed todos" checkbox: turns the setting on and off, and the
 * todo list hides completed todos while it is on.
 */

import React from 'react';
import { useSettings } from '../../../../stores/settings';

export function HideCompletedToggle(): React.JSX.Element {
  const hideCompleted = useSettings((state) => state.hideCompleted);
  const setHideCompleted = useSettings((state) => state.setHideCompleted);

  return (
    <label>
      <input
        type="checkbox"
        checked={hideCompleted}
        onChange={(event) => setHideCompleted(event.target.checked)}
      />
      Hide completed todos
    </label>
  );
}
