import { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import Async from '../components/common/Async';
import PageHeader from '../components/common/PageHeader';
import Section from '../components/common/Section';
import FilterBar from '../components/common/FilterBar';
import ActionButton from '../components/common/ActionButton';
import AnimatedModal from '../components/common/AnimatedModal';
import { BlurFilterGrid, BlurFilterItem } from '../components/common/MotionPrimitives';
import useFilter from '../hooks/useFilter';
import { directoryApi } from '../services/endpoints';
import { useAsyncData } from '../hooks/useAsyncData';
import useT from '../hooks/useT';

const tones = ['emerald', 'sky', 'sand'];
const PAGE_SIZE = 12;
const DEFAULT_AVATAR = '/images/person.svg';

const label = (t, key, fallback) => (t(key) !== key ? t(key) : fallback);

function getInitials(name = '') {
  const cleaned = String(name).trim();
  if (!cleaned) return 'ST';

  const parts = cleaned.split(/\s+/).filter(Boolean);
  if (parts.length >= 2) {
    return `${Array.from(parts[0])[0] ?? ''}${Array.from(parts[1])[0] ?? ''}`.toUpperCase();
  }
  return Array.from(cleaned).slice(0, 2).join('').toUpperCase();
}

function getStudentDetails(student, t) {
  return [
    { key: 'regCode', fallback: 'Reg Code', value: student.regCode },
    { key: 'rollNo', fallback: 'Roll No', value: student.roll },
    { key: 'class', fallback: 'Class', value: t(student.category) },
    { key: 'batch', fallback: 'Batch', value: student.batch },
    { key: 'bloodGroup', fallback: 'Blood Group', value: student.bloodGroup },
    { key: 'group', fallback: 'Group', value: student.group },
    { key: 'session', fallback: 'Session', value: student.session },
    { key: 'shift', fallback: 'Shift', value: student.shift },
  ];
}

function StudentAvatar({ src, name, alt, className, badgeClassName = '' }) {
  const [failed, setFailed] = useState(false);
  const initials = getInitials(name ?? alt);
  const resolvedSrc = !failed && src ? src : DEFAULT_AVATAR;

  return (
    <span className="student-avatar-box">
      <img
        src={resolvedSrc}
        alt={alt}
        className={className}
        loading="lazy"
        onError={() => setFailed(true)}
      />
      {/* <span className={`student-avatar-initials ${badgeClassName}`} aria-hidden="true">
        {initials}
      </span> */}
    </span>
  );
}

function StudentModal({ student, t, onClose }) {
  useEffect(() => {
    if (!student) return undefined;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [student, onClose]);

  const details = student ? getStudentDetails(student, t) : [];

  return (
    <AnimatedModal
      open={Boolean(student)}
      onClose={onClose}
      aria-labelledby="student-modal-title"
      panelClassName="card-tone-ivory student-modal"
    >
      {student && (
        <>
        <button
          type="button"
          className="student-modal__close"
          aria-label="Close modal"
          onClick={onClose}
        >
          <X size={20} />
        </button>

        <div className="student-modal__header">
          <StudentAvatar
            src={student.image}
            name={t(student.title)}
            alt={t(student.title)}
            className="student-modal__avatar"
            badgeClassName="student-avatar-initials--lg"
          />
          <div>
            <h3 id="student-modal-title">{t(student.title)}</h3>
            <b>{t(student.category)}</b>
          </div>
        </div>

        <dl className="student-modal__grid">
          {details.map(({ key, fallback, value }) => (
            <div key={key} className="student-modal__item">
              <dt>{label(t, key, fallback)}</dt>
              <dd><bdi>{value ?? 'NA'}</bdi></dd>
            </div>
          ))}
        </dl>
        </>
      )}
    </AnimatedModal>
  );
}

function StudentsContent({ students }) {
  const filter = useFilter(students);
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [selectedStudent, setSelectedStudent] = useState(null);
  const t = useT();

  useEffect(() => {
    setVisibleCount(PAGE_SIZE);
  }, [filter.animBatch]);

  const visibleStudents = filter.found.slice(0, visibleCount);
  const hasMore = visibleCount < filter.found.length;

  return (
    <>
      <FilterBar {...filter} />

      <BlurFilterGrid
        as="div"
        filterKey={filter.animBatch}
      >
        <ul className="grid profile-grid">
          {visibleStudents.map((s, idx) => {
            const key = s.id ?? s.regCode ?? idx;
            const motionKey = `${filter.animBatch}-${key}`;
            return (
              <BlurFilterItem
                key={motionKey}
                itemKey={motionKey}
                index={idx}
                as="li"
                useBlur={false}
                className={`card center card-tone-${tones[idx % 3]} student-card--clickable`}
              >
                <button
                  type="button"
                  className="student-card-trigger"
                  onClick={() => setSelectedStudent(s)}
                >
                  <span className="icon student-avatar-wrap">
                    <StudentAvatar
                      src={s.image}
                      name={t(s.title)}
                      alt={t(s.title)}
                      className="student-avatar"
                    />
                  </span>
                  <h3>{t(s.title)}</h3>
                  <b>{t(s.category)}</b>
                  <p>
                    {label(t, 'rollNo', 'Roll No')}: <bdi>{s.roll}</bdi> · {label(t, 'shift', 'Shift')}: <bdi>{s.shift ?? 'NA'}</bdi>
                  </p>
                </button>
              </BlurFilterItem>
            );
          })}
        </ul>
      </BlurFilterGrid>

      <StudentModal
        student={selectedStudent}
        t={t}
        onClose={() => setSelectedStudent(null)}
      />

      {!filter.isFiltering && !filter.found.length && (
        <p className="empty-msg">
          {label(t, 'noMatch', 'No students found.')}
        </p>
      )}

      {hasMore && (
        <div className="center" style={{ marginTop: 28 }}>
          <ActionButton
            variant="outline"
            effect="fade-click"
            onClick={() => setVisibleCount((prev) => prev + PAGE_SIZE)}
          >
            {label(t, 'showMore', 'Show More')}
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
