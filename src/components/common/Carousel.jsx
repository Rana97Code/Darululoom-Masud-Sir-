import { useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import useT from '../../hooks/useT';

export default function Carousel({ children }) {
  const ref = useRef(null);
  const t = useT();
  const isRtl = t.lang === 'ar';
  const go = (d) => {
    const dirFactor = isRtl ? -d : d;
    ref.current.scrollBy({ left: dirFactor * ref.current.clientWidth * 0.8, behavior: 'smooth' });
  };
  return (
    <div className="carousel">
      <div className="track" ref={ref}>{children}</div>
      <div className="arrows">
        <button onClick={() => go(-1)} aria-label={t('previous')}><ChevronLeft size={18} /></button>
        <button onClick={() => go(1)} aria-label={t('next')}><ChevronRight size={18} /></button>
      </div>
    </div>
  );
}
