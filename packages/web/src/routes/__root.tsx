/**
 * Root route: the layout every page renders inside, and the context the router
 * passes down.
 */

import { createRootRouteWithContext, Outlet } from '@tanstack/react-router';
import type { QueryClient } from '@tanstack/react-query';
import { Background } from '../components/Background';
import { Footer } from '../components/Footer';
import { Header } from '../components/Header';
import { NotFound } from '../components/NotFound';
import { debugLog } from '../utils/debug';

// Here, not in RootLayout: a component logs on every render, and twice per
// render in StrictMode.
debugLog();

// Exported because the route types TypeScript infers in other files name it,
// such as `Route` in `routes/settings.tsx`; an unexported interface fails there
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
    <div className="flex min-h-dvh flex-col">
      <Header title={title} />
      <div className="relative flex flex-1 flex-col">
        <Background />
        <main className="mx-auto w-full max-w-5xl flex-1 px-5 py-8">
          <Outlet />
        </main>
      </div>
      <Footer />
    </div>
  );
}
