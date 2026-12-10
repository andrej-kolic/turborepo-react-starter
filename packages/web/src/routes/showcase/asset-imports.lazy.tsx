/**
 * Asset imports page (`/showcase/asset-imports`): its component is in
 * `pages/showcase-asset-imports/`, and importing it only here keeps it in its
 * own file.
 */

import { createLazyFileRoute } from '@tanstack/react-router';
import { AssetImportsPage } from '../../pages/showcase-asset-imports';

export const Route = createLazyFileRoute('/showcase/asset-imports')({
  component: AssetImportsPage,
});
