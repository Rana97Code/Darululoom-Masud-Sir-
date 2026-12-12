import { UserRound } from 'lucide-react';
import PageHeader from '../components/common/PageHeader';
import Section from '../components/common/Section';
import FilterBar from '../components/common/FilterBar';
import useFilter from '../hooks/useFilter';
import { staff } from '../data/content';
import useT from '../hooks/useT';

const tones = ['emerald', 'sky', 'sand'];

export default function Staff() {
  const filter = useFilter(staff);
  const t = useT();
  return (
    <>
      <PageHeader path="/man-power" intro="staffIntro" />
      <Section>
        <FilterBar {...filter} />
        <ul className="grid">
          {filter.found.map((p, idx) => (
            <li key={idx} className={`card center card-tone-${tones[idx % 3]}`}>
              <span className="icon"><UserRound size={34} /></span>
              <h3>{t(p.title)}</h3>
              <b>{t(p.category)}</b>
              <p>{t(p.text)}</p>
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
}
