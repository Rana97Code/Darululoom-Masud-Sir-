import { useEffect, useState } from 'react';
import { UserRound } from 'lucide-react';
import Async from '../components/common/Async';
import PageHeader from '../components/common/PageHeader';
import Section from '../components/common/Section';
import FilterBar from '../components/common/FilterBar';
import ActionButton from '../components/common/ActionButton';
import { BlurFilterGrid, BlurFilterItem } from '../components/common/MotionPrimitives';
import useFilter from '../hooks/useFilter';
import { directoryApi } from '../services/endpoints';
import { useAsyncData } from '../hooks/useAsyncData';
import useT from '../hooks/useT';

const tones = ['emerald', 'sky', 'sand'];
const PAGE_SIZE = 15;

function StaffContent({ staff }) {
  const filter = useFilter(staff);
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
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
        as="ul"
        className="grid"
        batchKey={filter.animBatch}
        staggerStep={0.08}
      >
        {visibleStaff.map((p, idx) => {
          const key = `${filter.animBatch}-${p.id ?? idx}`;
          return (
            <BlurFilterItem
              key={key}
              itemKey={key}
              as="li"
              className={`card center card-tone-${tones[idx % 3]}`}
            >
              <span className="icon">
                <UserRound size={34} />
              </span>
              <h3>{t(p.title)}</h3>
              <b>{t(p.category)}</b>
              <p>{t(p.text)}</p>
            </BlurFilterItem>
          );
        })}
      </BlurFilterGrid>

      {!filter.isFiltering && !filter.found.length && (
        <p className="empty-msg">
          {t('noMatch') !== 'noMatch' ? t('noMatch') : 'No staff found.'}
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