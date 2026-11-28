/** Errors page (`/showcase/errors`): buttons that show the route error and app error screens. */

import React from 'react';
import { createLazyFileRoute } from '@tanstack/react-router';
import { ErrorDemos } from '../../components/ErrorDemos';

export const Route = createLazyFileRoute('/showcase/errors')({
  component: ErrorsPage,
});

function ErrorsPage(): React.JSX.Element {
  return <ErrorDemos />;
}
