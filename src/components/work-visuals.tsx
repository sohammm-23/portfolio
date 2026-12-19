"use client";

import { useCallback, useEffect, useId, useRef } from "react";

/**
 * Small animated illustrations of what each role built. They are decorative
 * (aria-hidden): the role's text says the same thing in words.
 *
 * Both only animate while on screen, and stay still under
 * prefers-reduced-motion (the CSS for that lives in globals.css under
 * `.work-visual`).
 */

/** Sets data-playing on the element while it is in view; pauses SVG SMIL when not. */
function usePlayWhileVisible<T extends HTMLElement>(onTick?: () => void, tickMs = 0) {
  const ref = useRef<T | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const svgs = Array.from(el.querySelectorAll("svg"));
    let timer: ReturnType<typeof setInterval> | undefined;

    const set = (playing: boolean) => {
      const on = playing && !reduce;
      el.dataset.playing = on ? "true" : "false";
      for (const svg of svgs) {
        if (on) svg.unpauseAnimations();
        else svg.pauseAnimations();
      }
      if (timer) clearInterval(timer);
      timer = on && onTick && tickMs ? setInterval(onTick, tickMs) : undefined;
    };

    set(false);
    const io = new IntersectionObserver(([entry]) => set(entry.isIntersecting), {
      threshold: 0.2,
    });
    io.observe(el);
    return () => {
      io.disconnect();
      if (timer) clearInterval(timer);
    };
  }, [onTick, tickMs]);

  return ref;
}

/* ------------------------------------------------------------------ */
/* Consilio: a bus travelling a route, stops lighting up, live ETA.    */
/* ------------------------------------------------------------------ */

const ROUTE = "M18 128 C 70 128, 82 52, 146 60 S 228 132, 272 82 S 306 34, 312 26";
const STOPS: Array<[number, number]> = [
  [18, 128],
  [104, 74],
  [196, 104],
  [272, 82],
  [312, 26],
];
const TRIP_SECONDS = 10;

export function BusTrackerVisual() {
  const routeId = `route-${useId().replace(/:/g, "")}`;
  const etaRef = useRef<HTMLSpanElement | null>(null);
  const eta = useRef(4);
  const tick = useCallback(() => {
    eta.current = eta.current <= 1 ? 4 : eta.current - 1;
    if (etaRef.current) etaRef.current.textContent = `${eta.current} min`;
  }, []);
  const ref = usePlayWhileVisible<HTMLDivElement>(tick, (TRIP_SECONDS * 1000) / 4);

  return (
    <div ref={ref} aria-hidden="true" className="work-visual relative">
      <svg viewBox="0 0 330 150" className="block h-auto w-full overflow-visible">
        <path
          id={routeId}
          d={ROUTE}
          fill="none"
          strokeWidth="9"
          strokeLinecap="round"
          style={{ stroke: "var(--rule)" }}
        />
        <path
          d={ROUTE}
          fill="none"
          style={{ stroke: "var(--brand)" }}
          strokeWidth="2"
          strokeDasharray="3 7"
          strokeLinecap="round"
          opacity="0.75"
        />
        {STOPS.map(([x, y], i) => (
          <g key={i}>
            <circle cx={x} cy={y} r="5.5" strokeWidth="2" style={{ fill: "var(--bg)", stroke: "var(--brand)" }} />
            {/* each stop fills in as the bus passes it, then resets with the loop */}
            <circle cx={x} cy={y} r="3.5" opacity="0" style={{ fill: "var(--brand)" }}>
              <animate
                attributeName="opacity"
                values="0;1"
                keyTimes={`0;${Math.max(0.001, i / (STOPS.length - 1)).toFixed(3)}`}
                calcMode="discrete"
                dur={`${TRIP_SECONDS}s`}
                repeatCount="indefinite"
              />
            </circle>
          </g>
        ))}
        <g>
          <circle r="15" opacity="0.22" style={{ fill: "var(--brand)" }}>
            <animate attributeName="r" values="9;17;9" dur="1.6s" repeatCount="indefinite" />
          </circle>
          <circle r="7.5" strokeWidth="2" style={{ fill: "var(--brand)", stroke: "var(--bg)" }} />
          <animateMotion dur={`${TRIP_SECONDS}s`} repeatCount="indefinite" rotate="0">
            <mpath href={`#${routeId}`} />
          </animateMotion>
        </g>
      </svg>

      <div className="absolute top-0 left-0 rounded-lg border border-surface-border bg-surface px-2.5 py-1.5 font-mono text-[11px] leading-tight text-faint backdrop-blur-sm">
        <span>next stop</span>
        <br />
        <span className="text-[14px] font-semibold text-brand">
          ETA <span ref={etaRef}>4 min</span>
        </span>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* IOCL: equipment images scanned in turn, a confidence bar fills.     */
/* ------------------------------------------------------------------ */

const TILES: Array<{ label: string; score: string; icon: React.ReactNode }> = [
  {
    label: "valve",
    score: "0.97",
    icon: (
      <>
        <circle cx="32" cy="36" r="13" />
        <path d="M14 36H5M59 36h-9M32 23V11M24 11h16" />
      </>
    ),
  },
  {
    label: "pump",
    score: "0.94",
    icon: (
      <>
        <rect x="10" y="24" width="30" height="24" rx="4" />
        <circle cx="48" cy="36" r="9" />
        <path d="M6 54h52" />
      </>
    ),
  },
  {
    label: "gauge",
    score: "0.91",
    icon: (
      <>
        <circle cx="32" cy="35" r="20" />
        <path d="M32 35l11-10M19 41h4M41 41h4" />
      </>
    ),
  },
];

export function ClassifierVisual() {
  const ref = usePlayWhileVisible<HTMLDivElement>();

  return (
    <div ref={ref} aria-hidden="true" className="work-visual grid grid-cols-3 gap-2.5">
      {TILES.map((tile, i) => (
        <div
          key={tile.label}
          className="cls-tile relative overflow-hidden rounded-xl border border-surface-border bg-surface px-2.5 pt-2.5 pb-2"
          style={{ ["--i" as string]: i }}
        >
          <svg
            viewBox="0 0 64 64"
            className="block h-12 w-full text-faint"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
          >
            {tile.icon}
          </svg>
          <span className="cls-scan pointer-events-none absolute inset-x-0 top-2.5 h-[2px] bg-brand shadow-[0_0_10px_var(--brand)]" />
          <div className="cls-label mt-1.5 flex items-baseline justify-between font-mono text-[10.5px] leading-none text-ink-soft">
            <span>{tile.label}</span>
            <span className="text-brand">{tile.score}</span>
          </div>
          <div className="mt-1.5 h-[3px] overflow-hidden rounded-full bg-rule">
            <div
              className="cls-bar h-full rounded-full bg-brand"
              style={{ ["--w" as string]: `${Number(tile.score) * 100}%` }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}
