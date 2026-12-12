import { Link, useParams } from 'react-router';
import { ArrowLeft, User, CalendarDays } from 'lucide-react';
import Async from '../components/common/Async';
import PageHeader from '../components/common/PageHeader';
import Section from '../components/common/Section';
import { useGetPostQuery, useGetPostsQuery } from '../services/api';
import useT from '../hooks/useT';

export default function BlogDetails() {
  const { id } = useParams();
  const posts = useGetPostsQuery();
  const t = useT();
  return (
    <>
      <PageHeader title="blogDetails" />
      <Section>
        <Async query={useGetPostQuery(id)}>
          {(p) => (
            <div className="detail">
              <article className="card card-tone-ivory">
                <img src={p.image} alt={t(p.title)} />
                <div className="meta">
                  <span><User size={14} /> {t(p.author)}</span>
                  <span><CalendarDays size={14} /> <bdi>{p.date}</bdi></span>
                </div>
                <h2 className="left">{t(p.title)}</h2>
                {p.body.map((para, i) => <p key={i}>{t(para)}</p>)}
                <Link to="/blog" className="back"><ArrowLeft size={16} /> {t('backToBlog')}</Link>
              </article>
              <aside className="card-tone-emerald">
                <h3>{t('latestPosts')}</h3>
                {posts.data?.filter((x) => x.id !== id).slice(0, 4).map((x) => (
                  <Link key={x.id} to={`/blog/${x.id}`}>
                    {t(x.title)}
                    <small><bdi>{x.date}</bdi></small>
                  </Link>
                ))}
              </aside>
            </div>
          )}
        </Async>
      </Section>
    </>
  );
}
