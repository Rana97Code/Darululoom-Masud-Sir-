import { MapPin, Phone } from 'lucide-react';
import { site } from '../../data/content';
import useT from '../../hooks/useT';

export default function Footer() {
  const t = useT();
  return (
    <footer>
      <div className="wrap cols">
        <div><h3>{t(site.name)}</h3><p>{site.about}</p></div>
        <div>
          <p><MapPin size={16} /> {site.address}</p>
          <p><Phone size={16} /> <a href={`tel:${site.phone}`}><bdi>{site.phone}</bdi></a></p>
          <p className="social">{site.social.map(([n, url]) => <a key={n} href={url} target="_blank" rel="noreferrer">{n}</a>)}</p>
        </div>
      </div>
      <p className="wrap">© {new Date().getFullYear()} Darul Uloom Islamia</p>
    </footer>
  );
}
