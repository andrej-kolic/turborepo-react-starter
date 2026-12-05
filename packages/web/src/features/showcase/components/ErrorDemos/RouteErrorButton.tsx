import React, { useState } from 'react';

// throws during render, not in the click handler, because error boundaries only
// catch render errors
export function RouteErrorButton(): React.JSX.Element {
  const [shouldThrow, setShouldThrow] = useState(false);

  if (shouldThrow) {
    throw new Error('Demo error from the "Route error" card');
  }

  return (
    <button
      type="button"
      className="Button"
      onClick={() => setShouldThrow(true)}
    >
      Throw route error
    </button>
  );
}
