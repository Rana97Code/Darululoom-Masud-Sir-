import { useEffect, useMemo, useRef, useState } from 'react';
import ActionButton from '../common/ActionButton';
import useT from '../../hooks/useT';
import { getStaggerDelayMs, MOTION } from '../../styles/motion';

export default function PhotoGallery({ tabs, photos }) {
  const [tab, setTab] = useState(null);
  const [isFiltering, setIsFiltering] = useState(false);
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

    setIsFiltering(true);
    setTab(nextTab);

    timerRef.current = setTimeout(() => {
      setShown(nextTab ? photos.filter((p) => p.tab === nextTab) : photos);
      setAnimBatch((prev) => prev + 1);
      setIsFiltering(false);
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

      <div
        className={`photos card-tone-ivory filter-results ${
          isFiltering ? 'is-filtering' : 'is-ready'
        }`}
      >
        {shown.map((p, idx) => (
          <img
            key={`${animBatch}-${p.id ?? idx}`}
            src={p.image}
            alt=""
            loading="lazy"
            decoding="async"
            className="filter-card-enter"
            style={{ '--card-delay': `${getStaggerDelayMs(idx)}ms` }}
          />
        ))}
      </div>
    </>
  );
}