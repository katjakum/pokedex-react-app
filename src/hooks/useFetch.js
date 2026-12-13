import { useEffect, useState } from "react";
import axios from "axios";

// Responses are cached so the same url is only fetched once per visit.
const cache = new Map();

export default function useFetch(url) {
  const [state, setState] = useState(() => ({
    data: cache.get(url) ?? null,
    loading: url ? !cache.has(url) : false,
    error: null,
  }));

  useEffect(() => {
    if (!url) {
      setState({ data: null, loading: false, error: null });
      return;
    }
    if (cache.has(url)) {
      setState({ data: cache.get(url), loading: false, error: null });
      return;
    }

    let ignore = false;
    setState({ data: null, loading: true, error: null });

    axios
      .get(url)
      .then((res) => {
        cache.set(url, res.data);
        if (!ignore) setState({ data: res.data, loading: false, error: null });
      })
      .catch((error) => {
        if (!ignore) setState({ data: null, loading: false, error });
      });

    return () => {
      ignore = true;
    };
  }, [url]);

  return state;
}
