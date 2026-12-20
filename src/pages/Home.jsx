import { useEffect, useMemo, useState } from 'react';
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

function HeroSlide({ slide, index, active }) {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);

  return (
    <div className={`heroban-slide${active ? ' is-active' : ''}`}>
      {!loaded && (
        <div
          className={`hero-image-skeleton${failed ? ' is-failed' : ''}`}
          aria-hidden="true"
        />
      )}
      <img
        className={`heroban-image${loaded ? ' is-loaded' : ''}`}
        src={slide.image_url}
        alt=""
        aria-hidden="true"
        loading={index === 0 ? 'eager' : 'lazy'}
        fetchPriority={index === 0 ? 'high' : 'auto'}
        decoding="async"
        onLoad={() => setLoaded(true)}
        onError={() => setFailed(true)}
      />
    </div>
  );
}

function HeroSlider({ hero = [] }) {
  const t = useT();

  const slides = useMemo(() => {
    return Array.isArray(hero) ? hero.filter((slide) => slide?.image_url) : [];
  }, [hero]);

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
        {slides.map((slide, idx) => (
          <HeroSlide
            key={`${slide.image_url}-${idx}`}
            slide={slide}
            index={idx}
            active={idx === activeIdx}
          />
        ))}
        <div className="heroban-overlay" />
      </div>

      <ScrollReveal immediate className="wrap hero-reveal heroban-content">
        <h1>{t(slides[activeIdx]?.title)}</h1>
        <p>{t(slides[activeIdx]?.text)}</p>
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
  const galleryQ = useAsyncData(homeApi.getGallery, []);
  const statsQ = useAsyncData(homeApi.getStats, []);

  return (
    <>
      {heroQ.isLoading ? (
        <section
          className="heroban heroban-slider"
          role="status"
          aria-label={t('loading')}
          aria-busy="true"
        >
          <div className="heroban-slides" aria-hidden="true">
            <div className="heroban-slide is-active">
              <div className="hero-image-skeleton" />
            </div>
            <div className="heroban-overlay" />
          </div>
        </section>
      ) : (
        <Async query={heroQ}>
          {(hero) => <HeroSlider hero={hero} />}
        </Async>
      )}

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
