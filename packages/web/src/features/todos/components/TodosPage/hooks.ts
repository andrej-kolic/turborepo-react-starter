import { useActionState } from 'react';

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
