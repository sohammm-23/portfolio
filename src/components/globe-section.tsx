"use client";

import dynamic from "next/dynamic";
import {
  Component,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { RotateCcw } from "lucide-react";

import { Button } from "@/components/ui/button";
import type { GlobeApi } from "@/components/globe-canvas";
import { useMinuteClock } from "@/hooks/use-minute-clock";
import { describePin, type Pin } from "@/lib/time";

const MAX_SIZE = 480;

const GlobeCanvas = dynamic(() => import("@/components/globe-canvas"), {
  ssr: false,
  loading: () => <GlobeSkeleton />,
});

function GlobeSkeleton() {
  return (
    <div
      aria-hidden="true"
      data-globe-loading
      className="grid h-[280px] w-[280px] place-items-center rounded-full border border-dashed border-rule-strong font-mono text-[10.5px] uppercase tracking-[0.09em] text-faint min-[600px]:h-[420px] min-[600px]:w-[420px]"
    >
      loading globe…
    </div>
  );
}

function GlobeFallback() {
  return (
    <div
      data-globe-fallback
      className="w-full max-w-[420px] rounded-xl border border-dashed border-rule-strong px-5 py-8 text-center font-mono text-[11.5px] leading-relaxed text-faint"
    >
      <p className="text-[12px] font-medium uppercase tracking-[0.08em] text-ink-soft">
        3d globe needs webgl
      </p>
      <p className="mt-1.5">no problem — chennai&apos;s time is in the card below.</p>
    </div>
  );
}

class GlobeBoundary extends Component<
  { children: ReactNode; fallback: ReactNode },
  { failed: boolean }
> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}

function webglAvailable(): "webgl" | "none" {
  try {
    const canvas = document.createElement("canvas");
    return canvas.getContext("webgl2") ?? canvas.getContext("webgl") ? "webgl" : "none";
  } catch {
    return "none";
  }
}

let webglCache: "webgl" | "none" | null = null;

function getWebglSupport(): "webgl" | "none" {
  if (webglCache === null) webglCache = webglAvailable();
  return webglCache;
}

function subscribeNever() {
  return () => {};
}

function getServerSupport(): "checking" {
  return "checking";
}

export function GlobeSection() {
  const now = useMinuteClock();
  const [pin, setPin] = useState<Pin | null>(null);
  const [size, setSize] = useState(0);
  const support = useSyncExternalStore(subscribeNever, getWebglSupport, getServerSupport);
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const apiRef = useRef<GlobeApi | null>(null);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const update = () => setSize(Math.floor(Math.min(el.clientWidth, MAX_SIZE)));
    update();
    const observer = new ResizeObserver(update);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const handlePick = useCallback((next: Pin) => setPin(next), []);

  const goHome = useCallback(() => {
    setPin(null);
    apiRef.current?.home();
  }, []);

  const readout = useMemo(() => describePin(pin, now), [pin, now]);

  return (
    <section id="globe" aria-labelledby="globe-title" className="pb-14 max-[599px]:pb-11">
      <div className="flex items-baseline justify-between gap-4 border-b border-ink pb-[11px]">
        <h2 id="globe-title" className="eyebrow text-ink">
          where are you?
        </h2>
        <span className="font-mono text-[10.5px] leading-none font-normal tracking-[0.09em] whitespace-nowrap text-faint uppercase">
          <span className="hidden min-[360px]:inline">tap a spot · drag to spin</span>
          <span className="min-[360px]:hidden">tap the globe</span>
        </span>
      </div>

      <div
        ref={wrapRef}
        className="mx-auto mt-5 flex w-full min-h-[280px] items-center justify-center max-[599px]:mt-4"
      >
        {support === "webgl" ? (
          <GlobeBoundary fallback={<GlobeFallback />}>
            <GlobeCanvas size={size} pin={pin} onPick={handlePick} apiRef={apiRef} />
          </GlobeBoundary>
        ) : support === "none" ? (
          <GlobeFallback />
        ) : (
          <GlobeSkeleton />
        )}
      </div>

      <div
        aria-live="polite"
        className="mt-4 rounded-xl border border-surface-border bg-surface px-4 py-3 backdrop-blur-sm max-[599px]:px-3.5"
      >
        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1.5">
          <p className="flex min-w-0 items-center gap-2 font-mono text-[12.5px] font-medium leading-snug text-ink">
            <span aria-hidden="true" className="size-1.5 flex-none rounded-full bg-brand" />
            <span className="tabular" suppressHydrationWarning>
              {readout.main}
            </span>
          </p>
          {pin && (
            <Button
              variant="ghost"
              size="xs"
              onClick={goHome}
              className="-mr-1 h-6 gap-1 rounded-md px-1.5 font-mono text-[10px] font-medium tracking-[0.09em] text-faint uppercase hover:bg-rule hover:text-ink"
            >
              <RotateCcw className="size-3" aria-hidden="true" />
              back to chennai
            </Button>
          )}
        </div>
        <div
          suppressHydrationWarning
          className="mt-1.5 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-0.5 font-mono text-[10.5px] leading-relaxed tracking-[0.03em] text-faint"
        >
          <span>{readout.sub}</span>
          <span className="tabular whitespace-nowrap">{readout.coords}</span>
        </div>
      </div>
    </section>
  );
}
