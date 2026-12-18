import { useCallback, useEffect, useState } from 'react';

export function useAsyncData(fetcher, deps = []) {
  const [state, setState] = useState({
    data: undefined,
    isLoading: true,
    isError: false,
    error: null,
  });

  const run = useCallback(async () => {
    setState((s) => ({ ...s, isLoading: true, isError: false, error: null }));
    try {
      const data = await fetcher();
      setState({ data, isLoading: false, isError: false, error: null });
    } catch (error) {
      setState((s) => ({ ...s, isLoading: false, isError: true, error }));
    }
  }, deps); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    run();
  }, [run]);

  return { ...state, refetch: run };
}