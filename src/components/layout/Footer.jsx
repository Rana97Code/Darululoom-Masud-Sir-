import { Link } from 'react-router';
import { MapPin, Phone, Mail, Send } from 'lucide-react';
import { site, nav } from '../../data/content';
import { useSubscribeMutation } from '../../services/api';
import useT from '../../hooks/useT';

export default function Footer() {
  const t = useT();
  const [subscribe, { isLoading, isSuccess }] = useSubscribeMutation();
  const submit = (e) => {
    e.preventDefault();
    subscribe(new FormData(e.target).get('email'));
    e.target.reset();
  };

  const info = [
    [MapPin, t('findUs'), t(site.address)],
    [Phone, t('callUs'), site.phone],
    [Mail, t('mailUs'), site.email],
  ];

  return (
    <footer>
      <div className="wrap infos">
        {info.map(([Icon, title, text]) => (
          <div key={title} className="info-card">
            <Icon size={30} />
            <div>
              <h3>{title}</h3>
              <p><bdi>{text}</bdi></p>
            </div>
          </div>
        ))}
      </div>
      <div className="wrap fcols">
        <div>
          <img src={site.logo} alt="" width="96" height="100" loading="lazy"  decoding="async"  />
          <p>{t(site.about)}</p>
          <h3>{t('followUs')}</h3>
          <p className="socials">
            {[...site.social, ['WhatsApp', site.whatsapp]].map(([n, url]) => (
              <a key={n} className={`soc ${n.toLowerCase()}`} href={url} target="_blank" rel="noreferrer" aria-label={n}>
                {n[0]}
              </a>
            ))}
          </p>
        </div>
        <div>
          <h3 className="ul">{t('usefulLinks')}</h3>
          <ul className="links">
            {nav.map(([to, label]) => (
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
        Copyright © {new Date().getFullYear()}, {t('copyright')} <b>{t(site.name)}</b>
      </p>
    </footer>
  );
}
