/**
 * The todo list with its new-todo form: adds, checks off and deletes todos
 * through the todo API, and refetches the list after each change. Hides
 * completed todos while that setting is on.
 */

import { useTransition } from 'react';
import { Button, Input } from '@repo/ui';
import { useSuspenseQuery } from '@tanstack/react-query';
import { todoQueries, type Todo } from '@repo/core';
import { apiBaseUrl } from '../../../../config/api';
import { useSettings } from '../../../../stores/settings';
import { useAddTodoAction, useTodoMutations } from './hooks';

export function TodoList() {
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
      <form action={addTodo} className="flex gap-2">
        {/* pattern: a title of only spaces is refused like an empty one. */}
        <Input name="title" aria-label="New todo" required pattern=".*\S.*" />
        <Button type="submit" disabled={isAdding}>
          Add
        </Button>
      </form>
      <ul className="space-y-2">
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

function TodoItem({ todo, disabled, onToggle, onDelete }: TodoItemProps) {
  return (
    <li className="flex items-center justify-between gap-2">
      <label className="flex items-center gap-2">
        <input
          type="checkbox"
          checked={todo.done}
          disabled={disabled}
          onChange={onToggle}
        />
        {todo.title}
      </label>
      <Button
        variant="destructive"
        size="sm"
        disabled={disabled}
        onClick={onDelete}
        aria-label={`Delete ${todo.title}`}
      >
        Delete
      </Button>
    </li>
  );
}
