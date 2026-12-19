import { AnimatePresence, motion, useReducedMotion } from 'motion/react';

const MODAL_EASE = [0.22, 1, 0.36, 1];

export default function AnimatedModal({
  open,
  onClose,
  children,
  backdropClassName = 'student-modal-backdrop',
  panelClassName = '',
  ...dialogProps
}) {
  const reduced = useReducedMotion();

  return (
    <AnimatePresence initial={false}>
      {open && (
        <motion.div
          key="modal-backdrop"
          className={backdropClassName}
          role="dialog"
          aria-modal="true"
          onClick={onClose}
          initial={reduced ? { opacity: 1 } : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{
            opacity: 0,
            transition: { duration: reduced ? 0 : 0.62, ease: MODAL_EASE },
          }}
          transition={{ duration: reduced ? 0 : 0.62, ease: MODAL_EASE }}
          {...dialogProps}
        >
          <motion.div
            className={panelClassName}
            onClick={(event) => event.stopPropagation()}
            initial={reduced ? { opacity: 1 } : { opacity: 0, y: 20, scale: 0.975 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={
              reduced
                ? { opacity: 0, transition: { duration: 0 } }
                : {
                    opacity: 0,
                    y: 10,
                    scale: 0.985,
                    transition: { duration: 0.56, ease: MODAL_EASE },
                  }
            }
            transition={{ duration: reduced ? 0 : 0.66, ease: MODAL_EASE }}
          >
            {children}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
