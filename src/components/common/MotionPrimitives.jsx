import { createContext, useContext, useRef } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ChevronDown } from 'lucide-react';

export const SMOOTH_EASE = [0.22, 1, 0.36, 1];
export const SNAPPY_EASE = [0.32, 0.72, 0, 1];
const FilterMotionContext = createContext(false);

export function BlurFilterGrid({
  children,
  className = '',
  as = 'div',
  filterKey = 'default',
}) {
  const MotionTag = motion[as] || motion.div;
  const lastFilterKey = useRef(filterKey);
  const hasFiltered = useRef(false);

  if (lastFilterKey.current !== filterKey) {
    lastFilterKey.current = filterKey;
    hasFiltered.current = true;
  }

  return (
    <FilterMotionContext.Provider value={hasFiltered.current}>
      <MotionTag
        className={className}
        layout
        transition={{
          layout: {
            duration: hasFiltered.current ? 0.3 : 0.38,
            ease: SMOOTH_EASE,
          },
        }}
      >
        {children}
      </MotionTag>
    </FilterMotionContext.Provider>
  );
}

export function BlurFilterItem({
  children,
  itemKey,
  index = 0,
  className = '',
  as = 'div',
  onClick,
  type,
  softStart = false,
  slow = false,
  fast = false,
  useBlur = false,
  ...rest
}) {
  const reduced = useReducedMotion();
  const filterChanged = useContext(FilterMotionContext);
  const MotionTag = motion[as] || motion.div;

  const quick = fast || filterChanged;
  const duration = quick ? 0.42 : slow ? 0.58 : 0.46;
  const delay = Math.min(index, quick ? 14 : 7) * (quick ? 0.03 : slow ? 0.045 : 0.035);

  return (
    <MotionTag
      key={itemKey}
      layout
      initial={
        reduced
          ? { opacity: 1 }
          : {
              opacity: quick || softStart ? 0.3 : 0,
              y: quick ? 7 : 12,
              scale: 0.985,
              ...(useBlur ? { filter: 'blur(3px)' } : {}),
            }
      }
      animate={
        reduced
          ? { opacity: 1 }
          : {
              opacity: 1,
              y: 0,
              scale: 1,
              ...(useBlur ? { filter: 'blur(0px)' } : {}),
            }
      }
      exit={reduced ? { opacity: 1 } : { opacity: 0, y: -5, scale: 0.99 }}
      transition={
        reduced
          ? { duration: 0 }
          : {
              layout: { duration: quick ? 0.3 : 0.38, ease: SMOOTH_EASE },
              opacity: { duration, delay, ease: SMOOTH_EASE },
              y: { duration, delay, ease: SMOOTH_EASE },
              scale: { duration, delay, ease: SMOOTH_EASE },
              ...(useBlur ? { filter: { duration, delay, ease: SMOOTH_EASE } } : {}),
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
  durationSec = 0.78,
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
          initial={false}
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={
            reduced
              ? { duration: 0 }
              : { duration: Math.min(durationSec, 0.56), ease: SMOOTH_EASE }
          }
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
            width: chevronSize,
            height: chevronSize,
            transformOrigin: '50% 50%',
            willChange: 'transform',
          }}
          aria-hidden="true"
        >
          <ChevronDown
            size={chevronSize}
            className="chev"
            style={{ display: 'block', flexShrink: 0 }}
          />
        </motion.span>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            key="panel"
            initial={
              reduced
                ? { opacity: 0 }
                : { height: 0, opacity: 0 }
            }
            animate={
              reduced
                ? { opacity: 1, transition: { duration: 0 } }
                : {
                    height: 'auto',
                    opacity: 1,
                    transition: {
                      height: { duration: durationSec, ease: SMOOTH_EASE },
                      opacity: { duration: durationSec * 0.7, delay: 0.05, ease: SMOOTH_EASE },
                    },
                  }
            }
            exit={
              reduced
                ? { opacity: 0, transition: { duration: 0 } }
                : {
                    height: 0,
                    opacity: 0,
                    transition: {
                      height: { duration: durationSec * 0.92, ease: SNAPPY_EASE },
                      opacity: { duration: durationSec * 0.7, ease: SNAPPY_EASE },
                    },
                  }
            }
            style={{ overflow: 'hidden', willChange: 'height, opacity' }}
          >
            <div className="disclosure-body">{children}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
