import { PenLine } from 'lucide-react';
import PageHeader from '../components/common/PageHeader';
import Section from '../components/common/Section';
import PostList from '../components/common/PostList';
import { articles } from '../data/content';

export default function Blog() {
  return (
    <>
      <PageHeader path="/blog" icon={PenLine} intro="Articles on learning, character and family." />
      <Section><PostList posts={articles} className="grid" /></Section>
    </>
  );
}
