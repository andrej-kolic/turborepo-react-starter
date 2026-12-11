import { getLogger } from '@repo/commons';
import { useCallback, useState } from 'react';

const log = getLogger('web:showcase:use-cursor-fetcher');

export interface FetchResult<T, C> {
  items: T[];
  nextCursor: C | null;
}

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
 * Loads a list one page at a time with `fetch`, each page starting at the
 * cursor the previous page returned, and keeps every item loaded so far.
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
    /**
     * Loads the next page and appends its items. Does nothing while a page is
     * loading or after the last page.
     */
    fetchNext,
    /**
     * Cancels the page being loaded; `state.status` becomes `'aborted'` once
     * the request stops.
     */
    abortFetch,
    /**
     * The items loaded so far and a `status`: `'idle'`, `'loading'`,
     * `'aborted'`, `'error'` (with a `message`) or `'done'` after the last
     * page.
     */
    state,
  };
};
