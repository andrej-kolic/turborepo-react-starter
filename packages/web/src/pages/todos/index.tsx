/**
 * Todo page (`/todos`): the todo list under a heading with the user's name,
 * from the settings.
 */

import React from 'react';
import { TodoList } from '../../features/todos/components/TodoList';
import { useSettings } from '../../stores/settings';

export function TodosPage(): React.JSX.Element {
  const username = useSettings((state) => state.username);

  return (
    <section className="TodosPage" aria-label="Todos" data-testid="todos-page">
      <h1>{username ? `${username}'s todos` : 'My todos'}</h1>
      <TodoList />
    </section>
  );
}
