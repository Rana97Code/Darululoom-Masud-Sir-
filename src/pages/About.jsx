import { Link } from 'react-router';
import { MoonStar, Target, Eye, Heart } from 'lucide-react';
import PageHeader from '../components/common/PageHeader';
import Section from '../components/common/Section';
import CardGrid from '../components/common/CardGrid';
import { site, facilities, programs } from '../data/content';

const values = [
  { icon: Target, title: 'Mission', text: 'Sound Islamic knowledge joined with good character.' },
  { icon: Eye, title: 'Vision', text: 'Graduates who serve their families and community.' },
  { icon: Heart, title: 'Values', text: 'Sincerity, adab, discipline and service.' },
];

export default function About() {
  return (
    <>
      <PageHeader path="/about" icon={MoonStar} intro={site.about} />
      <Section title="What guides us"><CardGrid items={values} /></Section>
      <Section title="What we teach" tint><CardGrid items={programs} /></Section>
      <Section title="Life on campus">
        <CardGrid items={facilities} />
        <p className="actions"><Link className="btn gold" to="/admission">Apply for admission</Link></p>
      </Section>
    </>
  );
}
