import { Pin } from 'lucide-react';
import PageHeader from '../components/common/PageHeader';
import Section from '../components/common/Section';
import PostList from '../components/common/PostList';
import { allNotices } from '../data/content';

export default function Notice() {
  return (
    <>
      <PageHeader path="/notice" icon={Pin} intro="Admission, exam and event announcements." />
      <Section><PostList posts={allNotices} className="stack" /></Section>
    </>
  );
}
