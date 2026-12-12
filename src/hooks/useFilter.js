import { useState, useMemo } from 'react';
import useT from './useT';

export default function useFilter(items) {
  const t = useT();
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('ALL');

  const categories = useMemo(() => {
    const rawCats = [...new Set(items.map((i) => t(i.category)))];
    return ['ALL', ...rawCats];
  }, [items, t.lang]);

  const activeCategory = categories.includes(category) ? category : 'ALL';

  const found = items.filter((i) => {
    const catLabel = t(i.category);
    const matchesCat = activeCategory === 'ALL' || catLabel === activeCategory;
    const searchable = `${t(i.title)} ${t(i.text ?? '')}`.toLowerCase();
    return matchesCat && searchable.includes(query.toLowerCase());
  });

  return {
    found,
    query,
    setQuery,
    category: activeCategory,
    setCategory,
    categories,
  };
}
