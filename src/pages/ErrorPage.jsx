import { Link } from 'react-router';
import { Home, RotateCcw, ArrowLeft, AlertTriangle, Compass } from 'lucide-react';
import useT from '../hooks/useT';

export default function ErrorPage({ code = 404, onRetry }) {
  const t = useT();
  const is500 = code === 500;

  return (
    <section className="error-page" role="alert">
      <div className="wrap error-box">
        <div className="error-icon" aria-hidden="true">
          {is500 ? <AlertTriangle size={34} /> : <Compass size={34} />}
        </div>

        <p className="error-code">{code}</p>

        <h1>
          {is500
            ? (t('serverErrorTitle') !== 'serverErrorTitle' ? t('serverErrorTitle') : 'Something Went Wrong')
            : (t('notFoundTitle') !== 'notFoundTitle' ? t('notFoundTitle') : 'Page Not Found')}
        </h1>

        <p className="error-desc">
          {is500
            ? (t('serverErrorDesc') !== 'serverErrorDesc'
                ? t('serverErrorDesc')
                : 'We encountered an unexpected error while loading this page. Please try again.')
            : (t('notFoundDesc') !== 'notFoundDesc'
                ? t('notFoundDesc')
                : 'The page you are looking for does not exist or may have been moved.')}
        </p>

        <div className="error-actions">
          {is500 && (
            <button
              type="button"
              className="btn solid error-btn"
              onClick={onRetry || (() => window.location.reload())}
            >
              <RotateCcw size={16} />
              <span>{t('retry') !== 'retry' ? t('retry') : 'Try Again'}</span>
            </button>
          )}

          <Link to="/" className="btn solid error-btn">
            <Home size={16} />
            <span>{t('backHome') !== 'backHome' ? t('backHome') : 'Back to Home'}</span>
          </Link>

          {!is500 && (
            <button
              type="button"
              className="btn error-btn-outline"
              onClick={() => window.history.back()}
            >
              <ArrowLeft size={16} />
              <span>{t('goBack') !== 'goBack' ? t('goBack') : 'Go Back'}</span>
            </button>
          )}
        </div>
      </div>
    </section>
  );
}