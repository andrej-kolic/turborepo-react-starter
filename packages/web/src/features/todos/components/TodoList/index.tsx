/**
 * The todo list with its new-todo form: adds, checks off and deletes todos
 * through the todo API, and refetches the list after each change. Hides
 * completed todos while that setting is on.
 */

import React, { useTransition } from 'react';
import { useSuspenseQuery } from '@tanstack/react-query';
import { todoQueries, type Todo } from '@repo/core';
import { apiBaseUrl } from '../../../../config/api';
import { useSettings } from '../../../../stores/settings';
import { useAddTodoAction, useTodoMutations } from './hooks';

export function TodoList(): React.JSX.Element {
  const { data: todos } = useSuspenseQuery(todoQueries.list(apiBaseUrl));
  const { add, toggle, remove } = useTodoMutations();
  const hideCompleted = useSettings((state) => state.hideCompleted);
  const [isSaving, startSaving] = useTransition();

  const [addTodo, isAdding] = useAddTodoAction(add.mutateAsync);

  // The buttons stay disabled until the refetched list arrives. A rejected
  // change throws inside the transition, so the route's error screen shows.
  function save(change: () => Promise<unknown>) {
    startSaving(async () => {
      await change();
    });
  }

  const shown = hideCompleted ? todos.filter((todo) => !todo.done) : todos;

  return (
    <>
      <form action={addTodo}>
        {/* pattern: a title of only spaces is refused like an empty one. */}
        <input name="title" aria-label="New todo" required pattern=".*\S.*" />
        <button type="submit" disabled={isAdding}>
          Add
        </button>
      </form>
      <ul>
        {shown.map((todo) => (
          <TodoItem
            key={todo.id}
            todo={todo}
            disabled={isSaving}
            onToggle={() => save(() => toggle.mutateAsync(todo))}
            onDelete={() => save(() => remove.mutateAsync(todo.id))}
          />
        ))}
      </ul>
    </>
  );
}

interface TodoItemProps {
  todo: Todo;
  disabled: boolean;
  onToggle: () => void;
  onDelete: () => void;
}

function TodoItem({
  todo,
  disabled,
  onToggle,
  onDelete,
}: TodoItemProps): React.JSX.Element {
  return (
    <li>
      <label>
        <input
          type="checkbox"
          checked={todo.done}
          disabled={disabled}
          onChange={onToggle}
        />
        {todo.title}
      </label>
      <button
        type="button"
        disabled={disabled}
        onClick={onDelete}
        aria-label={`Delete ${todo.title}`}
      >
        Delete
      </button>
    </li>
  );
}
