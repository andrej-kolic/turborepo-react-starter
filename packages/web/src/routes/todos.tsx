/**
 * Todo page route (`/todos`): loads the todos. `todos.lazy.tsx` imports its
 * component from `src/features/`, so it loads in its own file.
 */

import { createFileRoute } from '@tanstack/react-router';
import { apiBaseUrl } from '../config/api';

export const Route = createFileRoute('/todos')({
  loader: async () => {
    // import(): a static import would put @repo/core and Zod in the scripts
    // every page loads first.
    const { getTodos } = await import('@repo/core');
    return getTodos(apiBaseUrl);
  },
});
