import { Link } from 'react-router';
import Async from '../components/common/Async';
import Section from '../components/common/Section';
import Carousel from '../components/common/Carousel';
import NoticeBoard from '../components/home/NoticeBoard';
import PhotoGallery from '../components/home/PhotoGallery';
import Stats from '../components/home/Stats';
import { useGetHomeQuery } from '../services/api';
import useT from '../hooks/useT';

export default function Home() {
  const t = useT();
  return (
    <Async query={useGetHomeQuery()}>
      {(d) => (
        <>
          <section className="heroban" style={{ backgroundImage: `linear-gradient(#051f1a88,#051f1abb),url(${d.hero.image})` }}>
            <div className="wrap">
              <h1>{t(d.hero.title)}</h1>
              <p>{t(d.hero.text)}</p>
            </div>
          </section>
          <Section title="ourFacilities" tint>
            <Carousel>
              {d.facilities.map((f, i) => (
                <article key={i} className={`slide pcard pad card-tone-${['emerald', 'sand', 'sky'][i % 3]}`}>
                  <h3>{t(f.title)}</h3>
                  <p>{t(f.text)}</p>
                </article>
              ))}
            </Carousel>
          </Section>
          <Section>
            <div className="two">
              <NoticeBoard title="latestNotices" items={d.notices} tone="sand" />
              <NoticeBoard title="latestEvents" items={d.events} tone="sky" />
            </div>
          </Section>
          <Section title="ourPrograms" tint>
            <Carousel>
              {d.programs.map((p, i) => (
                <article key={i} className={`slide third pcard card-tone-${['emerald', 'sky', 'sand'][i % 3]}`}>
                  {p.image ? <img src={p.image} alt={t(p.title)} loading="lazy" /> : <div className="noimg">{t('noImage')}</div>}
                  <h3>{t(p.title)}</h3>
                  <Link className="btn solid" to="/admission">{t('admissionInfo')}</Link>
                </article>
              ))}
            </Carousel>
          </Section>
          <Section title="photoGallery">
            <PhotoGallery {...d.gallery} />
          </Section>
          <Section title="currentStats" tint>
            <Stats items={d.stats} />
          </Section>
        </>
      )}
    </Async>
  );
}
