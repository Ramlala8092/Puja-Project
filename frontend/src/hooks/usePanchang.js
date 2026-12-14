import { useEffect, useState } from "react";
import { getDays, getEvents } from "../services/panchangService";

function useAsync(load, key) {
  const [state, setState] = useState({ key: null });

  useEffect(() => {
    let cancelled = false;
    load().then(
      (data) => !cancelled && setState({ key, data }),
      (error) => !cancelled && setState({ key, error })
    );
    return () => {
      cancelled = true;
    };
    // `load` is recreated each render; `key` describes what it loads.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);

  const current = state.key === key;
  return { data: current ? state.data : undefined, error: current ? state.error : undefined, loading: !current };
}

export const useDays = (from, to = from) => useAsync(() => getDays(from, to), `${from}:${to}`);
export const useEvents = () => useAsync(getEvents, "events");
