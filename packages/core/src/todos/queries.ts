/**
 * TanStack Query definitions for the todo list: plain objects every client
 * passes to its own `QueryClient`, such as
 * `useSuspenseQuery(todoQueries.list(baseUrl))` in React or
 * `client.query(todoQueries.list(baseUrl))` in a CLI.
 */

import type { QueryExecuteOptions } from '@tanstack/query-core';
import type { Todo } from './todo';

/** Query keys, so every client caches and invalidates the same entries. */
export const todoKeys = {
  /** Every todo query, for every API; invalidating it refetches each list. */
  all: ['todos'] as const,
  /**
   * The list from one API, such as `['todos', 'https://api.example.com']`, so
   * a client that talks to two APIs never reads one's list as the other's.
   */
  list: (baseUrl: string) => [...todoKeys.all, baseUrl] as const,
};

export const todoQueries = {
  /** All todos, oldest first, cached under `todoKeys.list(baseUrl)`. */
  list: (baseUrl: string) =>
    ({
      queryKey: todoKeys.list(baseUrl),
      queryFn: async () => {
        // import(): a client's startup code may import these definitions, and a
        // static import would bring in the API and Zod with them.
        const { getTodos } = await import('./api');
        return getTodos(baseUrl);
      },
    }) satisfies QueryExecuteOptions<readonly Todo[]>,
};
