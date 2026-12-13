import { Link } from 'react-router';
import { User, CalendarDays } from 'lucide-react';
import useT from '../../hooks/useT';

export default function BlogCard({ post }) {
  const t = useT();
  return (
    <article className="bcard card-tone-ivory">
      <img src={post.image} alt={t(post.title)} loading="lazy"  decoding="async" />
      <div>
        <div className="meta">
          <span><User size={14} /> {t(post.author)}</span>
          <span><CalendarDays size={14} /> <bdi>{post.date}</bdi></span>
        </div>
        <h3>{t(post.title)}</h3>
        <p>{t(post.excerpt)}</p>
        <Link to={`/blog/${post.id}`}>{t('readMore')}</Link>
      </div>
    </article>
  );
}
