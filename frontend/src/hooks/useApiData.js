"use client";

import { useEffect, useState } from "react";
import { api } from "@/lib/api";

export function useApiData(path) {
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);
  const [version, setVersion] = useState(0);

  useEffect(() => {
    let ignore = false;

    async function load() {
      try {
        const result = await api.get(path);
        if (ignore) return;
        setData(result);
        setError(null);
      } catch (err) {
        if (!ignore) setError(err);
      }
    }

    load();
    return () => {
      ignore = true;
    };
  }, [path, version]);

  function reload() {
    setError(null);
    setVersion((current) => current + 1);
  }

  return { data, setData, error, reload };
}
