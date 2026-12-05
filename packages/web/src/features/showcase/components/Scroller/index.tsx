import React from 'react';
import { useScroller, type ItemDto } from './hooks/use-scroller';
import { DynamicList } from '@repo/ui';

import type { ListItem } from '@repo/ui/DynamicList/index.js';

export function Scroller() {
  const { state, fetchNext, abortFetch } = useScroller();

  return (
    <DynamicList
      data-testid="scroller"
      items={state.items.map(
        (item: ItemDto) =>
          ({
            id: String(item.id),
            content: item.name,
          }) satisfies ListItem,
      )}
      listStatus={state.status}
      fetchNext={fetchNext}
      abortFetch={abortFetch}
    />
  );
}
