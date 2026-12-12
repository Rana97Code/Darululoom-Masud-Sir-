import useT from '../../hooks/useT';

export default function Async({ query, children }) {
  const t = useT();
  if (query.isLoading) return <p className="state">{t('loading')}</p>;
  if (query.isError) {
    return (
      <p className="state">
        {t('loadError')}{' '}
        <button className="chip" onClick={query.refetch}>{t('retry')}</button>
      </p>
    );
  }
  return children(query.data);
}
