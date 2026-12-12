import { Search } from 'lucide-react';
import useT from '../../hooks/useT';

export default function FilterBar({ query, setQuery, category, setCategory, categories }) {
  const t = useT();
  return (
    <div className="filters">
      {categories.map((c) => (
        <button
          key={c}
          className="chip"
          aria-pressed={c === category}
          onClick={() => setCategory(c)}
        >
          {c === 'ALL' ? t('all') : c}
        </button>
      ))}
      <label className="search">
        <Search size={18} />
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={t('search')}
          aria-label={t('search')}
        />
      </label>
    </div>
  );
}
