import { useCallback, useEffect, useRef, useState } from "react";
import { apiErrorMessage } from "../services/api";

/**
 * Small data-fetching hook: loading, error, refetch and cancellation.
 *
 * `loader` must be a stable function (wrap it in useCallback) and `deps`
 * controls when it re-runs.
 */
export function useApi(loader, deps = [], options = {}) {
  const { immediate = true } = options;
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(immediate);
  const [error, setError] = useState(null);
  const mounted = useRef(true);

  useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
    };
  }, []);

  const run = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const result = await loader();
      if (mounted.current) setData(result);
      return result;
    } catch (caught) {
      if (mounted.current) setError(apiErrorMessage(caught));
      return null;
    } finally {
      if (mounted.current) setLoading(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  useEffect(() => {
    if (immediate) run();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [run, immediate]);

  return { data, loading, error, refetch: run, setData };
}

export default useApi;
