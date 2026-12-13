import { CalendarDays, ChevronDown } from 'lucide-react';
import useFilter from '../../hooks/useFilter';
import FilterBar from './FilterBar';
import useT from '../../hooks/useT';

export default function PostList({ posts, className }) {
  const filter = useFilter(posts);
  const t = useT();
  return (
    <>
      <FilterBar {...filter} />
      <div className={className}>
        {filter.found.map((p, idx) => (
          <details key={idx} className="card card-tone-sand">
            <summary>
              {p.image && <img className="cover" src={p.image} alt="" loading="lazy"  decoding="async"  />}
              <small><CalendarDays size={15} /> <bdi>{p.date}</bdi>, {t(p.category)}</small>
              <h3>{t(p.title)}</h3>
              <ChevronDown className="chev" />
            </summary>
            <p>{t(p.text)}</p>
          </details>
        ))}
      </div>
      {!filter.found.length && <p className="empty-msg">{t('noMatch')}</p>}
    </>
  );
}
