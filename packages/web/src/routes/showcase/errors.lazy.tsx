/**
 * Errors page (`/showcase/errors`): its component is in
 * `pages/showcase-errors/`, and importing it only here keeps it in its own
 * file.
 */

import { createLazyFileRoute } from '@tanstack/react-router';
import { ErrorsPage } from '../../pages/showcase-errors';

export const Route = createLazyFileRoute('/showcase/errors')({
  component: ErrorsPage,
});
