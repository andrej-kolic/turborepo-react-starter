/**
 * `/showcase` has no page of its own: it opens the first page in the showcase
 * menu.
 */

import { createFileRoute, redirect } from '@tanstack/react-router';

export const Route = createFileRoute('/showcase/')({
  beforeLoad: () => {
    redirect({ to: '/showcase/asset-imports', replace: true, throw: true });
  },
});
