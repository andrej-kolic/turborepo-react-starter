/**
 * Todo page (`/todos`): its component is in `pages/todos/`, and importing it
 * only here keeps it in its own file.
 */

import { createLazyFileRoute } from '@tanstack/react-router';
import { TodosPage } from '../pages/todos';

export const Route = createLazyFileRoute('/todos')({
  component: TodosPage,
});
