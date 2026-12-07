/**
 * The todo model: what apps hold and render, built from the API's format by
 * `toTodo`.
 */

import * as z from 'zod';
import type { TodoDto } from './dto';

// createdAt is milliseconds since 1970, not a Date: TanStack Query keeps an
// unchanged row across reloads only when its fields are plain data, and a Date
// is a new object every time. Why: T0038-core-models-hold-plain-data.
export const todoSchema = z
  .object({
    id: z.string(),
    title: z.string(),
    done: z.boolean(),
    createdAt: z.number(),
  })
  .readonly();

export type Todo = z.infer<typeof todoSchema>;

/** Turns the API's format into the model. */
export function toTodo(dto: TodoDto): Todo {
  return todoSchema.parse({
    id: dto.id,
    title: dto.title,
    done: dto.is_done,
    createdAt: Date.parse(dto.created_at),
  });
}

/**
 * The same todo, checked off when it was open and open when it was checked off.
 */
export function toggleDone(todo: Todo): Todo {
  return { ...todo, done: !todo.done };
}
