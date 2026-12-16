/**
 * Todo page (`/todos`): the todo list under a heading with the user's name,
 * from the settings.
 */

import { TodoList } from '../../features/todos/components/TodoList';
import { useSettings } from '../../stores/settings';

export function TodosPage() {
  const username = useSettings((state) => state.username);

  return (
    <section
      className="mx-auto max-w-2xl space-y-4"
      aria-label="Todos"
      data-testid="todos-page"
    >
      <h1>{username ? `${username}'s todos` : 'My todos'}</h1>
      <TodoList />
    </section>
  );
}
