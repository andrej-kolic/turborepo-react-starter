/**
 * Scroller page route (`/showcase/scroller`). Its component is in `scroller.lazy.tsx`, so it loads in
 * its own file.
 */

import { createFileRoute } from '@tanstack/react-router';

export const Route = createFileRoute('/showcase/scroller')();
