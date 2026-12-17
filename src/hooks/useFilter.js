import { useState, useMemo, useEffect } from 'react';
import useT from './useT';
import { MOTION } from '../styles/motion';

export default function useFilter(items, delayMs = MOTION.filter.delayMs) {
  const t = useT();
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('ALL');

  const categories = useMemo(() => {
    const rawCats = [...new Set(items.map((i) => t(i.category)))];
    return ['ALL', ...rawCats];
  }, [items, t.lang]);

  const activeCategory = categories.includes(category) ? category : 'ALL';

  const matched = useMemo(() => {
    const q = query.toLowerCase();
    return items.filter((i) => {
      const catLabel = t(i.category);
      const matchesCat = activeCategory === 'ALL' || catLabel === activeCategory;
      const searchable = `${t(i.title)} ${t(i.text ?? '')}`.toLowerCase();
      return matchesCat && searchable.includes(q);
    });
  }, [items, activeCategory, query, t.lang]);

  const [found, setFound] = useState(matched);
  const [isFiltering, setIsFiltering] = useState(false);
  const [animBatch, setAnimBatch] = useState(0);

  const matchSignature = useMemo(
    () =>
      JSON.stringify(
        matched.map((item, i) => item.id ?? item.roll ?? item.title ?? item.date ?? i)
      ),
    [matched]
  );

  useEffect(() => {
    setIsFiltering(true);

    const timer = setTimeout(() => {
      setFound(matched);
      setAnimBatch((prev) => prev + 1);
      setIsFiltering(false);
    }, delayMs);

    return () => clearTimeout(timer);
  }, [matchSignature, matched, delayMs]);

  return {
    found,
    isFiltering,
    animBatch,
    query,
    setQuery,
    category: activeCategory,
    setCategory,
    categories,
  };
}