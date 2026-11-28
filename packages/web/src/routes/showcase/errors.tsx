/**
 * Errors page route (`/showcase/errors`). Its component is in `errors.lazy.tsx`, so it loads in
 * its own file.
 */

import { createFileRoute } from '@tanstack/react-router';

export const Route = createFileRoute('/showcase/errors')();
