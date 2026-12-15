/** Showcase page (`/showcase`): links to one page per demo component. */

import { Link } from '@tanstack/react-router';

export function ShowcasePage() {
  return (
    <section
      className="space-y-4"
      aria-label="Showcase"
      data-testid="showcase-page"
    >
      <h1>Showcase</h1>
      <ul className="list-disc pl-5">
        <li>
          <Link to="/showcase/asset-imports">Asset imports</Link>
        </li>
        <li>
          <Link to="/showcase/errors">Errors</Link>
        </li>
        <li>
          <Link to="/showcase/scroller">Scroller</Link>
        </li>
      </ul>
    </section>
  );
}
