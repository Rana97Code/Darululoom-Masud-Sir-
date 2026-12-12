import { useState } from 'react';
import { Image, X } from 'lucide-react';
import PageHeader from '../components/common/PageHeader';
import Section from '../components/common/Section';
import FilterBar from '../components/common/FilterBar';
import useFilter from '../hooks/useFilter';
import { photos } from '../data/content';
import useT from '../hooks/useT';

function Photo({ p }) {
  const t = useT();
  return p.src ? <img src={p.src} alt={t(p.title)} /> : <Image size={48} aria-hidden="true" />;
}

export default function Gallery() {
  const filter = useFilter(photos);
  const [open, setOpen] = useState(null);
  const t = useT();
  return (
    <>
      <PageHeader path="/gallery" intro="galleryIntro" />
      <Section>
        <FilterBar {...filter} />
        <div className="grid">
          {filter.found.map((p, idx) => (
            <button key={idx} className="tile card-tone-emerald" onClick={() => setOpen(p)}>
              <Photo p={p} />
              <span>{t(p.title)}</span>
            </button>
          ))}
        </div>
      </Section>
      {open && (
        <div
          className="lightbox"
          role="dialog"
          aria-label={t(open.title)}
          onClick={() => setOpen(null)}
          onKeyDown={(e) => e.key === 'Escape' && setOpen(null)}
        >
          <button className="chip" autoFocus aria-label={t('close')}><X /></button>
          <Photo p={open} />
          <p>{t(open.title)}</p>
        </div>
      )}
    </>
  );
}
