import { useEffect, useState } from 'react';
import { Image, X, ZoomIn } from 'lucide-react';
import PageHeader from '../components/common/PageHeader';
import Section from '../components/common/Section';
import FilterBar from '../components/common/FilterBar';
import ScrollReveal from '../components/common/ScrollReveal';
import useFilter from '../hooks/useFilter';
import { photos } from '../data/content';
import useT from '../hooks/useT';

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
  const t = useT();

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

  return (
    <>
      <ScrollReveal immediate>
        <PageHeader path="/gallery" intro="galleryIntro" />
      </ScrollReveal>

      <ScrollReveal>
        <Section>
          <FilterBar {...filter} />
          <div className="grid gallery-grid">
            {filter.found.map((p, idx) => (
              <button
                key={idx}
                type="button"
                className="tile card-tone-emerald"
                onClick={() => setOpen(p)}
              >
                <div className="tile-media">
                  <Photo p={p} />
                  <span className="tile-zoom" aria-hidden="true">
                    <ZoomIn size={18} />
                  </span>
                </div>
                <span className="tile-title">{t(p.title)}</span>
              </button>
            ))}
          </div>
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