import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import Async from '../components/common/Async';
import PageHeader from '../components/common/PageHeader';
import Section from '../components/common/Section';
import FilterBar from '../components/common/FilterBar';
import ActionButton from '../components/common/ActionButton';
import useFilter from '../hooks/useFilter';
import { directoryApi } from '../services/endpoints';
import { useAsyncData } from '../hooks/useAsyncData';
import { SMOOTH_EASE } from '../components/common/MotionPrimitives';
import useT from '../hooks/useT';

const PAGE_SIZE = 15;

function StudentsContent({ students }) {
  const filter = useFilter(students);
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const reduced = useReducedMotion();
  const t = useT();

  useEffect(() => {
    setVisibleCount(PAGE_SIZE);
  }, [filter.animBatch]);

  const visibleStudents = filter.found.slice(0, visibleCount);
  const hasMore = visibleCount < filter.found.length;

  return (
    <>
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
          <motion.tbody
            key={filter.animBatch}
            initial={reduced ? { opacity: 0 } : { opacity: 0, filter: 'blur(8px)' }}
            animate={reduced ? { opacity: 1 } : { opacity: 1, filter: 'blur(0px)' }}
            transition={{ duration: reduced ? 0.15 : 0.65, ease: SMOOTH_EASE }}
          >
            {visibleStudents.map((s, idx) => (
              <tr key={`${filter.animBatch}-${s.id ?? s.roll ?? 'student'}-${idx}`}>
                <td><bdi>{s.roll}</bdi></td>
                <td>{t(s.title)}</td>
                <td>{t(s.category)}</td>
              </tr>
            ))}
          </motion.tbody>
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
    </>
  );
}

export default function Students() {
  const studentsQ = useAsyncData(directoryApi.getStudents, []);

  return (
    <>
      <PageHeader path="/student-profile" intro="studentsIntro" />
      <Section>
        <Async query={studentsQ}>
          {(students) => <StudentsContent students={students} />}
        </Async>
      </Section>
    </>
  );
}