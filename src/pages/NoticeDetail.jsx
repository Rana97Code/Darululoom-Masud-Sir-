import { Link, useParams } from 'react-router';
import { ArrowLeft, CalendarDays, Tag } from 'lucide-react';
import Async from '../components/common/Async';
import PageHeader from '../components/common/PageHeader';
import Section from '../components/common/Section';
import { useGetNoticeQuery, useGetNoticesQuery } from '../services/api';
import useT from '../hooks/useT';

export default function NoticeDetail() {
  const { id } = useParams();
  const all = useGetNoticesQuery();
  const t = useT();
  return (
    <>
      <PageHeader title="noticeDetails" />
      <Section>
        <Async query={useGetNoticeQuery(id)}>
          {(n) => (
            <div className="detail">
              <article className="card card-tone-sand">
                <div className="meta">
                  <span><Tag size={14} /> {t(n.type)}</span>
                  <span><CalendarDays size={14} /> <bdi>{n.date}</bdi></span>
                </div>
                <h2 className="left">{t(n.title)}</h2>
                {n.body.map((para, i) => <p key={i}>{t(para)}</p>)}
                <Link to="/notice" className="back"><ArrowLeft size={16} /> {t('backToNotices')}</Link>
              </article>
              <aside className="card-tone-emerald">
                <h3>{t('latestNotices')}</h3>
                {all.data?.filter((x) => x.id !== n.id).slice(0, 5).map((x) => (
                  <Link key={x.id} to={`/notice-detail/${x.id}`}>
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
