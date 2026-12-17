import { useState, useMemo, useEffect } from 'react';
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

  const found = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((i) => {
      const catLabel = t(i.category);
      const matchesCat = activeCategory === 'ALL' || catLabel === activeCategory;
      const searchable = `${t(i.title)} ${t(i.text ?? '')}`.toLowerCase();
      return matchesCat && searchable.includes(q);
    });
  }, [items, activeCategory, query, t.lang]);

  const [animBatch, setAnimBatch] = useState(0);
  const filterKey = `${activeCategory}__${query.trim().toLowerCase()}__${t.lang}`;

  useEffect(() => {
    setAnimBatch((prev) => prev + 1);
  }, [filterKey]);

  return {
    found,
    isFiltering: false,
    animBatch,
    query,
    setQuery,
    category: activeCategory,
    setCategory,
    categories,
  };
}