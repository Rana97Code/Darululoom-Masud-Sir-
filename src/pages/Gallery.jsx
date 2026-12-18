import { useEffect, useState } from 'react';
import { Image, X, ZoomIn } from 'lucide-react';
import Async from '../components/common/Async';
import PageHeader from '../components/common/PageHeader';
import Section from '../components/common/Section';
import FilterBar from '../components/common/FilterBar';
import ScrollReveal from '../components/common/ScrollReveal';
import ActionButton from '../components/common/ActionButton';
import { BlurFilterGrid, BlurFilterItem } from '../components/common/MotionPrimitives';
import useFilter from '../hooks/useFilter';
import { directoryApi } from '../services/endpoints';
import { useAsyncData } from '../hooks/useAsyncData';
import useT from '../hooks/useT';

const PAGE_SIZE = 15;

function Photo({ p, eager = false }) {
  const t = useT();
  return p.src ? (
    <img
      src={p.src}
      alt={t(p.title)}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
    />
  ) : (
    <Image size={48} aria-hidden="true" />
  );
}

function GalleryContent({ photos }) {
  const safePhotos = Array.isArray(photos) ? photos : [];
  const filter = useFilter(safePhotos);
  const [open, setOpen] = useState(null);
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const t = useT();

  // Reset pagination to 15 and close any stale lightbox whenever filter/batch changes
  useEffect(() => {
    setVisibleCount(PAGE_SIZE);
    setOpen(null);
  }, [filter.animBatch]);

  useEffect(() => {
    if (!open) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e) => {
      if (e.key === 'Escape') setOpen(null);
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  const filteredPhotos = Array.isArray(filter.found) ? filter.found : [];
  const visiblePhotos = filteredPhotos.slice(0, visibleCount);
  const hasMore = visibleCount < filteredPhotos.length;

  return (
    <>
      <FilterBar {...filter} />

      <BlurFilterGrid
        key={filter.animBatch}
        className="grid gallery-grid"
        batchKey={filter.animBatch}
        staggerStep={0.07}
      >
      {visiblePhotos.map((p, idx) => {
        const itemKey = p.id != null ? `${p.id}-${idx}` : `${p.src ?? 'photo'}-${idx}`;
        return (
          <BlurFilterItem
            key={itemKey}
            itemKey={itemKey}
            as="button"
            type="button"
            index={idx}
            className="tile card-tone-emerald"
            softStart
            slow
            onClick={() => setOpen(p)}
          >
            <div className="tile-media">
              <Photo p={p} />
              <span className="tile-zoom" aria-hidden="true">
                <ZoomIn size={18} />
              </span>
            </div>
            <span className="tile-title">{t(p.title)}</span>
          </BlurFilterItem>
        );
      })}
      </BlurFilterGrid>

      {!filter.isFiltering && filteredPhotos.length === 0 && (
        <p className="empty-msg">
          {t('noMatch') !== 'noMatch' ? t('noMatch') : 'No photos found.'}
        </p>
      )}

      {hasMore && (
        <div className="center" style={{ marginTop: 28 }}>
          <ActionButton
            variant="outline"
            effect="fade-click"
            onClick={() => setVisibleCount((prev) => prev + PAGE_SIZE)}
          >
            {t('loadMore') !== 'loadMore'
              ? t('loadMore')
              : t('showMore') !== 'showMore'
                ? t('showMore')
                : 'Load More'}
          </ActionButton>
        </div>
      )}

      {open && (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={t(open.title)}
          onClick={() => setOpen(null)}
        >
          <div className="lightbox-box" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="lightbox-close"
              autoFocus
              onClick={() => setOpen(null)}
              aria-label={t('close') !== 'close' ? t('close') : 'Close'}
              title={t('close') !== 'close' ? t('close') : 'Close'}
            >
              <X size={22} />
            </button>

            <div className="lightbox-media">
              <Photo p={open} eager />
            </div>

            <p className="lightbox-caption">{t(open.title)}</p>
          </div>
        </div>
      )}
    </>
  );
}

export default function Gallery() {
  const photosQ = useAsyncData(directoryApi.getPhotos, []);

  return (
    <>
      <ScrollReveal immediate>
        <PageHeader path="/gallery" intro="galleryIntro" />
      </ScrollReveal>

      <ScrollReveal>
        <Section>
          <Async query={photosQ}>
            {(photos) => <GalleryContent photos={photos} />}
          </Async>
        </Section>
      </ScrollReveal>
    </>
  );
}