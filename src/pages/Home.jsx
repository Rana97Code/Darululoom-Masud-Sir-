import { Link } from 'react-router';
import Hero from '../components/home/Hero';
import Section from '../components/common/Section';
import CardGrid from '../components/common/CardGrid';
import { facilities, notices, events, programs, stats } from '../data/content';
import useT from '../hooks/useT';

const blocks = [
  [['আমাদের সুবিধাসমূহ', 'Our facilities', 'مرافقنا'], facilities],
  [['সর্বশেষ নোটিশ', 'Latest notices', 'آخر الإعلانات'], notices, '/notice'],
  [['সর্বশেষ আয়োজন', 'Latest events', 'آخر الفعاليات'], events, '/notice'],
  [['আমাদের বিভাগসমূহ', 'Our programs', 'برامجنا'], programs],
];

export default function Home() {
  const t = useT();
  return (
    <>
      <Hero />
      {blocks.map(([title, items, more], i) => (
        <Section key={title[1]} title={t(title)} tint={i % 2}>
          <CardGrid items={items} />
          {more && <Link className="more" to={more}>{t(['আরও দেখুন', 'See more', 'المزيد'])}</Link>}
        </Section>
      ))}
      <Section title={t(['বর্তমান পরিসংখ্যান', 'Our strength', 'إحصائيات'])}>
        <dl className="grid stats">
          {stats.map((s) => <div key={s.label}><dt><s.icon size={20} /> {s.label}</dt><dd>{s.value}</dd></div>)}
        </dl>
      </Section>
    </>
  );
}
