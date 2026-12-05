import { useState } from 'react';
import { useCursorFetcher, type Fetcher } from '../../hooks/use-cursor-fetcher';

const PAGE_SIZE = 10;
const TOTAL_ITEMS = 22;
const FETCH_DELAY = 1000;

export type ItemDto = {
  id: number;
  name: string;
};

/**
 * Demo Fetcher that simulates paginated data with a fixed delay.
 * Honors AbortSignal and rejects every third request it makes to exercise
 * error handling; each fetcher counts its own requests.
 */
export function createFakeFetchItems(): Fetcher<ItemDto, number> {
  let requestCount = 0;

  return async function (cursor, pageSize, signal) {
    if (signal?.aborted) {
      throw new DOMException('Aborted', 'AbortError');
    }

    const items: ItemDto[] = [];

    const startCursor = cursor ?? 0;
    requestCount++;

    if (requestCount % 3 === 0) {
      return Promise.reject(new Error('Simulated fetch error'));
    }

    if (startCursor >= TOTAL_ITEMS) {
      return Promise.resolve({
        items: [],
        nextCursor: null,
      });
    }

    const endCursor = Math.min(startCursor + pageSize - 1, TOTAL_ITEMS - 1);

    for (let i = startCursor; i <= endCursor; i++) {
      items.push({ id: i, name: `Item ${i + 1}` });
    }

    const nextCursor = endCursor >= TOTAL_ITEMS - 1 ? null : endCursor + 1;

    // cancellable delay
    await new Promise<void>((resolve, reject) => {
      const onAbort = () => {
        clearTimeout(timeoutId);
        reject(new DOMException('Aborted', 'AbortError'));
      };
      const timeoutId = setTimeout(() => {
        signal?.removeEventListener('abort', onAbort);
        resolve();
      }, FETCH_DELAY);

      signal?.addEventListener('abort', onAbort, { once: true });
    });

    return Promise.resolve({
      items,
      nextCursor,
    });
  };
}

export function UseScroller() {
  // One fetcher per mounted Scroller, so each visit starts counting from 1.
  const [fetchItems] = useState(createFakeFetchItems);
  return useCursorFetcher(fetchItems, PAGE_SIZE);
}
