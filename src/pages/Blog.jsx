import { useEffect, useState } from 'react';
import Async from '../components/common/Async';
import PageHeader from '../components/common/PageHeader';
import Section from '../components/common/Section';
import BlogCard from '../components/common/BlogCard';
import FilterBar from '../components/common/FilterBar';
import ScrollReveal from '../components/common/ScrollReveal';
import ActionButton from '../components/common/ActionButton';
import { BlurFilterGrid, BlurFilterItem } from '../components/common/MotionPrimitives';
import useFilter from '../hooks/useFilter';
import { contentApi } from '../services/endpoints';
import { useAsyncData } from '../hooks/useAsyncData';
import useT from '../hooks/useT';

const PAGE_SIZE = 15;

function BlogContent({ posts }) {
  const normalizedPosts = Array.isArray(posts)
    ? posts
    : Array.isArray(posts?.data)
      ? posts.data
      : Array.isArray(posts?.posts)
        ? posts.posts
        : [];

  const filter = useFilter(normalizedPosts);
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const t = useT();

  useEffect(() => {
    setVisibleCount(PAGE_SIZE);
  }, [filter.animBatch]);

  const found = Array.isArray(filter.found) ? filter.found : [];
  const visiblePosts = found.slice(0, visibleCount);
  const hasMore = visibleCount < found.length;

  return (
    <>
      <FilterBar {...filter} />

      <BlurFilterGrid
        as="div"
        filterKey={filter.animBatch}
      >
        <div className="bgrid">
          {visiblePosts.map((p, idx) => {
            const key = p.id ?? `post-${idx}`;
            const motionKey = `${filter.animBatch}-${key}`;
            return (
              <BlurFilterItem
                key={motionKey}
                itemKey={motionKey}
                index={idx}
                useBlur={false}
              >
                <BlogCard post={p} />
              </BlurFilterItem>
            );
          })}
        </div>
      </BlurFilterGrid>

      {found.length === 0 && !filter.isFiltering && (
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
  const postsQ = useAsyncData(contentApi.getBlogs, []);

  return (
    <>
      <ScrollReveal immediate>
        <PageHeader title="blogList" />
      </ScrollReveal>

      <ScrollReveal>
        <Section>
          <Async query={postsQ}>
            {(posts) => <BlogContent posts={posts} />}
          </Async>
        </Section>
      </ScrollReveal>
    </>
  );
}
