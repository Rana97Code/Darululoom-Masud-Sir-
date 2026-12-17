import { useCallback, useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import useT from '../../hooks/useT';

function smoothScrollTrack(track, deltaX, duration = 560) {
  if (!track || !deltaX) return;

  const prefersReduced =
    typeof window !== 'undefined' &&
    window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (prefersReduced) {
    track.scrollLeft += deltaX;
    return;
  }

  if (track._smoothScrollRaf) {
    cancelAnimationFrame(track._smoothScrollRaf);
  }

  const startLeft = track.scrollLeft;
  const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth);
  const targetLeft = Math.max(0, Math.min(maxScroll, startLeft + deltaX));
  const distance = targetLeft - startLeft;

  if (Math.abs(distance) < 1) return;

  const startTime = performance.now();

  const easeInOutCubic = (t) =>
    t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

  const step = (now) => {
    const elapsed = now - startTime;
    const progress = Math.min(1, elapsed / duration);
    track.scrollLeft = startLeft + distance * easeInOutCubic(progress);

    if (progress < 1) {
      track._smoothScrollRaf = requestAnimationFrame(step);
    } else {
      track._smoothScrollRaf = null;
    }
  };

  track._smoothScrollRaf = requestAnimationFrame(step);
}

export default function Carousel({ children }) {
  const ref = useRef(null);
  const rafRef = useRef(null);
  const t = useT();
  const isRtl = t.lang === 'ar';

  const updateFocusCards = useCallback(() => {
    const track = ref.current;
    if (!track) return;

    const items = Array.from(track.children);
    if (!items.length) return;

    const trackRect = track.getBoundingClientRect();
    const trackCenter = trackRect.left + trackRect.width / 2;

    let closestItem = null;
    let closestDist = Infinity;

    const distances = items.map((el) => {
      const rect = el.getBoundingClientRect();
      const itemCenter = rect.left + rect.width / 2;
      const dist = Math.abs(trackCenter - itemCenter);
      if (dist < closestDist) {
        closestDist = dist;
        closestItem = el;
      }
      return { el, dist };
    });

    const maxFadeSpan = Math.max(trackRect.width * 0.65, 180);

    distances.forEach(({ el, dist }) => {
      const isCenter = el === closestItem;
      const normalized = Math.min(1, dist / maxFadeSpan);
      const opacity = isCenter ? 1 : Math.max(0.32, 0.72 - normalized * 0.4);
      const scale = isCenter ? 1 : Math.max(0.94, 0.985 - normalized * 0.045);

      el.classList.toggle('is-focused', isCenter);
      el.classList.toggle('is-faded', !isCenter);
      el.style.setProperty('--carousel-opacity', opacity.toFixed(3));
      el.style.setProperty('--carousel-scale', scale.toFixed(3));
    });
  }, []);

  useEffect(() => {
    const track = ref.current;
    if (!track) return;

    const scheduleUpdate = () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      rafRef.current = requestAnimationFrame(updateFocusCards);
    };

    scheduleUpdate();
    track.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate, { passive: true });

    const observer =
      typeof MutationObserver !== 'undefined'
        ? new MutationObserver(scheduleUpdate)
        : null;

    if (observer) {
      observer.observe(track, { childList: true, subtree: true });
    }

    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      if (track._smoothScrollRaf) cancelAnimationFrame(track._smoothScrollRaf);
      track.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
      if (observer) observer.disconnect();
    };
  }, [children, updateFocusCards]);


  const go = (d) => {
    const track = ref.current;
    if (!track) return;
    const dirFactor = isRtl ? -d : d;
    const stepDistance = dirFactor * Math.max(240, track.clientWidth * 0.8);
    smoothScrollTrack(track, stepDistance, 900);
  };


  return (
    <div className="carousel">
      <div className="track" ref={ref}>
        {children}
      </div>
      <div className="arrows">
        <button type="button" onClick={() => go(-1)} aria-label={t('previous')}>
          <ChevronLeft size={18} />
        </button>
        <button type="button" onClick={() => go(1)} aria-label={t('next')}>
          <ChevronRight size={18} />
        </button>
      </div>
    </div>
  );
}