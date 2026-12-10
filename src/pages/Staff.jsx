import { UsersRound, UserRound } from 'lucide-react';
import PageHeader from '../components/common/PageHeader';
import Section from '../components/common/Section';
import FilterBar from '../components/common/FilterBar';
import useFilter from '../hooks/useFilter';
import { staff } from '../data/content';

export default function Staff() {
  const filter = useFilter(staff);
  return (
    <>
      <PageHeader path="/man-power" icon={UsersRound} intro="The people who teach and care for our students." />
      <Section>
        <FilterBar {...filter} />
        <ul className="grid">{filter.found.map((p) => (
          <li key={p.title} className="card center"><span className="icon"><UserRound size={34} /></span><h3>{p.title}</h3><b>{p.category}</b><p>{p.text}</p></li>
        ))}</ul>
      </Section>
    </>
  );
}
