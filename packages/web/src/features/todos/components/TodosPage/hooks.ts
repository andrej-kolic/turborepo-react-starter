import { useActionState } from 'react';
import { useMutation } from '@tanstack/react-query';
import { todoMutations } from '@repo/core';
import { apiBaseUrl } from '../../../../config/api';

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
  const add = useMutation(todoMutations.add(apiBaseUrl));
  const toggle = useMutation(todoMutations.toggle(apiBaseUrl));
  const remove = useMutation(todoMutations.remove(apiBaseUrl));

  return { add, toggle, remove };
}
