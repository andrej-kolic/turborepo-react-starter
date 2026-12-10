/**
 * Showcase page (`/showcase`): its component is in `pages/showcase/`, and
 * importing it only here keeps it in its own file.
 */

import { createLazyFileRoute } from '@tanstack/react-router';
import { ShowcasePage } from '../../pages/showcase';

export const Route = createLazyFileRoute('/showcase/')({
  component: ShowcasePage,
});
