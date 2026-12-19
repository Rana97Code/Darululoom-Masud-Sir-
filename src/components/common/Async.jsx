import { useContext, useRef } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import useT from '../../hooks/useT';
import ErrorPage from '../../pages/ErrorPage';
import { PageRevealContext } from '../../app/PageRevealContext';

const REVEAL_EASE = [0.22, 1, 0.36, 1];

export default function Async({ query, children }) {
  const t = useT();
  const reduced = useReducedMotion();
  const pageReveal = useContext(PageRevealContext);
  const revealDelay = useRef(null);

  if (revealDelay.current === null) {
    revealDelay.current = pageReveal?.registerReveal() ?? 0;
  }

  return (
    <AnimatePresence mode="wait" initial={false}>
      {query.isLoading ? (
        <div
          key="loading"
          className="async-blank"
          role="status"
          aria-live="polite"
          aria-busy="true"
          aria-label={t('loading')}
        />
      ) : query.isError ? (
        <motion.div
          key="error"
          initial={reduced ? { opacity: 1 } : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reduced ? 0 : 0.36, ease: REVEAL_EASE }}
        >
          <ErrorPage code={500} onRetry={query.refetch} />
        </motion.div>
      ) : (
        <motion.div
          key="content"
          initial={reduced ? { opacity: 1 } : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={
            reduced
              ? { duration: 0 }
              : { duration: 0.82, delay: revealDelay.current, ease: REVEAL_EASE }
          }
        >
          {children(query.data)}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
