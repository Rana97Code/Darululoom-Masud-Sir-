import { Send } from 'lucide-react';
import Section from '../components/common/Section';
import { site, nav } from '../data/content';
import useT from '../hooks/useT';

const forms = {
  admission: { title: nav[2][1], fields: ['Student name', 'Guardian name', 'Age', 'Desired class', 'Phone'] },
  contact: { title: nav[8][1], fields: ['Name', 'Phone', 'Message'] },
};

export default function FormPage({ type }) {
  const { title, fields } = forms[type];
  const t = useT();
  const send = (e) => {
    e.preventDefault();
    const lines = [...new FormData(e.target)].map(([k, v]) => `${k}: ${v}`);
    window.open(`${site.whatsapp}?text=${encodeURIComponent([type.toUpperCase(), ...lines].join('\n'))}`, '_blank', 'noopener');
  };
  return (
    <Section title={t(title)}>
      <p>📍 {site.address}</p>
      <form key={type} onSubmit={send}>
        {fields.map((f) => (
          <label key={f}>{f}
            {f === 'Message' ? <textarea name={f} rows="4" required /> : <input name={f} required type={f === 'Phone' ? 'tel' : f === 'Age' ? 'number' : 'text'} />}
          </label>
        ))}
        <button className="btn gold"><Send size={16} /> Send on WhatsApp</button>
      </form>
    </Section>
  );
}
