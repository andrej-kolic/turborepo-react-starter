import { act, renderHook } from '@testing-library/react';
import { UseScroller } from '../hooks';

const FETCH_DELAY = 1000;

async function fetchPage(result: { current: ReturnType<typeof UseScroller> }) {
  await act(async () => {
    const pending = result.current.fetchNext();
    await vi.advanceTimersByTimeAsync(FETCH_DELAY);
    await pending;
  });
}

describe('UseScroller', () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.spyOn(console, 'log').mockImplementation(() => {});
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.restoreAllMocks();
  });

  it('loadsFirstPage_whenMountedAgainAfterTwoRequests', async () => {
    const firstVisit = renderHook(() => UseScroller());
    await fetchPage(firstVisit.result);
    await fetchPage(firstVisit.result);
    firstVisit.unmount();

    const secondVisit = renderHook(() => UseScroller());
    await fetchPage(secondVisit.result);

    expect(secondVisit.result.current.state.status).toBe('idle');
    expect(secondVisit.result.current.state.items).toHaveLength(10);
  });
});
