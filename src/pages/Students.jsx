import { useEffect, useState } from 'react';
import PageHeader from '../components/common/PageHeader';
import Section from '../components/common/Section';
import FilterBar from '../components/common/FilterBar';
import ActionButton from '../components/common/ActionButton';
import useFilter from '../hooks/useFilter';
import { getStaggerDelayMs } from '../styles/motion';
import { students } from '../data/content';
import useT from '../hooks/useT';

const PAGE_SIZE = 15;

export default function Students() {
  const filter = useFilter(students);
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const t = useT();

  // Reset pagination to 15 whenever filter results change
  useEffect(() => {
    setVisibleCount(PAGE_SIZE);
  }, [filter.animBatch]);

  const visibleStudents = filter.found.slice(0, visibleCount);
  const hasMore = visibleCount < filter.found.length;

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
            <tbody
              className={`filter-results ${
                filter.isFiltering ? 'is-filtering' : 'is-ready'
              }`}
            >
              {visibleStudents.map((s, idx) => (
                <tr
                  key={`${filter.animBatch}-${s.roll ?? idx}`}
                  className="filter-card-enter"
                  style={{ '--card-delay': `${getStaggerDelayMs(idx % PAGE_SIZE)}ms` }}
                >
                  <td><bdi>{s.roll}</bdi></td>
                  <td>{t(s.title)}</td>
                  <td>{t(s.category)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filter.found.length === 0 && !filter.isFiltering && (
          <p className="empty-msg">
            {t('noResults') !== 'noResults' ? t('noResults') : 'No students found.'}
          </p>
        )}

        {hasMore && (
          <div className="center" style={{ marginTop: 28 }}>
            <ActionButton
              variant="outline"
              effect="fade-click"
              onClick={() => setVisibleCount((prev) => prev + PAGE_SIZE)}
            >
              {t('showMore') !== 'showMore' ? t('showMore') : 'Show More'}
            </ActionButton>
          </div>
        )}
      </Section>
    </>
  );
}