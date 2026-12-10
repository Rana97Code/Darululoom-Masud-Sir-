import { Link } from 'react-router';
import { site, nav } from '../../data/content';
import useT from '../../hooks/useT';

export default function Hero() {
  const t = useT();
  return (
    <section className="hero">
      <img className="skyline" src="/images/hero.svg" alt="" />
      <div className="arch">
        <p className="arabic" lang="ar" dir="rtl">{site.name[2]}</p>
        <h1>{t(site.name)}</h1>
        <p>{t(['দ্বীনি শিক্ষা ও আদর্শ জীবন গঠনের প্রতিষ্ঠান', site.about, 'تعليم إسلامي وتربية متكاملة'])}</p>
        <div className="actions">
          <Link className="btn gold" to="/admission">{t(nav[2][1])}</Link>
          <Link className="btn" to="/notice">{t(nav[3][1])}</Link>
        </div>
      </div>
    </section>
  );
}
