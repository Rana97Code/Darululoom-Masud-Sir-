import { useEffect, useMemo, useState } from 'react';
import ActionButton from '../common/ActionButton';
import { BlurFilterGrid, BlurFilterItem } from '../common/MotionPrimitives';
import useT from '../../hooks/useT';

const PAGE_SIZE = 12;

export default function PhotoGallery({ tabs, photos }) {
  const [tab, setTab] = useState(null);
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const t = useT();

  const matched = useMemo(
    () => (tab ? photos.filter((p) => p.tab === tab) : photos),
    [photos, tab]
  );

  const handleTabClick = (id) => {
    setTab((current) => (id === current ? null : id));
  };

  useEffect(() => {
    setVisibleCount(PAGE_SIZE);
  }, [tab]);

  const visiblePhotos = matched.slice(0, visibleCount);
  const hasMore = visibleCount < matched.length;

  return (
    <>
      <div className="tabs">
        {tabs.map((tb) => {
          const id = typeof tb === 'string' ? tb : tb.id;
          const label = typeof tb === 'string' ? tb : t(tb.label);
          return (
            <ActionButton
              key={id}
              variant="chip"
              effect="fade-click"
              active={id === tab}
              onClick={() => handleTabClick(id)}
            >
              {label}
            </ActionButton>
          );
        })}
      </div>

      <BlurFilterGrid
        as="div"
        filterKey={tab ?? 'ALL'}
      >
        <div className={`photos card-tone-ivory${visiblePhotos.length <= 4 ? ' is-short' : ''}`}>
          {visiblePhotos.map((p, idx) => {
            const key = p.id ?? p.image ?? idx;
            const motionKey = `${tab ?? 'ALL'}-${key}`;
            return (
              <BlurFilterItem
                key={motionKey}
                itemKey={motionKey}
                index={idx}
                className="photo-item"
                softStart
                slow
                useBlur={false}
              >
                <img
                  src={p.image}
                  alt={p.title ? t(p.title) : ''}
                  loading={idx < 4 ? 'eager' : 'lazy'}
                  fetchPriority={idx === 0 ? 'high' : 'auto'}
                  decoding="async"
                />
              </BlurFilterItem>
            );
          })}
        </div>
      </BlurFilterGrid>

      {matched.length === 0 && <p className="empty-msg">{t('noDataFound')}</p>}

      {hasMore && (
        <div className="center" style={{ marginTop: 28 }}>
          <ActionButton
            variant="outline"
            effect="fade-click"
            onClick={() => setVisibleCount((count) => count + PAGE_SIZE)}
          >
            {t('showMore') !== 'showMore' ? t('showMore') : 'Load More'}
          </ActionButton>
        </div>
      )}
    </>
  );
}
