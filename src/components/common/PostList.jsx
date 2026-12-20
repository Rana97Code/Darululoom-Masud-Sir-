import { useState } from 'react';
import { CalendarDays } from 'lucide-react';
import useFilter from '../../hooks/useFilter';
import FilterBar from './FilterBar';
import { BlurFilterGrid, BlurFilterItem, MotionDisclosure } from './MotionPrimitives';
import useT from '../../hooks/useT';

function PostDetailsItem({ post, idx, isOpen, onToggle, t }) {
  const summaryContent = (
    <>
      {post.image && (
        <img className="cover" src={post.image} alt="" loading="lazy" decoding="async" />
      )}
      <small>
        <CalendarDays size={15} /> <bdi>{post.date}</bdi>, {t(post.category)}
      </small>
      <h3>{t(post.title)}</h3>
    </>
  );

  return (
    <BlurFilterItem
      itemKey={post.id ?? idx}
      className="card card-tone-sand"
    >
      <MotionDisclosure
        isOpen={isOpen}
        onToggle={onToggle}
        className="post-disclosure"
        summaryContent={summaryContent}
      >
        <p>{t(post.text)}</p>
      </MotionDisclosure>
    </BlurFilterItem>
  );
}

export default function PostList({ posts, className }) {
  const filter = useFilter(posts);
  const [openKey, setOpenKey] = useState(null);
  const t = useT();

  const handleToggle = (key) => {
    setOpenKey((prev) => (prev === key ? null : key));
  };

  return (
    <>
      <FilterBar {...filter} />
      <BlurFilterGrid
        className={className || 'grid'}
        batchKey={filter.animBatch}
        staggerStep={0.08}
      >
        {filter.found.map((p, idx) => {
          const itemKey = p.id ?? idx;
          return (
            <PostDetailsItem
              key={itemKey}
              post={p}
              idx={idx}
              isOpen={openKey === itemKey}
              onToggle={() => handleToggle(itemKey)}
              t={t}
            />
          );
        })}
      </BlurFilterGrid>
      {!filter.isFiltering && !filter.found.length && <p className="empty-msg">{t('noDataFound')}</p>}
    </>
  );
}
