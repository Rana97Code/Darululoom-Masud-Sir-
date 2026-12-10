import { GraduationCap, Check } from 'lucide-react';
import PageHeader from '../components/common/PageHeader';
import Section from '../components/common/Section';
import InquiryForm from '../components/common/InquiryForm';
import { programs } from '../data/content';

const steps = ['Send the inquiry form', 'Visit with your child', 'Sit the placement assessment', 'Submit documents and enrol'];
const documents = ['Birth certificate copy', 'Passport-size photos', 'Guardian ID copy', 'Previous school certificate'];
const faqs = [['Is there a hostel?', 'Please confirm seat availability with the office.'], ['What are the fees?', 'Contact the office for the current fee list.']];

export default function Admission() {
  return (
    <>
      <PageHeader path="/admission" icon={GraduationCap} intro="Four steps from first message to first class." />
      <Section title="How to apply"><ol className="grid steps">{steps.map((s) => <li key={s} className="card">{s}</li>)}</ol></Section>
      <Section tint>
        <div className="split">
          <div>
            <h2>Documents to bring</h2>
            <ul className="checks">{documents.map((d) => <li key={d}><Check size={18} /> {d}</li>)}</ul>
            <h2>Common questions</h2>
            {faqs.map(([q, a]) => <details key={q} className="card"><summary>{q}</summary><p>{a}</p></details>)}
          </div>
          <InquiryForm subject="ADMISSION" fields={[['Student name'], ['Guardian name'], ['Age', 'number'], ['Class', 'select', programs.map((p) => p.title)], ['Phone', 'tel']]} />
        </div>
      </Section>
    </>
  );
}
