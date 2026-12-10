import { BookOpen } from 'lucide-react';
import PageHeader from '../components/common/PageHeader';
import Section from '../components/common/Section';
import FilterBar from '../components/common/FilterBar';
import useFilter from '../hooks/useFilter';
import { students } from '../data/content';

export default function Students() {
  const filter = useFilter(students);
  return (
    <>
      <PageHeader path="/student-profile" icon={BookOpen} intro="Find a student by name or division." />
      <Section>
        <FilterBar {...filter} />
        <div className="scroll">
          <table>
            <thead><tr><th>Roll</th><th>Name</th><th>Division</th></tr></thead>
            <tbody>{filter.found.map((s) => <tr key={s.roll}><td>{s.roll}</td><td>{s.title}</td><td>{s.category}</td></tr>)}</tbody>
          </table>
        </div>
      </Section>
    </>
  );
}
