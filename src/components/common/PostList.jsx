import { CalendarDays, ChevronDown } from 'lucide-react';
import useFilter from '../../hooks/useFilter';
import FilterBar from './FilterBar';

export default function PostList({ posts, className }) {
  const filter = useFilter(posts);
  return (
    <>
      <FilterBar {...filter} />
      <div className={className}>
        {filter.found.map((p) => (
          <details key={p.title} className="card">
            <summary>
              {p.image && <img className="cover" src={p.image} alt="" />}
              <small><CalendarDays size={15} /> {p.date}, {p.category}</small>
              <h3>{p.title}</h3><ChevronDown className="chev" />
            </summary>
            <p>{p.text}</p>
          </details>
        ))}
      </div>
      {!filter.found.length && <p>Nothing matches. Try another word or category.</p>}
    </>
  );
}
