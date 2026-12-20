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
const PAGE_SIZE = 15;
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

function StaffAvatar({ src, name, alt, className, badgeClassName = '' }) {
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

function getStaffDetails(member, t) {
  const entries = [
    { key: 'department', fallback: 'Department', value: member.department ? t(member.department) : null },
    { key: 'designation', fallback: 'Designation', value: member.designation && member.designation !== member.category ? t(member.designation) : null },
    { key: 'idCode', fallback: 'ID / Code', value: member.regCode ?? member.code ?? member.id },
    { key: 'shift', fallback: 'Shift', value: member.shift },
    { key: 'bloodGroup', fallback: 'Blood Group', value: member.bloodGroup },
    { key: 'phone', fallback: 'Phone', value: member.phone },
    { key: 'email', fallback: 'Email', value: member.email },
    { key: 'joinedAt', fallback: 'Joined', value: member.joinedAt },
  ];

  return entries.filter((item) => item.value !== undefined && item.value !== null && item.value !== '');
}

function StaffModal({ member, t, onClose }) {
  useEffect(() => {
    if (!member) return undefined;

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
  }, [member, onClose]);

  const details = member ? getStaffDetails(member, t) : [];
  const summaryText = member?.text ? t(member.text) : '';

  return (
    <AnimatedModal
      open={Boolean(member)}
      onClose={onClose}
      aria-labelledby="staff-modal-title"
      panelClassName="card-tone-ivory student-modal"
    >
      {member && (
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
          <StaffAvatar
            src={member.image}
            name={t(member.title)}
            alt={t(member.title)}
            className="student-modal__avatar"
            badgeClassName="student-avatar-initials--lg"
          />
          <div>
            <h3 id="staff-modal-title">{t(member.title)}</h3>
            <b>{t(member.category)}</b>
          </div>
        </div>

        {summaryText && <p className="staff-modal__summary">{summaryText}</p>}

        {details.length > 0 && (
          <dl className="student-modal__grid">
            {details.map(({ key, fallback, value }) => (
              <div key={key} className="student-modal__item">
                <dt>{label(t, key, fallback)}</dt>
                <dd><bdi>{value}</bdi></dd>
              </div>
            ))}
          </dl>
        )}
        </>
      )}
    </AnimatedModal>
  );
}

function StaffContent({ staff }) {
  const filter = useFilter(staff);
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [selectedStaff, setSelectedStaff] = useState(null);
  const t = useT();

  // Reset pagination to 15 whenever filter results change
  useEffect(() => {
    setVisibleCount(PAGE_SIZE);
  }, [filter.animBatch]);

  const visibleStaff = filter.found.slice(0, visibleCount);
  const hasMore = visibleCount < filter.found.length;

  return (
    <>
      <FilterBar {...filter} />

      <BlurFilterGrid
        as="div"
        filterKey={filter.animBatch}
      >
        <ul className="grid">
          {visibleStaff.map((p, idx) => {
            const key = p.id ?? idx;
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
                  onClick={() => setSelectedStaff(p)}
                >
                  <span className="icon student-avatar-wrap">
                    <StaffAvatar
                      src={p.image}
                      name={t(p.title)}
                      alt={t(p.title)}
                      className="student-avatar"
                    />
                  </span>
                  <h3>{t(p.title)}</h3>
                  <b>{t(p.category)}</b>
                  <p>{t(p.text)}</p>
                </button>
              </BlurFilterItem>
            );
          })}
        </ul>
      </BlurFilterGrid>

      <StaffModal
        member={selectedStaff}
        t={t}
        onClose={() => setSelectedStaff(null)}
      />

      {!filter.isFiltering && !filter.found.length && (
        <p className="empty-msg">
          {label(t, 'noMatch', 'No staff found.')}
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

export default function Staff() {
  const staffQ = useAsyncData(directoryApi.getStaff, []);

  return (
    <>
      <PageHeader path="/man-power" intro="staffIntro" />
      <Section>
        <Async query={staffQ}>
          {(staff) => <StaffContent staff={staff} />}
        </Async>
      </Section>
    </>
  );
}
