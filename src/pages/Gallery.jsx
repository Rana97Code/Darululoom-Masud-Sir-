import { useEffect, useState } from 'react';
import { Image, X, ZoomIn } from 'lucide-react';
import PageHeader from '../components/common/PageHeader';
import Section from '../components/common/Section';
import FilterBar from '../components/common/FilterBar';
import ScrollReveal from '../components/common/ScrollReveal';
import ActionButton from '../components/common/ActionButton';
import { BlurFilterGrid, BlurFilterItem } from '../components/common/MotionPrimitives';
import useFilter from '../hooks/useFilter';
import { photos } from '../data/content';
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

export default function Gallery() {
  const filter = useFilter(photos);
  const [open, setOpen] = useState(null);
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const t = useT();

  // Reset pagination to 15 whenever filter results change
  useEffect(() => {
    setVisibleCount(PAGE_SIZE);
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

  const visiblePhotos = filter.found.slice(0, visibleCount);
  const hasMore = visibleCount < filter.found.length;

  return (
    <>
      <ScrollReveal immediate>
        <PageHeader path="/gallery" intro="galleryIntro" />
      </ScrollReveal>

      <ScrollReveal>
        <Section>
          <FilterBar {...filter} />

          <BlurFilterGrid
            className="grid gallery-grid"
            // batchKey={filter.animBatch}
            staggerStep={0.07}
          >
            {visiblePhotos.map((p, idx) => {
              const baseId = p.id ?? p.src ?? idx;
              const renderKey = `${filter.animBatch}-${baseId}`;
              return (
                <BlurFilterItem
                  key={renderKey}
                  itemKey={renderKey}
                  as="button"
                  type="button"
                  index={idx}
                  className="tile card-tone-emerald"
                  softStart
                  slow
                  onClick={() => setOpen(p)}
                >
                  <div className="tile-media">
                    <Photo p={p} eager />
                    <span className="tile-zoom" aria-hidden="true">
                      <ZoomIn size={18} />
                    </span>
                  </div>
                  <span className="tile-title">{t(p.title)}</span>
                </BlurFilterItem>
              );
            })}
          </BlurFilterGrid>

          {!filter.isFiltering && !filter.found.length && (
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
                {t('showMore') !== 'showMore' ? t('showMore') : 'Show More'}
              </ActionButton>
            </div>
          )}
        </Section>
      </ScrollReveal>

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