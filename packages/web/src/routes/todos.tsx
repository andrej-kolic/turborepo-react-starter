/**
 * Todo page route (`/todos`): loads the todos into the Query cache.
 * `todos.lazy.tsx` imports its component from `src/features/`, so it loads in
 * its own file.
 */

import { createFileRoute } from '@tanstack/react-router';
import { todoQueries } from '@repo/core';
import { apiBaseUrl } from '../config/api';

export const Route = createFileRoute('/todos')({
  // 'static': use the cached list whenever there is one; TodosPage refetches
  // it when it goes stale. query() doesn't retry, so a failed load shows the
  // error screen at once.
  loader: ({ context: { queryClient } }) =>
    queryClient.query({
      ...todoQueries.list(apiBaseUrl),
      staleTime: 'static',
    }),
});
