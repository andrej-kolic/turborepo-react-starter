/**
 * Layout route of every page under `/showcase`. `route.lazy.tsx` imports its
 * component from `src/pages/`, so it loads in its own file.
 */

import { createFileRoute } from '@tanstack/react-router';

export const Route = createFileRoute('/showcase')();
