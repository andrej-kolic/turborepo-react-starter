/**
 * Root route: the layout every page renders inside, and the context the router
 * passes down.
 */

import { createRootRouteWithContext, Outlet } from '@tanstack/react-router';
import type { QueryClient } from '@tanstack/react-query';
import { Header } from '../components/Header';
import { MainNav } from '../components/MainNav';
import { NotFound } from '../components/NotFound';
import { debugLog } from '../utils/debug';

// Here, not in RootLayout: a component logs on every render, and twice per
// render in StrictMode.
debugLog();

// Exported because the route types TypeScript infers in other files name it,
// such as `Route` in `routes/about.tsx`; an unexported interface fails there
// with TS4023, where a type alias was copied in.
export interface RouterContext {
  title: string;
  // Loaders fill its cache before a page renders.
  queryClient: QueryClient;
}

export const Route = createRootRouteWithContext<RouterContext>()({
  component: RootLayout,
  notFoundComponent: NotFound,
});

function RootLayout() {
  const { title } = Route.useRouteContext();

  return (
    <main className="flex flex-col gap-7.5 border-2 border-dashed border-foreground/30 p-5">
      <Header title={title} />
      <MainNav />
      <Outlet />
    </main>
  );
}
