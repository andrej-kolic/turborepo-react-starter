/**
 * Logic shared by every client: API functions, models, TanStack Query
 * definitions and stores.
 * Plain TypeScript with no React, DOM or Node APIs, so a web app, mobile app,
 * CLI or MCP server can use it.
 */

export { createTodo, deleteTodo, getTodos, updateTodo } from './todos/api'; // demo: the todos feature
export { toggleDone, type Todo } from './todos/todo'; // demo: the todos feature
export { todoKeys, todoQueries } from './todos/queries'; // demo: the todos feature
export { todoMutations } from './todos/mutations'; // demo: the todos feature
export {
  createSettingsStore,
  type Settings,
  type SettingsState,
} from './settings/store';
