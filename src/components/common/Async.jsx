import useT from '../../hooks/useT';
import ErrorPage from '../../pages/ErrorPage';

export default function Async({ query, children }) {
  const t = useT();
  if (query.isLoading) return <p className="state">{t('loading')}</p>;
  if (query.isError) return <ErrorPage code={500} onRetry={query.refetch} />;
  return children(query.data);
}
