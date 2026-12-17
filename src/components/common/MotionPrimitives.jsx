import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ChevronDown } from 'lucide-react';

export const SMOOTH_EASE = [0.22, 1, 0.36, 1];
export const SNAPPY_EASE = [0.4, 0, 0.2, 1];


const filterGridVariants = {
  hidden: {},
  visible: (staggerStep = 0.08) => ({
    transition: {
      staggerChildren: staggerStep,
    },
  }),
};

const filterItemVariants = {
  hidden: (reduced) =>
    reduced
      ? { opacity: 0 }
      : {
          opacity: 0,
          filter: 'blur(10px)',
          y: 12,
          scale: 0.985,
        },
  visible: (reduced) =>
    reduced
      ? { opacity: 1, transition: { duration: 0 } }
      : {
          opacity: 1,
          filter: 'blur(0px)',
          y: 0,
          scale: 1,
          transition: {
            duration: 0.65,
            ease: SMOOTH_EASE,
          },
        },
  exit: (reduced) =>
    reduced
      ? { opacity: 0, transition: { duration: 0 } }
      : {
          opacity: 0,
          filter: 'blur(8px)',
          scale: 0.98,
          transition: {
            duration: 0.26,
            ease: SNAPPY_EASE,
          },
        },
};




export function BlurFilterGrid({
  children,
  className = '',
  batchKey,
  staggerStep = 0.07,
  as = 'div',
}) {
  const MotionTag = motion[as] || motion.div;

  return (
    <MotionTag
      key={batchKey}
      className={className}
      initial="hidden"
      animate="visible"
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: staggerStep,
          },
        },
      }}
    >
      <AnimatePresence mode="popLayout">
        {children}
      </AnimatePresence>
    </MotionTag>
  );
}

export function BlurFilterItem({
  children,
  itemKey,
  className = '',
  as = 'div',
  onClick,
  type,
  ...rest
}) {
  const reduced = useReducedMotion();
  const MotionTag = motion[as] || motion.div;

  return (
    <MotionTag
      key={itemKey}
      layout={!reduced}
      initial={
        reduced
          ? { opacity: 0 }
          : {
              opacity: 0,
              filter: 'blur(12px)',
              y: 14,
              scale: 0.98,
            }
      }
      animate={
        reduced
          ? { opacity: 1 }
          : {
              opacity: 1,
              filter: 'blur(0px)',
              y: 0,
              scale: 1,
            }
      }
      exit={
        reduced
          ? { opacity: 0 }
          : {
              opacity: 0,
              filter: 'blur(10px)',
              scale: 0.97,
            }
      }
      transition={
        reduced
          ? { duration: 0.15 }
          : {
              duration: 0.75,
              ease: SMOOTH_EASE,
              filter: { duration: 0.85, ease: SMOOTH_EASE },
              layout: { duration: 0.45, ease: SMOOTH_EASE },
            }
      }
      className={className}
      onClick={onClick}
      {...(as === 'button' ? { type: type || 'button' } : {})}
      {...rest}
    >
      {children}
    </MotionTag>
  );
}

export function MotionDisclosure({
  isOpen,
  onToggle,
  summaryContent,
  children,
  className = '',
  chevronSize = 18,
}) {
  const reduced = useReducedMotion();

  return (
    <div className={`${className}${isOpen ? ' is-expanded' : ''}`}>
      <button
        type="button"
        className="acc-trigger disclosure-trigger"
        aria-expanded={isOpen}
        onClick={onToggle}
      >
        <span className="disclosure-summary">{summaryContent}</span>
        <motion.span
          className="disclosure-chev"
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={reduced ? { duration: 0 } : { duration: 0.35, ease: SMOOTH_EASE }}
          aria-hidden="true"
        >
          <ChevronDown size={chevronSize} className="chev" />
        </motion.span>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            key="panel"
            initial={
              reduced
                ? { opacity: 0 }
                : { height: 0, opacity: 0, filter: 'blur(6px)' }
            }
            animate={
              reduced
                ? { opacity: 1, transition: { duration: 0 } }
                : {
                    height: 'auto',
                    opacity: 1,
                    filter: 'blur(0px)',
                    transition: {
                      height: { duration: 0.45, ease: SMOOTH_EASE },
                      opacity: { duration: 0.35, ease: SMOOTH_EASE },
                      filter: { duration: 0.45, ease: SMOOTH_EASE },
                    },
                  }
            }
            exit={
              reduced
                ? { opacity: 0, transition: { duration: 0 } }
                : {
                    height: 0,
                    opacity: 0,
                    filter: 'blur(4px)',
                    transition: {
                      height: { duration: 0.35, ease: SNAPPY_EASE },
                      opacity: { duration: 0.2, ease: SNAPPY_EASE },
                      filter: { duration: 0.2, ease: SNAPPY_EASE },
                    },
                  }
            }
            style={{ overflow: 'hidden' }}
          >
            <div className="disclosure-body">{children}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}