import { useActionState } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import {
  createTodo,
  deleteTodo,
  toggleDone,
  updateTodo,
  type Todo,
} from '@repo/core';
import { apiBaseUrl } from '../../../../config/api';
import { todosQueryOptions } from '../../queries';

/**
 * Form action for the new-todo form: trims the title and passes it to `add`,
 * skipping a title of only spaces. Returns the action and whether it is still
 * running.
 */
export function useAddTodoAction(add: (title: string) => Promise<unknown>) {
  const [, action, isPending] = useActionState(
    async (_previous: null, formData: FormData) => {
      const title = formData.get('title');
      if (typeof title === 'string' && title.trim()) {
        await add(title.trim());
      }
      return null;
    },
    null,
  );
  return [action, isPending] as const;
}

/**
 * Adds, checks off and deletes todos through the todo API. Each
 * `mutateAsync` resolves only once the refetched list has arrived, and rejects
 * when the change or that refetch fails.
 */
export function useTodoMutations() {
  const queryClient = useQueryClient();
  // Returned from onSuccess, so mutateAsync waits for the refetch.
  // throwOnError: invalidateQueries swallows a failed refetch otherwise, and
  // the page would keep the old list with no error. Not onSettled: a failed
  // change would wait out the refetch's retries before rejecting.
  const refetchTodos = () =>
    queryClient.invalidateQueries(
      { queryKey: todosQueryOptions.queryKey },
      { throwOnError: true },
    );

  const add = useMutation({
    mutationFn: (title: string) => createTodo(apiBaseUrl, title),
    onSuccess: refetchTodos,
  });
  const toggle = useMutation({
    mutationFn: (todo: Todo) => updateTodo(apiBaseUrl, toggleDone(todo)),
    onSuccess: refetchTodos,
  });
  const remove = useMutation({
    mutationFn: (id: string) => deleteTodo(apiBaseUrl, id),
    onSuccess: refetchTodos,
  });

  return { add, toggle, remove };
}
