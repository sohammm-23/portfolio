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

const MAX_SIZE = 460;

const GlobeCanvas = dynamic(() => import("@/components/globe-canvas"), {
  ssr: false,
  loading: () => <GlobeSkeleton />,
});

function GlobeSkeleton() {
  return (
    <div
      aria-hidden="true"
      data-globe-loading
      className="grid h-[290px] w-[290px] place-items-center rounded-full border border-dashed border-rule-strong text-[12.5px] text-faint min-[600px]:h-[420px] min-[600px]:w-[420px]"
    >
      Loading globe…
    </div>
  );
}

function GlobeFallback() {
  return (
    <div
      data-globe-fallback
      className="w-full rounded-2xl border border-dashed border-rule-strong px-6 py-10 text-center text-[13px] leading-relaxed text-faint"
    >
      <p className="text-[14px] font-medium tracking-[-0.005em] text-ink-soft">
        3D globe needs WebGL
      </p>
      <p className="mt-1.5">No problem — Chennai&apos;s time is in the card below.</p>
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

/**
 * The interactive globe panel that sits in the right-hand column of the hero:
 * caption row, globe canvas, and the live time readout card.
 */
export function GlobePanel() {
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
    <div id="globe" aria-labelledby="globe-title" className="mx-auto w-full max-w-[460px]">
      <div className="flex items-baseline justify-between gap-4 pb-3">
        <h2
          id="globe-title"
          className="text-[13.5px] leading-none font-medium tracking-[-0.005em] text-ink"
        >
          Where are you?
        </h2>
        <span className="text-[12px] leading-none font-normal tracking-[-0.003em] whitespace-nowrap text-faint">
          <span className="hidden min-[360px]:inline">Tap a spot · drag to spin</span>
          <span className="min-[360px]:hidden">Tap the globe</span>
        </span>
      </div>

      <div
        ref={wrapRef}
        className="flex min-h-[290px] w-full items-center justify-center min-[600px]:min-h-[420px]"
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
        className="mt-4 w-full rounded-2xl border border-surface-border bg-surface px-4 py-3.5 shadow-[0_12px_32px_-24px_rgba(0,0,0,0.55)] backdrop-blur-sm md:px-5"
      >
        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1.5">
          <p className="flex min-w-0 items-center gap-2 font-mono text-[12.5px] leading-snug font-medium tracking-[-0.01em] text-ink">
            <span aria-hidden="true" className="size-[7px] flex-none rounded-full bg-brand" />
            <span className="tabular" suppressHydrationWarning>
              {readout.main}
            </span>
          </p>
          {pin && (
            <Button
              variant="ghost"
              size="sm"
              onClick={goHome}
              className="-mr-1.5 h-6 gap-1.5 rounded-lg px-2 text-[12px] font-normal text-faint hover:bg-rule hover:text-ink"
            >
              <RotateCcw className="size-3" aria-hidden="true" />
              Back to Chennai
            </Button>
          )}
        </div>
        <div
          suppressHydrationWarning
          className="mt-1.5 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 text-[12.5px] leading-relaxed font-normal tracking-[-0.003em] text-faint max-[599px]:text-[12px]"
        >
          <span>{readout.sub}</span>
          <span className="tabular font-mono text-[11px] tracking-[0.01em] whitespace-nowrap">
            {readout.coords}
          </span>
        </div>
      </div>
    </div>
  );
}
