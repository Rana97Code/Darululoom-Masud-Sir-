import { CalendarDays, ChevronDown } from 'lucide-react';
import useFilter from '../../hooks/useFilter';
import useSmoothDisclosure from '../../hooks/useSmoothDisclosure';
import { getStaggerDelayMs } from '../../styles/motion';
import FilterBar from './FilterBar';
import useT from '../../hooks/useT';

function PostDetailsItem({ post, animBatch, idx, t }) {
  const { containerRef, isOpen, toggle } = useSmoothDisclosure(false);

  return (
    <details
      ref={containerRef}
      key={`${animBatch}-${post.id ?? idx}`}
      className={`card card-tone-sand filter-card-enter smooth-disclosure${isOpen ? ' is-expanded' : ''}`}
      style={{ '--card-delay': `${getStaggerDelayMs(idx)}ms` }}
    >
      <summary onClick={toggle}>
        {post.image && (
          <img className="cover" src={post.image} alt="" loading="lazy" decoding="async" />
        )}
        <small>
          <CalendarDays size={15} /> <bdi>{post.date}</bdi>, {t(post.category)}
        </small>
        <h3>{t(post.title)}</h3>
        <ChevronDown className="chev" />
      </summary>
      <div className="smooth-disclosure__panel">
        <div className="smooth-disclosure__inner">
          <div className="smooth-disclosure__body">
            <p>{t(post.text)}</p>
          </div>
        </div>
      </div>
    </details>
  );
}

export default function PostList({ posts, className }) {
  const filter = useFilter(posts);
  const t = useT();

  return (
    <>
      <FilterBar {...filter} />
      <div
        className={`${className || ''} filter-results${filter.isFiltering ? ' is-filtering' : ' is-ready'}`}
        data-filter-batch={filter.animBatch}
      >
        {filter.found.map((p, idx) => (
          <PostDetailsItem
            key={`${filter.animBatch}-${p.id ?? idx}`}
            post={p}
            animBatch={filter.animBatch}
            idx={idx}
            t={t}
          />
        ))}
      </div>
      {!filter.isFiltering && !filter.found.length && (
        <p className="empty-msg">{t('noMatch')}</p>
      )}
    </>
  );
}