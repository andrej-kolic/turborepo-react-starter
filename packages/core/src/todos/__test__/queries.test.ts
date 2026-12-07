import {
  MutationObserver,
  QueryClient,
  QueryObserver,
} from '@tanstack/query-core';
import { http, HttpResponse } from 'msw';
import {
  afterAll,
  afterEach,
  beforeAll,
  beforeEach,
  describe,
  expect,
  it,
  onTestFinished,
} from 'vitest';
import { resetTodos } from '../mocks';
import { createServer } from '../../mocks/msw-node';
import { todoMutations } from '../mutations';
import { todoKeys, todoQueries } from '../queries';
import type { Todo } from '../todo';

const BASE_URL = 'http://localhost/api';
const server = createServer(BASE_URL);
let client: QueryClient;

beforeAll(() => server.listen({ onUnhandledFrame: 'error' }));
beforeEach(async () => {
  await resetTodos();
  // retry: a failed refetch would otherwise wait out 3 retries
  client = new QueryClient({ defaultOptions: { queries: { retry: false } } });
});
afterEach(() => {
  server.resetHandlers();
  client.clear();
});
afterAll(() => server.close());

const titles = (todos: readonly Todo[] | undefined) =>
  todos?.map(({ title }) => title);

/** Keeps the list query active, as a page showing the list does. */
function watchList() {
  const observer = new QueryObserver(client, todoQueries.list(BASE_URL));
  const unsubscribe = observer.subscribe(() => {});
  onTestFinished(unsubscribe);
  return observer;
}

describe('todoQueries.list', () => {
  it('loads the 3 sample todos and caches them under todoKeys.list', async () => {
    const todos = await client.query(todoQueries.list(BASE_URL));

    expect(titles(todos)).toEqual([
      'Buy milk',
      'Water the plants',
      'Call the bank',
    ]);
    expect(client.getQueryData(todoKeys.list(BASE_URL))).toBe(todos);
  });

  it('keeps the same todo objects when a reload returns unchanged data', async () => {
    const before = await client.query(todoQueries.list(BASE_URL));

    await client.refetchQueries({ queryKey: todoKeys.list(BASE_URL) });

    const after = client.getQueryData(todoKeys.list(BASE_URL));
    expect(after).toBe(before);
  });

  it('loads the list from a second API instead of reusing the first one', async () => {
    const otherUrl = 'http://localhost/other-api';
    server.use(http.get(`${otherUrl}/todos`, () => HttpResponse.json([])));
    await client.query(todoQueries.list(BASE_URL));

    // staleTime: a cached list counts as fresh, as in the web route loader
    expect(
      await client.query({
        ...todoQueries.list(otherUrl),
        staleTime: 'static',
      }),
    ).toEqual([]);
  });
});

describe('todoMutations', () => {
  it('add resolves with the refetched list already in the cache', async () => {
    const list = watchList();
    await client.query(todoQueries.list(BASE_URL));

    await new MutationObserver(client, todoMutations.add(BASE_URL)).mutate(
      'Pay rent',
    );

    expect(titles(list.getCurrentResult().data)).toEqual([
      'Buy milk',
      'Water the plants',
      'Call the bank',
      'Pay rent',
    ]);
  });

  it('toggle checks off an open todo in the refetched list', async () => {
    const list = watchList();
    const todos = await client.query(todoQueries.list(BASE_URL));
    const open = todos.find(({ done }) => !done);
    if (!open) throw new Error('the sample todos have no open todo');

    await new MutationObserver(client, todoMutations.toggle(BASE_URL)).mutate(
      open,
    );

    const refetched = list.getCurrentResult().data;
    expect(refetched?.find(({ id }) => id === open.id)?.done).toBe(true);
  });

  it('remove drops the todo from the refetched list', async () => {
    const list = watchList();
    await client.query(todoQueries.list(BASE_URL));

    await new MutationObserver(client, todoMutations.remove(BASE_URL)).mutate(
      '1',
    );

    expect(titles(list.getCurrentResult().data)).toEqual([
      'Water the plants',
      'Call the bank',
    ]);
  });

  it('marks a list nobody watches stale, so the next query loads it again', async () => {
    await client.query(todoQueries.list(BASE_URL));

    await new MutationObserver(client, todoMutations.add(BASE_URL)).mutate(
      'Pay rent',
    );

    expect(client.getQueryState(todoKeys.list(BASE_URL))?.isInvalidated).toBe(
      true,
    );
    expect(titles(await client.query(todoQueries.list(BASE_URL)))).toContain(
      'Pay rent',
    );
  });

  it('rejects when the refetch after the change fails', async () => {
    watchList();
    await client.query(todoQueries.list(BASE_URL));
    server.use(
      http.get(
        `${BASE_URL}/todos`,
        () => new HttpResponse(null, { status: 500 }),
        { once: true },
      ),
    );

    await expect(
      new MutationObserver(client, todoMutations.add(BASE_URL)).mutate(
        'Pay rent',
      ),
    ).rejects.toThrow(/HTTP 500/);
  });

  it('rejects and keeps the cached list when the change itself fails', async () => {
    await client.query(todoQueries.list(BASE_URL));
    server.use(
      http.post(
        `${BASE_URL}/todos`,
        () => new HttpResponse(null, { status: 500 }),
        { once: true },
      ),
    );

    await expect(
      new MutationObserver(client, todoMutations.add(BASE_URL)).mutate(
        'Pay rent',
      ),
    ).rejects.toThrow(/HTTP 500/);
    expect(client.getQueryState(todoKeys.list(BASE_URL))?.isInvalidated).toBe(
      false,
    );
  });
});
