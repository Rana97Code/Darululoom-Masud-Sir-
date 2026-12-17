import { useEffect, useMemo, useRef, useState } from 'react';
import ActionButton from '../common/ActionButton';
import { BlurFilterGrid, BlurFilterItem } from '../common/MotionPrimitives';
import useT from '../../hooks/useT';
import { MOTION } from '../../styles/motion';

export default function PhotoGallery({ tabs, photos }) {
  const [tab, setTab] = useState(null);
  const [animBatch, setAnimBatch] = useState(0);
  const timerRef = useRef(null);
  const t = useT();

  const matched = useMemo(
    () => (tab ? photos.filter((p) => p.tab === tab) : photos),
    [photos, tab]
  );

  const [shown, setShown] = useState(matched);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const handleTabClick = (id) => {
    const nextTab = id === tab ? null : id;
    if (timerRef.current) clearTimeout(timerRef.current);

    setTab(nextTab);

    timerRef.current = setTimeout(() => {
      setShown(nextTab ? photos.filter((p) => p.tab === nextTab) : photos);
      setAnimBatch((prev) => prev + 1);
      timerRef.current = null;
    }, MOTION.filter.delayMs);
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
        className="photos card-tone-ivory"
        // batchKey={animBatch}
        staggerStep={0.07}
      >
        {shown.map((p, idx) => {
          const key = `${animBatch}-${p.id ?? idx}`;
          return (
            <BlurFilterItem
              key={key}
              itemKey={key}
              index={idx}
              className="photo-item"
              softStart
              slow
            >
              <img
                src={p.image}
                alt={p.title ? t(p.title) : ''}
                loading="eager"
                decoding="async"
              />
            </BlurFilterItem>
          );
        })}
      </BlurFilterGrid>
    </>
  );
}