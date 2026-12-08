/**
 * The todo API's endpoints, one function each. Every function takes the API's
 * base URL first, such as `https://api.example.com` or, in a browser only,
 * `/api`: Node has no page address to resolve a relative one against.
 *
 * Each function logs its start and end as `debug` to the `core:todos:api`
 * logger (`saving todo 1`, `saved todo 1`), and every failed request as
 * `error` (`PATCH /todos/99 failed with HTTP 404`) before throwing it.
 */

import { getLogger } from '@repo/commons';
import * as z from 'zod';
import { todoDtoSchema } from './dto';
import { toTodo, type Todo } from './todo';

const log = getLogger('core:todos:api');

async function request(
  baseUrl: string,
  path: string,
  init?: RequestInit,
): Promise<Response> {
  const response = await fetch(`${baseUrl}${path}`, {
    ...init,
    headers: init?.body ? { 'Content-Type': 'application/json' } : undefined,
  });
  if (!response.ok) {
    const message = `${init?.method ?? 'GET'} ${path} failed with HTTP ${response.status}`;
    log.error(message);
    throw new Error(message);
  }
  return response;
}

/**
 * All todos, oldest first.
 * @throws when the request fails or the response is not a list of todos
 */
export async function getTodos(baseUrl: string): Promise<readonly Todo[]> {
  log.debug('loading todos');
  const response = await request(baseUrl, '/todos');
  const todos = z
    .array(todoDtoSchema)
    .parse(await response.json())
    .map(toTodo);
  log.debug('loaded todos', todos.length);
  return todos;
}

/**
 * Adds an open todo.
 * @throws when the request fails or the response is not a todo
 */
export async function createTodo(
  baseUrl: string,
  title: string,
): Promise<Todo> {
  // No title in the log: it is the user's text.
  log.debug('adding todo');
  const response = await request(baseUrl, '/todos', {
    method: 'POST',
    body: JSON.stringify({ title }),
  });
  const todo = toTodo(todoDtoSchema.parse(await response.json()));
  log.debug('added todo', todo.id);
  return todo;
}

/**
 * Saves a todo's title and done state.
 * @throws when the request fails, including when no todo has its id, or the
 *   response is not a todo
 */
export async function updateTodo(baseUrl: string, todo: Todo): Promise<Todo> {
  log.debug('saving todo', todo.id);
  const response = await request(
    baseUrl,
    `/todos/${encodeURIComponent(todo.id)}`,
    {
      method: 'PATCH',
      body: JSON.stringify({ title: todo.title, is_done: todo.done }),
    },
  );
  const saved = toTodo(todoDtoSchema.parse(await response.json()));
  log.debug('saved todo', saved.id);
  return saved;
}

/**
 * Deletes a todo.
 * @throws when the request fails, including when no todo has the id
 */
export async function deleteTodo(baseUrl: string, id: string): Promise<void> {
  log.debug('deleting todo', id);
  await request(baseUrl, `/todos/${encodeURIComponent(id)}`, {
    method: 'DELETE',
  });
  log.debug('deleted todo', id);
}
