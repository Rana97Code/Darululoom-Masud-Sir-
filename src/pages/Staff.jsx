import { useEffect, useState } from 'react';
import { UserRound } from 'lucide-react';
import PageHeader from '../components/common/PageHeader';
import Section from '../components/common/Section';
import FilterBar from '../components/common/FilterBar';
import ActionButton from '../components/common/ActionButton';
import useFilter from '../hooks/useFilter';
import { getStaggerDelayMs } from '../styles/motion';
import { staff } from '../data/content';
import useT from '../hooks/useT';

const tones = ['emerald', 'sky', 'sand'];
const PAGE_SIZE = 15;

export default function Staff() {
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
      <PageHeader path="/man-power" intro="staffIntro" />
      <Section>
        <FilterBar {...filter} />

        <ul
          className={`grid filter-results ${
            filter.isFiltering ? 'is-filtering' : 'is-ready'
          }`}
        >
          {visibleStaff.map((p, idx) => (
            <li
              key={`${filter.animBatch}-${p.id ?? idx}`}
              className={`card center card-tone-${tones[idx % 3]} filter-card-enter`}
              style={{ '--card-delay': `${getStaggerDelayMs(idx % PAGE_SIZE)}ms` }}
            >
              <span className="icon">
                <UserRound size={34} />
              </span>
              <h3>{t(p.title)}</h3>
              <b>{t(p.category)}</b>
              <p>{t(p.text)}</p>
            </li>
          ))}
        </ul>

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