import { Send } from 'lucide-react';
import { site } from '../../data/content';

// field: [label, type, options]
export default function InquiryForm({ subject, fields }) {
  const send = (e) => {
    e.preventDefault();
    const lines = [...new FormData(e.target)].map(([k, v]) => `${k}: ${v}`);
    window.open(`${site.whatsapp}?text=${encodeURIComponent([subject, ...lines].join('\n'))}`, '_blank', 'noopener');
  };
  return (
    <form className="card" onSubmit={send}>
      {fields.map(([label, type = 'text', options]) => (
        <label key={label}>{label}
          {type === 'select' ? <select name={label} required>{options.map((o) => <option key={o}>{o}</option>)}</select>
            : type === 'textarea' ? <textarea name={label} rows="4" required />
            : <input name={label} type={type} required />}
        </label>
      ))}
      <button className="btn gold"><Send size={16} /> Send on WhatsApp</button>
    </form>
  );
}
