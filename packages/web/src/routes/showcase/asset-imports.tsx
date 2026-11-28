/**
 * Asset imports page route (`/showcase/asset-imports`). Its component is in `asset-imports.lazy.tsx`,
 * so it loads in its own file.
 */

import { createFileRoute } from '@tanstack/react-router';

export const Route = createFileRoute('/showcase/asset-imports')();
