import { useState } from 'react';
import { Camera, Image, X } from 'lucide-react';
import PageHeader from '../components/common/PageHeader';
import Section from '../components/common/Section';
import FilterBar from '../components/common/FilterBar';
import useFilter from '../hooks/useFilter';
import { photos } from '../data/content';

const Photo = ({ p }) => (p.src ? <img src={p.src} alt={p.title} /> : <Image size={48} aria-hidden="true" />);

export default function Gallery() {
  const filter = useFilter(photos);
  const [open, setOpen] = useState(null);
  return (
    <>
      <PageHeader path="/gallery" icon={Camera} intro="Moments from the campus, classes and events." />
      <Section>
        <FilterBar {...filter} />
        <div className="grid">{filter.found.map((p) => (
          <button key={p.title} className="tile" onClick={() => setOpen(p)}><Photo p={p} /><span>{p.title}</span></button>
        ))}</div>
      </Section>
      {open && (
        <div className="lightbox" role="dialog" aria-label={open.title} onClick={() => setOpen(null)} onKeyDown={(e) => e.key === 'Escape' && setOpen(null)}>
          <button className="chip" autoFocus aria-label="Close"><X /></button>
          <Photo p={open} /><p>{open.title}</p>
        </div>
      )}
    </>
  );
}
