import { getLogger } from '@repo/commons';
import { useCallback, useState } from 'react';

const log = getLogger('web:showcase:use-cursor-fetcher');

export type FetchResult<T, C> = {
  items: T[];
  nextCursor: C | null;
};

/** Async fetch function for cursor pagination. */
export type Fetcher<T, C> = (
  cursor: C | undefined,
  pageSize: number,
  signal?: AbortSignal,
) => Promise<FetchResult<T, C>>;

export type Status =
  | 'idle'
  | 'loading'
  | 'aborted'
  | 'success'
  | 'error'
  | 'done';

/**
 * Discriminated union of pagination status, accumulated items, and error/abort
 * metadata.
 */
export type State<T, C> =
  | { status: 'idle'; items: T[]; nextCursor: C | undefined }
  | {
      status: 'loading';
      items: T[];
      currentCursor: C | undefined;
      abortController: AbortController;
    }
  | { status: 'aborted'; items: T[]; nextCursor: C | undefined }
  | { status: 'error'; items: T[]; nextCursor: C | undefined; message: string }
  | { status: 'done'; items: T[] };

/**
 * Cursor-based pagination hook that loads pages via fetch, merges items, and
 * exposes fetchNext and abortFetch.
 * Ignores duplicate calls while loading or after completion.
 */
export const useCursorFetcher = <T, C>(
  fetch: Fetcher<T, C>,
  pageSize: number,
) => {
  const [state, setState] = useState<State<T, C>>({
    status: 'idle',
    items: [],
    nextCursor: undefined,
  });

  const fetchNext = useCallback(async () => {
    log.debug('fetchNext called', state);

    if (state.status == 'loading' || state.status === 'done') {
      return;
    }

    // TODO: Abort any ongoing fetch?

    const previousState = state;
    const abortController = new AbortController();
    setState({
      status: 'loading',
      items: state.items,
      currentCursor: state.nextCursor,
      abortController,
    });

    try {
      const data = await fetch(
        state.nextCursor,
        pageSize,
        abortController.signal,
      );
      const newItems = [...state.items, ...data.items];

      // log.debug('fetchNext succeeded', data, newItems);

      if (data.nextCursor === null) {
        setState({ status: 'done', items: newItems });
      } else {
        setState({
          status: 'idle',
          items: newItems,
          nextCursor: data.nextCursor,
        });
      }
    } catch (e) {
      if (e instanceof Error && e.name === 'AbortError') {
        log.debug('fetchNext aborted');
        setState({
          status: 'aborted',
          items: previousState.items,
          nextCursor: previousState.nextCursor,
        });
        return;
      }
      log.error(e);
      setState({
        status: 'error',
        items: state.items,
        nextCursor: state.nextCursor,
        message: e instanceof Error ? e.message : String(e),
      });
    }
  }, [fetch, pageSize, state]);

  const abortFetch = useCallback(() => {
    log.debug('abortFetch called', state);
    if (state.status !== 'loading') {
      return;
    }

    state.abortController.abort();
  }, [state]);

  return {
    fetchNext,
    abortFetch,
    state,
  };
};
