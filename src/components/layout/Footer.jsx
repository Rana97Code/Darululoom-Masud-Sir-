import { useState } from 'react';
import { Link } from 'react-router';
import { MapPin, Phone, Mail, Send, Globe } from 'lucide-react';
import { contentApi, siteApi } from '../../services/endpoints';
import { useAsyncData } from '../../hooks/useAsyncData';
import useT from '../../hooks/useT';

const SOCIAL_ICONS = {
  facebook: (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">
      <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
    </svg>
  ),
  instagram: (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  ),
  x: (
    <svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor" aria-hidden="true">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  ),
  whatsapp: (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.82 14.01c-.24.68-1.41 1.3-1.95 1.38-.5.08-1.13.11-1.82-.11-.42-.13-.96-.31-1.65-.61-2.9-1.25-4.79-4.17-4.94-4.36-.14-.19-1.18-1.57-1.18-3 0-1.43.75-2.13 1.01-2.42.27-.29.58-.36.77-.36.19 0 .39 0 .56.01.18.01.42-.07.66.5.24.58.82 2 .89 2.15.07.14.12.31.02.5-.1.19-.14.31-.29.48-.14.17-.3.38-.43.51-.14.14-.29.3-.13.58.17.29.74 1.22 1.59 1.98 1.09.97 2.01 1.27 2.3 1.42.29.14.46.12.63-.07.17-.19.72-.84.91-1.13.19-.29.39-.24.65-.14.27.1 1.69.8 1.98.94.29.14.48.22.55.34.07.12.07.69-.17 1.37z" />
    </svg>
  ),
  youtube: (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">
      <path d="M23.5 6.19a3.02 3.02 0 0 0-2.12-2.14C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.38.55A3.02 3.02 0 0 0 .5 6.19 31.6 31.6 0 0 0 0 12a31.6 31.6 0 0 0 .5 5.81 3.02 3.02 0 0 0 2.12 2.14c1.88.55 9.38.55 9.38.55s7.5 0 9.38-.55a3.02 3.02 0 0 0 2.12-2.14A31.6 31.6 0 0 0 24 12a31.6 31.6 0 0 0-.5-5.81zM9.55 15.57V8.43L15.82 12l-6.27 3.57z" />
    </svg>
  ),
};

export default function Footer() {
  const t = useT();
  const siteQ = useAsyncData(siteApi.getSite, []);
  const navQ = useAsyncData(siteApi.getNav, []);
  const site = siteQ.data;
  const navList = Array.isArray(navQ.data) ? navQ.data : [];

  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    const form = e.target;
    const email = new FormData(form).get('email');

    setIsLoading(true);
    setIsSuccess(false);
    try {
      await contentApi.subscribe({ email });
      setIsSuccess(true);
      form.reset();
    } finally {
      setIsLoading(false);
    }
  };

  const info = [
    [Phone, t('callUs'), site?.phone],
    [Mail, t('mailUs'), site?.email],
    [MapPin, t('findUs'), site?.address ? t(site.address) : ''],
  ];

  const socialLinks = [
    ...(Array.isArray(site?.social) ? site.social : []),
    ...(site?.whatsapp ? [['WhatsApp', site.whatsapp]] : []),
  ];

  return (
    <footer>
      <div className="wrap infos">
        {info.map(([Icon, title, text]) => (
          <div key={title} className="info-card">
            <Icon size={30} />
            <div>
              <h3>{title}</h3>
              <p><bdi>{text || ''}</bdi></p>
            </div>
          </div>
        ))}
      </div>
      <div className="wrap fcols">
        <div>
          {site?.logo && (
            <img src={site.logo} alt="" width="96" height="100" loading="lazy" decoding="async" />
          )}
          <p>{site?.about ? t(site.about) : ''}</p>
          <h3>{t('followUs')}</h3>
          <p className="socials">
            {socialLinks.map(([n, url]) => {
              const key = n.toLowerCase();
              return (
                <a
                  key={n}
                  className={`soc ${key}`}
                  href={url}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={n}
                  title={n}
                >
                  {SOCIAL_ICONS[key] || <Globe size={16} aria-hidden="true" />}
                </a>
              );
            })}
          </p>
        </div>
        <div>
          <h3 className="ul">{t('usefulLinks')}</h3>
          <ul className="links">
            {navList.map(([to, label]) => (
              <li key={to}><Link to={to}>{t(label)}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="ul">{t('subscribe')}</h3>
          <p>{t('subscribeDesc')}</p>
          <form className="sub" onSubmit={submit}>
            <input name="email" type="email" placeholder={t('emailPlaceholder')} required aria-label={t('emailPlaceholder')} />
            <button disabled={isLoading} aria-label={t('subscribe')}><Send size={18} /></button>
          </form>
          {isSuccess && <p className="sub-ok">{t('subscribedSuccess')}</p>}
        </div>
      </div>
      <p className="copy">
        Copyright © {new Date().getFullYear()}, {t('copyright')} <b>{site?.name ? t(site.name) : ''}</b>
      </p>
    </footer>
  );
}