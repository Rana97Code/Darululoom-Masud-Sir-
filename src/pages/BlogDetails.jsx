import { Link, useParams } from 'react-router';
import { ArrowLeft, User, CalendarDays } from 'lucide-react';
import Async from '../components/common/Async';
import PageHeader from '../components/common/PageHeader';
import Section from '../components/common/Section';
import { contentApi } from '../services/endpoints';
import { useAsyncData } from '../hooks/useAsyncData';
import useT from '../hooks/useT';

export default function BlogDetails() {
  const { id } = useParams();
  const postQ = useAsyncData(() => contentApi.getBlog(id), [id]);
  const postsQ = useAsyncData(contentApi.getBlogs, []);
  const t = useT();

  return (
    <>
      <PageHeader title="blogDetails" />
      <Section>
        <Async query={postQ}>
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
                {postsQ.data?.filter((x) => String(x.id) !== String(id)).slice(0, 4).map((x) => (
                  <Link key={x.id} to={`/blog/${encodeURIComponent(x.slug ?? x.id)}`}>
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
