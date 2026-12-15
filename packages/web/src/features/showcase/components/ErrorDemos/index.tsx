import { Button, Card } from '@repo/ui';
import { triggerAppError } from '../AppErrorThrower/trigger';
import { RouteErrorButton } from './RouteErrorButton';

/**
 * One card per error screen: an error inside a page, and an error outside the
 * router.
 */
export function ErrorDemos() {
  return (
    <section
      className="flex flex-wrap gap-5"
      aria-label="Errors"
      data-testid="error-demos"
    >
      <Card title="Route error" image={null}>
        <p>Replaces the page; the header and nav stay.</p>
        <RouteErrorButton />
      </Card>

      <Card title="App error" image={null}>
        <p>Replaces the whole app.</p>
        <Button onClick={triggerAppError}>Throw app error</Button>
      </Card>
    </section>
  );
}
