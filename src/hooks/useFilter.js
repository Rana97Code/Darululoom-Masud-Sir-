import { useState } from 'react';

export default function useFilter(items) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');
  const categories = ['All', ...new Set(items.map((i) => i.category))];
  const found = items.filter((i) =>
    (category === 'All' || i.category === category) &&
    `${i.title} ${i.text ?? ''}`.toLowerCase().includes(query.toLowerCase()));
  return { found, query, setQuery, category, setCategory, categories };
}
