import { createContext, useCallback, useMemo, useRef } from 'react';

export const PageRevealContext = createContext(null);

export function PageRevealProvider({ children }) {
  const nextIndex = useRef(0);
  const registerReveal = useCallback(
    () => Math.min(nextIndex.current++ * 0.15, 0.75),
    []
  );
  const value = useMemo(() => ({ registerReveal }), [registerReveal]);

  return (
    <PageRevealContext.Provider value={value}>
      {children}
    </PageRevealContext.Provider>
  );
}
