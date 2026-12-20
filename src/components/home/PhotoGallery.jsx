import { useMemo, useState } from 'react';
import ActionButton from '../common/ActionButton';
import { BlurFilterGrid, BlurFilterItem } from '../common/MotionPrimitives';
import useT from '../../hooks/useT';

export default function PhotoGallery({ tabs, photos }) {
  const [tab, setTab] = useState(null);
  const t = useT();

  const matched = useMemo(
    () => (tab ? photos.filter((p) => p.tab === tab) : photos),
    [photos, tab]
  );

  const handleTabClick = (id) => {
    setTab((current) => (id === current ? null : id));
  };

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
        <div className="photos card-tone-ivory">
          {matched.map((p, idx) => {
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
    </>
  );
}
