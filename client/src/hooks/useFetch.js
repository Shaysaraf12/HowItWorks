import { useCallback, useEffect, useState } from 'react';

// `request` receives { signal }. Wrap it in useCallback (or define it outside
// the component) so it only changes when the request itself should change.
export function useFetch(request) {
  const [state, setState] = useState({ data: null, error: null });
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    setState({ data: null, error: null });

    request({ signal: controller.signal })
      .then((data) => {
        if (!controller.signal.aborted) setState({ data, error: null });
      })
      .catch((error) => {
        if (!controller.signal.aborted) setState({ data: null, error });
      });

    return () => controller.abort();
  }, [request, attempt]);

  const retry = useCallback(() => setAttempt((n) => n + 1), []);

  return { ...state, loading: !state.data && !state.error, retry };
}
