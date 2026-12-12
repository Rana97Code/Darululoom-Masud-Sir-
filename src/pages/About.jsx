import Async from '../components/common/Async';
import PageHeader from '../components/common/PageHeader';
import Section from '../components/common/Section';
import Feature from '../components/common/Feature';
import Carousel from '../components/common/Carousel';
import Accordion from '../components/common/Accordion';
import TeamCard from '../components/common/TeamCard';
import { useGetAboutQuery } from '../services/api';
import useT from '../hooks/useT';

const asMember = (m) => (typeof m === 'string' ? { name: m } : m);

export default function About() {
  const t = useT();
  return (
    <>
      <PageHeader path="/about" />
      <Async query={useGetAboutQuery()}>
        {(d) => (
          <>
            <Section><Feature title="introduction" image={d.intro.image}>{d.intro.text}</Feature></Section>
            <Section><Feature title="founder" image={d.founder.image} reverse>{d.founder.text}</Feature></Section>
            <section className="mission">
              <div className="wrap">
                <h2>{t('ourMission')}</h2>
                <p>{t(d.mission)}</p>
              </div>
            </section>
            <Section title="teachingStaffs">
              <Carousel>
                {d.staff.map((s, i) => <TeamCard key={i} className="slide" {...s} />)}
              </Carousel>
            </Section>
            <Section title="governingBodies" tint>
              <Accordion
                openFirst
                items={d.governing.map((g) => ({
                  title: g.title,
                  body: (
                    <div className="members">
                      {g.members.map(asMember).map((m, i) => <TeamCard key={i} {...m} />)}
                    </div>
                  ),
                }))}
              />
            </Section>
          </>
        )}
      </Async>
    </>
  );
}
