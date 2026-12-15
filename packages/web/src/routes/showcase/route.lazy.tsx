/**
 * Layout of every page under `/showcase`: its component is in
 * `pages/showcase-layout/`, and importing it only here keeps it in its own
 * file.
 */

import { createLazyFileRoute } from '@tanstack/react-router';
import { ShowcaseLayout } from '../../pages/showcase-layout';

export const Route = createLazyFileRoute('/showcase')({
  component: ShowcaseLayout,
});
