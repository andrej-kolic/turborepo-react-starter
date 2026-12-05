/** Showcase page (`/showcase`): links to one page per demo component. */

import { createLazyFileRoute } from '@tanstack/react-router';
import { ShowcasePage } from '../../features/showcase/components/ShowcasePage';

export const Route = createLazyFileRoute('/showcase/')({
  component: ShowcasePage,
});
