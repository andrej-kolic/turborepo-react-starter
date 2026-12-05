import { useEffect, useEffectEvent, useRef } from 'react';
import type { ListStatus } from './index';

type ListObserverOptions = {
  listStatus: ListStatus;
  fetchNext: () => Promise<void>;
  abortFetch: () => void;
};

/**
 * Watches the list container with an IntersectionObserver: shows items as they
 * scroll into view, and calls fetchNext when the trigger button does. On
 * unmount, disconnects the observer and calls abortFetch to cancel in-flight
 * loads. Returns the ref to put on the container.
 */
export function useListObserver({
  listStatus,
  fetchNext,
  abortFetch,
}: ListObserverOptions) {
  const containerRef = useRef<HTMLDivElement>(null);

  const doFetch = useEffectEvent(async () => {
    if (listStatus === 'loading') return;
    await fetchNext();
  });

  useEffect(() => {
    if (!containerRef.current) return;
    const container = containerRef.current;

    const options: IntersectionObserverInit = {
      root: container,
      rootMargin: '0px',
      threshold: 1,
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        const element = entry.target as HTMLElement;
        if (entry.isIntersecting) {
          if (element.classList.contains('DynamicList__trigger')) {
            console.log('Trigger is visible, load more items...');
            void doFetch();
          } else {
            element.classList.add('DynamicList__item--visible');
          }
        } else {
          element.classList.remove('DynamicList__item--visible');
        }
      });
    }, options);

    const items = container.querySelectorAll('.DynamicList__item');
    items.forEach((item) => {
      observer.observe(item);
    });

    if (listStatus === 'idle') {
      const trigger = container.querySelector('.DynamicList__trigger');
      if (trigger) observer.observe(trigger);
    }

    return () => {
      observer.disconnect();
      abortFetch();
    };
  }, [listStatus, abortFetch]);

  return containerRef;
}
