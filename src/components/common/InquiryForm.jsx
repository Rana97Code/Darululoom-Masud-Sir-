import { Send } from 'lucide-react';
import { site } from '../../data/content';
import useT from '../../hooks/useT';

export default function InquiryForm({ subject, fields }) {
  const t = useT();
  const send = (e) => {
    e.preventDefault();
    const lines = [...new FormData(e.target)].map(([k, v]) => `${k}: ${v}`);
    window.open(`${site.whatsapp}?text=${encodeURIComponent([subject, ...lines].join('\n'))}`, '_blank', 'noopener');
  };
  return (
    <form className="card card-tone-emerald" onSubmit={send}>
      {fields.map(([labelKey, type = 'text', options]) => {
        const label = t(labelKey);
        return (
          <label key={labelKey}>
            {label}
            {type === 'select' ? (
              <select name={label} required>
                {options.map((o) => <option key={t(o)}>{t(o)}</option>)}
              </select>
            ) : type === 'textarea' ? (
              <textarea name={label} rows="4" required />
            ) : (
              <input name={label} type={type} required />
            )}
          </label>
        );
      })}
      <button className="btn gold"><Send size={16} /> {t('sendMessageTitle')}</button>
    </form>
  );
}
