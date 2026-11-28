/** Scroller page (`/showcase/scroller`): a list that loads more items as it scrolls. */

import React from 'react';
import { createLazyFileRoute } from '@tanstack/react-router';
import { Scroller } from '../../components/Scroller';

export const Route = createLazyFileRoute('/showcase/scroller')({
  component: ScrollerPage,
});

function ScrollerPage(): React.JSX.Element {
  return <Scroller />;
}
