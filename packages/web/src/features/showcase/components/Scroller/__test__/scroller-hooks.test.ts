import { act, renderHook } from '@testing-library/react';
import { useScroller } from '../hooks/use-scroller';

const FETCH_DELAY = 1000;

async function fetchPage(result: { current: ReturnType<typeof useScroller> }) {
  await act(async () => {
    const pending = result.current.fetchNext();
    await vi.advanceTimersByTimeAsync(FETCH_DELAY);
    await pending;
  });
}

describe('useScroller', () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.spyOn(console, 'log').mockImplementation(() => {});
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.restoreAllMocks();
  });

  it('loadsFirstPage_whenMountedAgainAfterTwoRequests', async () => {
    const firstVisit = renderHook(() => useScroller());
    await fetchPage(firstVisit.result);
    await fetchPage(firstVisit.result);
    firstVisit.unmount();

    const secondVisit = renderHook(() => useScroller());
    await fetchPage(secondVisit.result);

    expect(secondVisit.result.current.state.status).toBe('idle');
    expect(secondVisit.result.current.state.items).toHaveLength(10);
  });
});
