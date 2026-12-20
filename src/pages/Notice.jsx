import { Link } from 'react-router';
import Async from '../components/common/Async';
import PageHeader from '../components/common/PageHeader';
import Section from '../components/common/Section';
import { contentApi } from '../services/endpoints';
import { useAsyncData } from '../hooks/useAsyncData';
import useT from '../hooks/useT';

const tones = ['ivory', 'emerald', 'sand', 'sky'];

function NoticeItem({ notice, index }) {
  const t = useT();
  const id = notice.slug ?? notice.id ?? index;
  const detailPath = `/notice-detail/${encodeURIComponent(id)}`;
  const title = notice.title ? t(notice.title) : '';
  const body = notice.body ?? notice.text ?? notice.summary ?? '';
  const dateLabel = notice.date ?? notice.createdAt ?? '';

  return (
    <details className={`acc notice-acc card-tone-${tones[index % tones.length]}`}>
      <summary className="acc-trigger">
        <span className="disclosure-summary">
          {dateLabel && <time className="notice-date">{dateLabel}</time>}
          <span>{title}</span>
        </span>
      </summary>

      <div className="acc-body">
        {Array.isArray(body)
          ? body.map((paragraph, i) => <p key={i}>{t(paragraph)}</p>)
          : body && <p>{t(body)}</p>}
        <div className="notice-actions">
          <Link className="more-link" to={detailPath}>
            {t('seeDetails') !== 'seeDetails' ? t('seeDetails') : 'See Details'}
          </Link>
        </div>
      </div>
    </details>
  );
}

export default function Notice() {
  const noticesQ = useAsyncData(contentApi.getAllNotices, []);

  return (
    <>
      <PageHeader path="/notice" intro="noticeIntro" />
      <Section>
        <Async query={noticesQ}>
          {(notices) => {
            const list = Array.isArray(notices) ? notices : notices?.items ?? [];
            return (
              <div className="stack notice-list">
                {list.map((notice, idx) => (
                  <NoticeItem key={notice.id ?? notice.slug ?? idx} notice={notice} index={idx} />
                ))}
              </div>
            );
          }}
        </Async>
      </Section>
    </>
  );
}
