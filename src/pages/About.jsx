import Async from '../components/common/Async';
import PageHeader from '../components/common/PageHeader';
import Section from '../components/common/Section';
import Feature from '../components/common/Feature';
import Carousel from '../components/common/Carousel';
import Accordion from '../components/common/Accordion';
import TeamCard from '../components/common/TeamCard';
import ScrollReveal from '../components/common/ScrollReveal';
import { aboutApi } from '../services/endpoints';
import { useAsyncData } from '../hooks/useAsyncData';
import useT from '../hooks/useT';

const asMember = (m) => (typeof m === 'string' ? { name: m } : m);

export default function About() {
  const t = useT();

  const introQ = useAsyncData(aboutApi.getIntro, []);
  const founderQ = useAsyncData(aboutApi.getFounder, []);
  const missionQ = useAsyncData(aboutApi.getMission, []);
  const staffQ = useAsyncData(aboutApi.getStaff, []);
  const governingQ = useAsyncData(aboutApi.getGoverning, []);

  return (
    <>
      <ScrollReveal immediate>
        <PageHeader path="/about" />
      </ScrollReveal>

      <ScrollReveal>
        <Section>
          <Async query={introQ}>
            {(intro) => (
              <Feature title="introduction" image={intro.image}>
                {intro.text}
              </Feature>
            )}
          </Async>
        </Section>
      </ScrollReveal>

      <ScrollReveal delay={80}>
        <Section>
          <Async query={founderQ}>
            {(founder) => (
              <Feature title="founder" image={founder.image} reverse>
                {founder.text}
              </Feature>
            )}
          </Async>
        </Section>
      </ScrollReveal>

      <ScrollReveal delay={80}>
        <section className="mission">
          <div className="wrap">
            <h2>{t('ourMission')}</h2>
            <Async query={missionQ}>
              {(mission) => <p>{t(mission)}</p>}
            </Async>
          </div>
        </section>
      </ScrollReveal>

      <ScrollReveal delay={80}>
        <Section title="teachingStaffs">
          <Async query={staffQ}>
            {(staff) => (
              <Carousel>
                {staff.map((s, i) => (
                  <TeamCard key={s.id ?? i} className="slide" {...s} />
                ))}
              </Carousel>
            )}
          </Async>
        </Section>
      </ScrollReveal>

      <ScrollReveal delay={80}>
        <Section title="governingBodies" tint>
          <Async query={governingQ}>
            {(governing) => (
              <Accordion
                openFirst
                items={governing.map((g) => ({
                  title: g.title,
                  body: (
                    <div className="members">
                      {g.members.map(asMember).map((m, i) => (
                        <TeamCard key={m.id ?? i} {...m} />
                      ))}
                    </div>
                  ),
                }))}
              />
            )}
          </Async>
        </Section>
      </ScrollReveal>
    </>
  );
}