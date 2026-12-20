
import { useCallback, useEffect, useRef, useState } from 'react';

export function useAsyncData(fetcher, deps = []) {
  const [state, setState] = useState({
    data: undefined,
    isLoading: true,
    isError: false,
    error: null,
  });

  const requestIdRef = useRef(0);
  const mountedRef = useRef(true);

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
    };
  }, []);

  const run = useCallback(async () => {
    const requestId = ++requestIdRef.current;

    setState((prev) => ({
      ...prev,
      isLoading: true,
      isError: false,
      error: null,
    }));

    try {
      const data = await fetcher();
      if (!mountedRef.current || requestId !== requestIdRef.current) return;
      setState({ data, isLoading: false, isError: false, error: null });
    } catch (error) {
      if (!mountedRef.current || requestId !== requestIdRef.current) return;
      setState((prev) => ({
        ...prev,
        isLoading: false,
        isError: true,
        error,
      }));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  useEffect(() => {
    run();
  }, [run]);

  return { ...state, refetch: run };
}