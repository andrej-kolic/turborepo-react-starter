/**
 * Asset imports page (`/showcase/asset-imports`): one card per way the app
 * loads an asset. It sits two levels deep, so opening it directly also checks
 * that asset URLs don't depend on the page's path.
 */

import React from 'react';
import { ResourceCards } from '../../features/showcase/components/ResourceCards';

export function AssetImportsPage(): React.JSX.Element {
  return <ResourceCards />;
}
