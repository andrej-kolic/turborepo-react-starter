import React from 'react';
import { Card } from '@repo/ui';
import { triggerAppError } from '../AppErrorThrower/trigger';
import { RouteErrorButton } from './RouteErrorButton';
import './styles.css';

/**
 * One card per error screen: an error inside a page, and an error outside the
 * router.
 */
export function ErrorDemos(): React.JSX.Element {
  return (
    <section
      className="ErrorDemos"
      aria-label="Errors"
      data-testid="error-demos"
    >
      <Card title="Route error" image={null}>
        <p>Replaces the page; the header and nav stay.</p>
        <RouteErrorButton />
      </Card>

      <Card title="App error" image={null}>
        <p>Replaces the whole app.</p>
        <button type="button" className="Button" onClick={triggerAppError}>
          Throw app error
        </button>
      </Card>
    </section>
  );
}
