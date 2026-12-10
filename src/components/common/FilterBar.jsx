import { Search } from 'lucide-react';

export default function FilterBar({ query, setQuery, category, setCategory, categories }) {
  return (
    <div className="filters">
      {categories.map((c) => (
        <button key={c} className="chip" aria-pressed={c === category} onClick={() => setCategory(c)}>{c}</button>
      ))}
      <label className="search"><Search size={18} />
        <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search" aria-label="Search" />
      </label>
    </div>
  );
}
