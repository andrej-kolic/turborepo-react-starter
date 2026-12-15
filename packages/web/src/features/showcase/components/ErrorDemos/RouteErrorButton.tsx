import { useState } from 'react';
import { Button } from '@repo/ui';

// throws during render, not in the click handler, because error boundaries only
// catch render errors
export function RouteErrorButton() {
  const [shouldThrow, setShouldThrow] = useState(false);

  if (shouldThrow) {
    throw new Error('Demo error from the "Route error" card');
  }

  return (
    <Button onClick={() => setShouldThrow(true)}>Throw route error</Button>
  );
}
