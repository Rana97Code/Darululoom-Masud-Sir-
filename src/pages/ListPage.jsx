import { useState } from 'react';
import { Search } from 'lucide-react';
import Section from '../components/common/Section';
import CardGrid from '../components/common/CardGrid';
import useT from '../hooks/useT';

export default function ListPage({ title, items, searchable }) {
  const [query, setQuery] = useState('');
  const t = useT();
  const found = items.filter((i) => `${i.title} ${i.text}`.toLowerCase().includes(query.toLowerCase()));
  return (
    <Section title={t(title)}>
      {searchable && (
        <label className="search"><Search size={18} />
          <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search" aria-label="Search" />
        </label>
      )}
      {found.length ? <CardGrid items={found} /> : <p>Nothing matches. Try a shorter word.</p>}
    </Section>
  );
}
