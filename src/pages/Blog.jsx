import { useEffect, useState } from 'react';
import Async from '../components/common/Async';
import PageHeader from '../components/common/PageHeader';
import Section from '../components/common/Section';
import BlogCard from '../components/common/BlogCard';
import FilterBar from '../components/common/FilterBar';
import ScrollReveal from '../components/common/ScrollReveal';
import ActionButton from '../components/common/ActionButton';
import useFilter from '../hooks/useFilter';
import { getStaggerDelayMs } from '../styles/motion';
import { useGetPostsQuery } from '../services/api';
import useT from '../hooks/useT';

const PAGE_SIZE = 15;

function BlogContent({ posts }) {
  const filter = useFilter(posts);
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const t = useT();

  useEffect(() => {
    setVisibleCount(PAGE_SIZE);
  }, [filter.animBatch]);

  const visiblePosts = filter.found.slice(0, visibleCount);
  const hasMore = visibleCount < filter.found.length;

  return (
    <>
      <FilterBar {...filter} />

      <div
        className={`bgrid filter-results ${
          filter.isFiltering ? 'is-filtering' : 'is-ready'
        }`}
      >
        {visiblePosts.map((p, idx) => (
          <div
            key={`${filter.animBatch}-${p.id ?? idx}`}
            className="filter-card-enter"
            style={{ '--card-delay': `${getStaggerDelayMs(idx % PAGE_SIZE)}ms` }}
          >
            <BlogCard post={p} />
          </div>
        ))}
      </div>

      {filter.found.length === 0 && !filter.isFiltering && (
        <p className="empty-msg">
          {t('noResults') !== 'noResults' ? t('noResults') : 'No posts found.'}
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

export default function Blog() {
  return (
    <>
      <ScrollReveal immediate>
        <PageHeader title="blogList" />
      </ScrollReveal>

      <ScrollReveal>
        <Section>
          <Async query={useGetPostsQuery()}>
            {(posts) => <BlogContent posts={posts} />}
          </Async>
        </Section>
      </ScrollReveal>
    </>
  );
}