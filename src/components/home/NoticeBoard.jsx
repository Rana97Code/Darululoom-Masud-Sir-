import { Link } from 'react-router';
import useT from '../../hooks/useT';

export default function NoticeBoard({ title, items, tone = 'sand' }) {
  const t = useT();
  return (
    <div>
      <h2 className="left">{t(title)}</h2>
      <div className={`board card-tone-${tone}`}>
        {items.map((n) => (
          <p key={n.id}>
            <time><bdi>{n.date}</bdi></time>
            <Link to={`/notice-detail/${encodeURIComponent(n.slug ?? n.id)}`}>{t(n.title)}</Link>
          </p>
        ))}
        <Link className="more-link" to="/notice">{t('seeMore')}</Link>
      </div>
    </div>
  );
}
