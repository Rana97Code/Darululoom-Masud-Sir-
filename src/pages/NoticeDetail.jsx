import { Link, useParams } from 'react-router';
import { ArrowLeft, CalendarDays, Tag } from 'lucide-react';
import Async from '../components/common/Async';
import PageHeader from '../components/common/PageHeader';
import Section from '../components/common/Section';
import { contentApi } from '../services/endpoints';
import { useAsyncData } from '../hooks/useAsyncData';
import useT from '../hooks/useT';

export default function NoticeDetail() {
  const { id } = useParams();
  const noticeQ = useAsyncData(() => contentApi.getNotice(id), [id]);
  const allQ = useAsyncData(contentApi.getNotices, []);
  const t = useT();

  return (
    <>
      <PageHeader title="noticeDetails" />
      <Section>
        <Async query={noticeQ}>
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
                {allQ.data?.filter((x) => String(x.id) !== String(n.id)).slice(0, 5).map((x) => (
                  <Link key={x.id} to={`/notice-detail/${encodeURIComponent(x.slug ?? x.id)}`}>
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
