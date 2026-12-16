/**
 * The todo list with its new-todo form: adds, checks off and deletes todos
 * through the todo API, and refetches the list after each change. Hides
 * completed todos while that setting is on.
 */

import { useTransition } from 'react';
import { Button, Checkbox, Input } from '@repo/ui';
import { Trash2 } from 'lucide-react';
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
      <form
        action={addTodo}
        className="flex gap-2 rounded-2xl bg-card p-2 ring-1 ring-foreground/10"
      >
        {/* pattern: a title of only spaces is refused like an empty one. */}
        <Input
          name="title"
          aria-label="New todo"
          placeholder="Add a todo…"
          required
          pattern=".*\S.*"
        />
        <Button type="submit" disabled={isAdding}>
          Add
        </Button>
      </form>
      <ul className="divide-y rounded-2xl bg-card ring-1 ring-foreground/10 empty:hidden">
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
    <li className="flex items-center gap-2 py-2 pr-2 pl-4">
      <label className="flex min-w-0 flex-1 items-center gap-3">
        <Checkbox
          checked={todo.done}
          disabled={disabled}
          onCheckedChange={onToggle}
        />
        <span
          className={
            todo.done
              ? 'wrap-anywhere text-muted-foreground line-through'
              : 'wrap-anywhere'
          }
        >
          {todo.title}
        </span>
      </label>
      <Button
        variant="ghost"
        size="icon-sm"
        className="text-muted-foreground hover:bg-destructive/10 hover:text-destructive dark:hover:bg-destructive/20"
        disabled={disabled}
        onClick={onDelete}
        aria-label={`Delete ${todo.title}`}
      >
        <Trash2 />
      </Button>
    </li>
  );
}
