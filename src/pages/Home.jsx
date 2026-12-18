import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router';
import Async from '../components/common/Async';
import Section from '../components/common/Section';
import Carousel from '../components/common/Carousel';
import NoticeBoard from '../components/home/NoticeBoard';
import PhotoGallery from '../components/home/PhotoGallery';
import Stats from '../components/home/Stats';
import ScrollReveal from '../components/common/ScrollReveal';
import { homeApi } from '../services/endpoints';
import { useAsyncData } from '../hooks/useAsyncData';
import useT from '../hooks/useT';

const HERO_SLIDE_INTERVAL_MS = 4500;

function HeroSlider({ hero, fallbackSlides = [] }) {
  const t = useT();

  const slides = useMemo(() => {
    const raw = Array.isArray(hero?.images) && hero.images.length
      ? hero.images
      : [hero?.image, ...fallbackSlides];
    return [...new Set(raw.filter(Boolean))];
  }, [hero, fallbackSlides]);

  const [activeIdx, setActiveIdx] = useState(0);

  useEffect(() => {
    setActiveIdx(0);
  }, [slides.length]);

  useEffect(() => {
    if (slides.length <= 1) return;
    const timer = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % slides.length);
    }, HERO_SLIDE_INTERVAL_MS);
    return () => clearInterval(timer);
  }, [slides.length]);

  return (
    <section className="heroban heroban-slider">
      <div className="heroban-slides" aria-hidden="true">
        {slides.map((src, idx) => (
          <div
            key={`${src}-${idx}`}
            className={`heroban-slide${idx === activeIdx ? ' is-active' : ''}`}
            style={{ backgroundImage: `url(${src})` }}
          />
        ))}
        <div className="heroban-overlay" />
      </div>

      <ScrollReveal immediate className="wrap hero-reveal heroban-content">
        <h1>{t(hero.title)}</h1>
        <p>{t(hero.text)}</p>
      </ScrollReveal>

      {slides.length > 1 && (
        <div className="heroban-dots" role="tablist" aria-label="Hero slides">
          {slides.map((_, idx) => (
            <button
              key={idx}
              type="button"
              role="tab"
              aria-selected={idx === activeIdx}
              aria-label={`Slide ${idx + 1}`}
              className={`heroban-dot${idx === activeIdx ? ' is-active' : ''}`}
              onClick={() => setActiveIdx(idx)}
            />
          ))}
        </div>
      )}
    </section>
  );
}

export default function Home() {
  const t = useT();

  const heroQ = useAsyncData(homeApi.getHero, []);
  const facilitiesQ = useAsyncData(homeApi.getFacilities, []);
  const noticesQ = useAsyncData(homeApi.getNotices, []);
  const eventsQ = useAsyncData(homeApi.getEvents, []);
  const programsQ = useAsyncData(homeApi.getPrograms, []);
  const galleryQ = useAsyncData(homeApi.getGallery, []);
  const statsQ = useAsyncData(homeApi.getStats, []);

  const fallbackSlides = [
    ...(programsQ.data || []).map((p) => p.image),
    ...(galleryQ.data?.photos || []).map((p) => p.image),
  ].filter(Boolean);

  return (
    <>
      <Async query={heroQ}>
        {(hero) => <HeroSlider hero={hero} fallbackSlides={fallbackSlides} />}
      </Async>

      <ScrollReveal>
        <Section title="ourFacilities" tint>
          <Async query={facilitiesQ}>
            {(facilities) => (
              <Carousel>
                {facilities.map((f, i) => (
                  <article
                    key={f.id ?? i}
                    className={`slide pcard pad card-tone-${['emerald', 'sand', 'sky'][i % 3]}`}
                  >
                    <h3>{t(f.title)}</h3>
                    <p>{t(f.text)}</p>
                  </article>
                ))}
              </Carousel>
            )}
          </Async>
        </Section>
      </ScrollReveal>

      <ScrollReveal delay={80}>
        <Section>
          <div className="two">
            <Async query={noticesQ}>
              {(notices) => <NoticeBoard title="latestNotices" items={notices} tone="sand" />}
            </Async>
            <Async query={eventsQ}>
              {(events) => <NoticeBoard title="latestEvents" items={events} tone="sky" />}
            </Async>
          </div>
        </Section>
      </ScrollReveal>

      <ScrollReveal delay={80}>
        <Section title="ourPrograms" tint>
          <Async query={programsQ}>
            {(programs) => (
              <Carousel>
                {programs.map((p, i) => (
                  <article
                    key={p.id ?? i}
                    className={`slide third pcard card-tone-${['emerald', 'sky', 'sand'][i % 3]}`}
                  >
                    {p.image ? (
                      <img src={p.image} alt={t(p.title)} loading="lazy" decoding="async" />
                    ) : (
                      <div className="noimg">{t('noImage')}</div>
                    )}
                    <h3>{t(p.title)}</h3>
                    <Link className="btn solid" to="/admission">
                      {t('admissionInfo')}
                    </Link>
                  </article>
                ))}
              </Carousel>
            )}
          </Async>
        </Section>
      </ScrollReveal>

      <ScrollReveal delay={80}>
        <Section title="photoGallery">
          <Async query={galleryQ}>
            {(gallery) => <PhotoGallery {...gallery} />}
          </Async>
        </Section>
      </ScrollReveal>

      <ScrollReveal delay={80}>
        <Section title="currentStats" tint>
          <Async query={statsQ}>
            {(stats) => <Stats items={stats} />}
          </Async>
        </Section>
      </ScrollReveal>
    </>
  );
}