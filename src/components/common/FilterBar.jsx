import { Search, X } from 'lucide-react';
import ActionButton from './ActionButton';
import useT from '../../hooks/useT';

export default function FilterBar({
  query,
  setQuery,
  category,
  setCategory,
  categories,
  buttonVariant = 'chip',
  buttonEffect = 'fade-click',
  extraActions = null,
}) {
  const t = useT();

  return (
    <div className="filters">
      <div className="filter-chips" role="group" aria-label={t('all')}>
        {categories.map((c) => (
          <ActionButton
            key={c}
            variant={buttonVariant}
            effect={buttonEffect}
            active={c === category}
            onClick={() => setCategory(c)}
          >
            {c === 'ALL' ? t('all') : c}
          </ActionButton>
        ))}
      </div>

      <label className="search">
        <Search size={18} aria-hidden="true" />
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={t('search')}
          aria-label={t('search')}
        />
        {query && (
          <ActionButton
            variant="icon"
            effect="fade-click"
            className="search-clear"
            icon={<X size={15} />}
            aria-label={t('close') !== 'close' ? t('close') : 'Clear search'}
            onClick={() => setQuery('')}
          />
        )}
      </label>

      {extraActions}
    </div>
  );
}