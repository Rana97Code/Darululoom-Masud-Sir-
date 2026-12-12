import Async from '../components/common/Async';
import PageHeader from '../components/common/PageHeader';
import Section from '../components/common/Section';
import BlogCard from '../components/common/BlogCard';
import { useGetPostsQuery } from '../services/api';

export default function Blog() {
  return (
    <>
      <PageHeader title="blogList" />
      <Section>
        <Async query={useGetPostsQuery()}>
          {(posts) => (
            <div className="bgrid">
              {posts.map((p) => <BlogCard key={p.id} post={p} />)}
            </div>
          )}
        </Async>
      </Section>
    </>
  );
}
