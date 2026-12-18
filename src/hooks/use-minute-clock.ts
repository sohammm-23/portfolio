"use client";

import { useMemo, useSyncExternalStore } from "react";

/** Ticks on every minute boundary and whenever the tab becomes visible again. */
function subscribe(onChange: () => void): () => void {
  let timer: ReturnType<typeof setTimeout>;

  const schedule = () => {
    const current = new Date();
    const ms = (60 - current.getSeconds()) * 1000 - current.getMilliseconds() + 25;
    timer = setTimeout(() => {
      onChange();
      schedule();
    }, ms);
  };
  schedule();

  const onVisible = () => {
    if (document.visibilityState === "visible") onChange();
  };
  document.addEventListener("visibilitychange", onVisible);

  return () => {
    clearTimeout(timer);
    document.removeEventListener("visibilitychange", onVisible);
  };
}

/** Start of the current minute, so the snapshot stays stable within a minute. */
const getSnapshot = () => Math.floor(Date.now() / 60_000) * 60_000;

/** No clock at build time: the static HTML must not bake in a time. */
const getServerSnapshot = () => null;

/**
 * Current time, re-rendered on every minute boundary (and when the tab wakes up).
 *
 * Returns `null` during prerendering and hydration, then the real time right
 * after. That keeps the prerendered HTML identical to the first client render,
 * so React never sees a hydration mismatch.
 */
export function useMinuteClock(): Date | null {
  const minute = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  return useMemo(() => (minute === null ? null : new Date(minute)), [minute]);
}
