import { createFakeFetchItems } from '../hooks/use-scroller';

const FETCH_DELAY = 1000;
const PAGE_SIZE = 10;

describe('createFakeFetchItems', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.restoreAllMocks();
  });

  it('rejectsWithAbortErrorAtOnce_whenSignalAlreadyAborted', async () => {
    const controller = new AbortController();
    controller.abort();

    const result = createFakeFetchItems()(
      undefined,
      PAGE_SIZE,
      controller.signal,
    );

    await expect(result).rejects.toMatchObject({ name: 'AbortError' });
    expect(vi.getTimerCount()).toBe(0);
  });

  it('leavesNoAbortListener_whenDelayEnds', async () => {
    const { signal } = new AbortController();
    const added = vi.spyOn(signal, 'addEventListener');
    const removed = vi.spyOn(signal, 'removeEventListener');
    const fetchItems = createFakeFetchItems();

    for (const cursor of [undefined, PAGE_SIZE]) {
      const result = fetchItems(cursor, PAGE_SIZE, signal);
      await vi.advanceTimersByTimeAsync(FETCH_DELAY);
      await result;
    }

    expect(added).toHaveBeenCalledTimes(2);
    expect(removed.mock.calls).toEqual(
      added.mock.calls.map(([type, listener]) => [type, listener]),
    );
  });
});
