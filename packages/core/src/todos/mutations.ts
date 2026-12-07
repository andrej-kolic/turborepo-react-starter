/**
 * TanStack Query mutations for todos: plain objects every client passes to its
 * own `QueryClient`, such as `useMutation(todoMutations.add(baseUrl))` in
 * React or `new MutationObserver(client, todoMutations.add(baseUrl))` in a
 * CLI. Each change refetches the todo list before it resolves.
 */

import type {
  MutationFunctionContext,
  MutationOptions,
} from '@tanstack/query-core';
import { createTodo, deleteTodo, updateTodo } from './api';
import { todoKeys } from './queries';
import { toggleDone, type Todo } from './todo';

// Returned from onSuccess, so the mutation resolves only once the refetched
// list has arrived. throwOnError: invalidateQueries swallows a failed refetch
// otherwise, and the client would keep the old list with no error. Not
// onSettled: a failed change would wait out the refetch's retries before
// rejecting.
function refetchTodos(
  _data: unknown,
  _variables: unknown,
  _onMutateResult: unknown,
  { client }: MutationFunctionContext,
) {
  return client.invalidateQueries(
    { queryKey: todoKeys.all },
    { throwOnError: true },
  );
}

export const todoMutations = {
  /** Adds an open todo with the given title, such as `'Buy milk'`. */
  add: (baseUrl: string) =>
    ({
      mutationFn: (title: string) => createTodo(baseUrl, title),
      onSuccess: refetchTodos,
    }) satisfies MutationOptions<Todo, Error, string>,
  /** Checks off an open todo, or reopens a checked-off one. */
  toggle: (baseUrl: string) =>
    ({
      mutationFn: (todo: Todo) => updateTodo(baseUrl, toggleDone(todo)),
      onSuccess: refetchTodos,
    }) satisfies MutationOptions<Todo, Error, Todo>,
  /** Deletes the todo with the given id. */
  remove: (baseUrl: string) =>
    ({
      mutationFn: (id: string) => deleteTodo(baseUrl, id),
      onSuccess: refetchTodos,
    }) satisfies MutationOptions<void, Error, string>,
};
