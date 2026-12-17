import { useMemo, useState } from 'react';
import { matches } from '../utils/helpers';

export function useCatalog(products) {
  const [query, setQuery] = useState('');
  const [categoryId, setCategory] = useState('');
  const [lowOnly, setLowOnly] = useState(false);
  const rows = useMemo(() => {
    const filtered = products.filter(
      item =>
        (!categoryId || item.categoryId === categoryId) &&
        (!lowOnly || item.quantity <= 5) &&
        (matches(item.name, query) || matches(item.sku, query)),
    );
    return lowOnly
      ? filtered.sort((a, b) => a.quantity - b.quantity)
      : filtered;
  }, [products, categoryId, lowOnly, query]);
  function clear() {
    setQuery('');
    setCategory('');
    setLowOnly(false);
  }
  return {
    rows,
    query,
    setQuery,
    categoryId,
    setCategory,
    lowOnly,
    setLowOnly,
    clear,
  };
}
