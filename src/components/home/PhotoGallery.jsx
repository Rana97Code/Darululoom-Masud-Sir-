import { useState } from 'react';
import useT from '../../hooks/useT';

export default function PhotoGallery({ tabs, photos }) {
  const [tab, setTab] = useState(null);
  const t = useT();
  const shown = tab ? photos.filter((p) => p.tab === tab) : photos;
  return (
    <>
      <div className="tabs">
        {tabs.map((tb) => {
          const id = typeof tb === 'string' ? tb : tb.id;
          const label = typeof tb === 'string' ? tb : t(tb.label);
          return (
            <button key={id} aria-pressed={id === tab} onClick={() => setTab(id === tab ? null : id)}>
              {label}
            </button>
          );
        })}
      </div>
      <div className="photos card-tone-ivory">
        {shown.map((p) => <img key={p.id} src={p.image} alt="" loading="lazy"  decoding="async"  />)}
      </div>
    </>
  );
}
