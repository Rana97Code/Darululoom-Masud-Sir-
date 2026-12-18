import Async from '../components/common/Async';
import PageHeader from '../components/common/PageHeader';
import Section from '../components/common/Section';
import Accordion from '../components/common/Accordion';
import ScrollReveal from '../components/common/ScrollReveal';
import { admissionApi } from '../services/endpoints';
import { useAsyncData } from '../hooks/useAsyncData';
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
            <tr key={r.id ?? i}>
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

  const eligibilityQ = useAsyncData(admissionApi.getEligibility, []);
  const documentsQ = useAsyncData(admissionApi.getDocuments, []);
  const feesQ = useAsyncData(admissionApi.getFees, []);

  return (
    <>
      <ScrollReveal immediate>
        <PageHeader path="/admission" />
      </ScrollReveal>

      <ScrollReveal>
        <Section title="welcomeAdmission">
          <div className="timeline">
            <div className="titem">
              <article className="tcard">
                <h3>{t('admissionEligibility')}</h3>
                <Async query={eligibilityQ}>
                  {(eligibility) => <p>{t(eligibility)}</p>}
                </Async>
              </article>
            </div>
            <div className="titem second">
              <article className="tcard">
                <h3>{t('requiredDocuments')}</h3>
                <Async query={documentsQ}>
                  {(documents) => (
                    <ul>
                      {documents.map((x, i) => <li key={i}>{t(x)}</li>)}
                    </ul>
                  )}
                </Async>
              </article>
            </div>
          </div>
        </Section>
      </ScrollReveal>

      <ScrollReveal delay={80}>
        <Section title="feeStructure" tint>
          <Async query={feesQ}>
            {(fees) => (
              <Accordion
                openFirst
                items={fees.map((f) => ({
                  title: f.title,
                  body: <FeeTable rows={f.rows} />,
                }))}
              />
            )}
          </Async>
        </Section>
      </ScrollReveal>
    </>
  );
}