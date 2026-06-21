"use client";

import { useEffect, useRef, useState, useCallback } from "react";

export type AsyncStatus = "idle" | "loading" | "success" | "error";

export interface AsyncState<T> {
  data: T | null;
  status: AsyncStatus;
  error: string | null;
  refetch: () => void;
}

/**
 * Wraps an async fetcher with standardized loading / error / data state and
 * a request-id guard so that fast filter changes don't let a slow, stale
 * response overwrite a newer one (classic race condition in search UIs).
 */
export function useAsync<T>(fetcher: () => Promise<T>, deps: unknown[]): AsyncState<T> {
  const [data, setData] = useState<T | null>(null);
  const [status, setStatus] = useState<AsyncStatus>("idle");
  const [error, setError] = useState<string | null>(null);
  const requestIdRef = useRef(0);

  const run = useCallback(() => {
    const thisRequestId = ++requestIdRef.current;
    setStatus("loading");
    setError(null);

    fetcher()
      .then((result) => {
        if (requestIdRef.current !== thisRequestId) return; // stale response, ignore
        setData(result);
        setStatus("success");
      })
      .catch((err: unknown) => {
        if (requestIdRef.current !== thisRequestId) return;
        setError(err instanceof Error ? err.message : "Something went wrong.");
        setStatus("error");
      });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  useEffect(() => {
    run();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  return { data, status, error, refetch: run };
}
