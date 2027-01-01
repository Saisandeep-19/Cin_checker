
import { useEffect, useMemo, useState } from "react";

export function useBatchedItems<T>(
  items: T[],
  batchSize: number = 100
) {
  const [visibleCount, setVisibleCount] = useState(batchSize);

  useEffect(() => {
    setVisibleCount(batchSize);
  }, [items, batchSize]);

  const visibleItems = useMemo(
    () => items.slice(0, visibleCount),
    [items, visibleCount]
  );

  const showMore = () => {
    setVisibleCount((current) =>
      Math.min(current + batchSize, items.length)
    );
  };

  return {
    visibleItems,
    visibleCount: visibleItems.length,
    totalCount: items.length,
    hasMore: visibleItems.length < items.length,
    showMore,
  };
}
