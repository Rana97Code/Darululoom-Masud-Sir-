import Async from '../components/common/Async';
import PageHeader from '../components/common/PageHeader';
import Section from '../components/common/Section';
import PostList from '../components/common/PostList';
import { contentApi } from '../services/endpoints';
import { useAsyncData } from '../hooks/useAsyncData';

export default function Notice() {
  const noticesQ = useAsyncData(contentApi.getAllNotices, []);

  return (
    <>
      <PageHeader path="/notice" intro="noticeIntro" />
      <Section>
        <Async query={noticesQ}>
          {(notices) => <PostList posts={notices} className="stack" />}
        </Async>
      </Section>
    </>
  );
}