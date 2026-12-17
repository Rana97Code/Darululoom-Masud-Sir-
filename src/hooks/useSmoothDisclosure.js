import { useCallback, useEffect, useRef, useState } from 'react';
import { MOTION } from '../styles/motion';

export default function useSmoothDisclosure(
  initialOpen = false,
  durationMs = MOTION.collapse.durationMs,
  controlledOpen
) {
  const containerRef = useRef(null);
  const timerRef = useRef(null);
  const rafRef = useRef(null);
  const isControlled = typeof controlledOpen === 'boolean';
  const [internalOpen, setInternalOpen] = useState(Boolean(initialOpen));

  const isOpen = isControlled ? controlledOpen : internalOpen;

  const clearPendingMotion = useCallback(() => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
  }, []);

  const expand = useCallback(() => {
    const el = containerRef.current;
    clearPendingMotion();

    if (!isControlled) {
      setInternalOpen(true);
    }

    if (!el) return;
    el.setAttribute('open', '');
    rafRef.current = requestAnimationFrame(() => {
      rafRef.current = requestAnimationFrame(() => {
        rafRef.current = null;
      });
    });
  }, [clearPendingMotion, isControlled]);

  const collapse = useCallback(() => {
    const el = containerRef.current;
    clearPendingMotion();

    if (!isControlled) {
      setInternalOpen(false);
    }

    if (!el) return;
    timerRef.current = setTimeout(() => {
      el.removeAttribute('open');
      timerRef.current = null;
    }, durationMs);
  }, [clearPendingMotion, durationMs, isControlled]);

  // Sync DOM `open` attribute when controlledOpen changes (e.g., another item opens)
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    if (isOpen) {
      el.setAttribute('open', '');
      if (timerRef.current) {
        clearTimeout(timerRef.current);
        timerRef.current = null;
      }
    } else if (el.hasAttribute('open')) {
      if (timerRef.current) clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => {
        el.removeAttribute('open');
        timerRef.current = null;
      }, durationMs);
    }
  }, [isOpen, durationMs]);

  useEffect(() => {
    if (!isControlled && initialOpen && containerRef.current) {
      containerRef.current.setAttribute('open', '');
    }
    return () => clearPendingMotion();
  }, [clearPendingMotion, initialOpen, isControlled]);

  const toggle = useCallback(
    (event) => {
      if (event) event.preventDefault();
      if (isOpen) {
        collapse();
      } else {
        expand();
      }
    },
    [isOpen, collapse, expand]
  );

  return {
    containerRef,
    isOpen,
    toggle,
    expand,
    collapse,
  };
}