/**
 * About page (`/about`): the second page, which shows navigation and per-page
 * files working.
 */

import { getEnvironmentVariables } from '../../config/environment';

export function AboutPage() {
  const { APP_REACT_VERSION, BUILD_ENVIRONMENT } = getEnvironmentVariables();

  return (
    <section className="space-y-4" aria-label="About" data-testid="about-page">
      <h1>About</h1>
      <p>
        This page loads in its own file: the main bundle has only its route, not
        this component.
      </p>
      <p className="text-sm text-muted-foreground">
        v{APP_REACT_VERSION} - {BUILD_ENVIRONMENT}
      </p>
    </section>
  );
}
