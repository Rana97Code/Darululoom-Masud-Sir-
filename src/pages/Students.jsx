import PageHeader from '../components/common/PageHeader';
import Section from '../components/common/Section';
import FilterBar from '../components/common/FilterBar';
import useFilter from '../hooks/useFilter';
import { students } from '../data/content';
import useT from '../hooks/useT';

export default function Students() {
  const filter = useFilter(students);
  const t = useT();
  return (
    <>
      <PageHeader path="/student-profile" intro="studentsIntro" />
      <Section>
        <FilterBar {...filter} />
        <div className="scroll card-tone-ivory">
          <table>
            <thead>
              <tr>
                <th>{t('roll')}</th>
                <th>{t('studentName')}</th>
                <th>{t('division')}</th>
              </tr>
            </thead>
            <tbody>
              {filter.found.map((s) => (
                <tr key={s.roll}>
                  <td><bdi>{s.roll}</bdi></td>
                  <td>{t(s.title)}</td>
                  <td>{t(s.category)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>
    </>
  );
}
