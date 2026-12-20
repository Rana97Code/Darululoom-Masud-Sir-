import { useEffect, useState } from 'react';
import { CheckCircle2, Send } from 'lucide-react';
import { contentApi } from '../../services/endpoints';
import useT from '../../hooks/useT';
import AnimatedModal from './AnimatedModal';

export default function InquiryForm({ subject, fields }) {
  const t = useT();
  const [status, setStatus] = useState('idle');

  useEffect(() => {
    if (status !== 'sent') return undefined;
    const timeoutId = window.setTimeout(() => setStatus('idle'), 2000);
    return () => window.clearTimeout(timeoutId);
  }, [status]);

  const send = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const payload = { subject, ...Object.fromEntries(new FormData(form).entries()) };
    setStatus('sending');
    try {
      await contentApi.submitContact(payload);
      form.reset();
      setStatus('sent');
    } catch {
      setStatus('error');
    }
  };

  return (
    <>
      <form className="card card-tone-emerald" onSubmit={send}>
        {fields.map(([labelKey, type = 'text', optionsOrName]) => {
          const label = t(labelKey);
          const options = Array.isArray(optionsOrName) ? optionsOrName : [];
          const name = typeof optionsOrName === 'string' ? optionsOrName : labelKey;
          return (
            <label key={labelKey}>
              {label}
              {type === 'select' ? (
                <select name={name} required>
                  {options.map((o) => <option key={t(o)}>{t(o)}</option>)}
                </select>
              ) : type === 'textarea' ? (
                <textarea name={name} rows="4" required />
              ) : (
                <input name={name} type={type} required />
              )}
            </label>
          );
        })}
        {status === 'error' && <p className="error-desc" role="alert">{t('messageFailed')}</p>}
        <button className="btn gold" disabled={status === 'sending'}>
          <Send size={16} /> {status === 'sending' ? t('sendingMessage') : t('sendMessageTitle')}
        </button>
      </form>

      <AnimatedModal
        open={status === 'sent'}
        onClose={() => setStatus('idle')}
        backdropClassName="contact-success-backdrop"
        panelClassName="contact-success-modal"
        aria-label={t('messageSent')}
      >
        <div className="contact-success-modal__content">
          <span className="contact-success-modal__icon" aria-hidden="true">
            <CheckCircle2 size={36} />
          </span>
          <p role="status">{t('messageSent')}</p>
        </div>
      </AnimatedModal>
    </>
  );
}
