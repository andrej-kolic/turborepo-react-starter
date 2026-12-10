/**
 * Scroller page (`/showcase/scroller`): its component is in
 * `pages/showcase-scroller/`, and importing it only here keeps it in its own
 * file.
 */

import { createLazyFileRoute } from '@tanstack/react-router';
import { ScrollerPage } from '../../pages/showcase-scroller';

export const Route = createLazyFileRoute('/showcase/scroller')({
  component: ScrollerPage,
});
