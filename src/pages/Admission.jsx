import Async from '../components/common/Async';
import PageHeader from '../components/common/PageHeader';
import Section from '../components/common/Section';
import Accordion from '../components/common/Accordion';
import ScrollReveal from '../components/common/ScrollReveal';
import { useGetAdmissionQuery } from '../services/api';
import useT from '../hooks/useT';

const FeeTable = ({ rows }) => {
  const t = useT();
  return (
    <div className="scroll">
      <table className="fee">
        <thead>
          <tr>
            <th>{t('programName')}</th>
            <th>{t('duration')}</th>
            <th>{t('monthlyMale')}</th>
            <th>{t('monthlyFemale')}</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i}>
              <td>{t(r.program)}</td>
              <td>{t(r.duration)}</td>
              <td><bdi>{t(r.male)}</bdi></td>
              <td><bdi>{t(r.female)}</bdi></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default function Admission() {
  const t = useT();
  return (
    <>
      <ScrollReveal immediate>
        <PageHeader path="/admission" />
      </ScrollReveal>

      <Async query={useGetAdmissionQuery()}>
        {(d) => (
          <>
            <ScrollReveal>
              <Section title="welcomeAdmission">
                <div className="timeline">
                  <div className="titem">
                    <article className="tcard">
                      <h3>{t('admissionEligibility')}</h3>
                      <p>{t(d.eligibility)}</p>
                    </article>
                  </div>
                  <div className="titem second">
                    <article className="tcard">
                      <h3>{t('requiredDocuments')}</h3>
                      <ul>
                        {d.documents.map((x, i) => <li key={i}>{t(x)}</li>)}
                      </ul>
                    </article>
                  </div>
                </div>
              </Section>
            </ScrollReveal>

            <ScrollReveal delay={80}>
              <Section title="feeStructure" tint>
                <Accordion
                  openFirst
                  items={d.fees.map((f) => ({
                    title: f.title,
                    body: <FeeTable rows={f.rows} />,
                  }))}
                />
              </Section>
            </ScrollReveal>
          </>
        )}
      </Async>
    </>
  );
}