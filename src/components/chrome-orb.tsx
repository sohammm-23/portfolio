"use client";

import { useEffect, useId, useRef } from "react";

import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";
import { cn } from "@/lib/utils";

/**
 * A small liquid-chrome orb used as the site mark next to the name.
 *
 * Pure SVG, no image: a dark-to-bright radial "metal" gradient is warped by
 * slowly drifting fractal noise (feTurbulence → feDisplacementMap) and lit with
 * a specular highlight from the same noise, so it reads as molten chrome.
 * It is greyscale at rest and picks up the brand accent while its parent
 * `group` is hovered or focused. Motion stops under prefers-reduced-motion.
 */
export function ChromeOrb({ className }: { className?: string }) {
  const uid = useId().replace(/:/g, "");
  const svgRef = useRef<SVGSVGElement | null>(null);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;
    if (reduced) svg.pauseAnimations();
    else svg.unpauseAnimations();
  }, [reduced]);

  const metal = `orb-metal-${uid}`;
  const liquid = `orb-liquid-${uid}`;
  const clip = `orb-clip-${uid}`;

  return (
    <span
      aria-hidden="true"
      className={cn(
        "relative isolate inline-block flex-none overflow-hidden rounded-full",
        "shadow-[0_4px_14px_-4px_rgba(0,0,0,0.55),inset_0_0_0_1px_rgba(255,255,255,0.08)]",
        className,
      )}
    >
      <svg ref={svgRef} viewBox="0 0 100 100" className="block size-full">
        <defs>
          {/* Sphere shading: lit upper-left, falling off to near-black at the rim. */}
          <radialGradient id={metal} cx="38%" cy="32%" r="78%">
            <stop offset="0" stopColor="#ffffff" />
            <stop offset="0.45" stopColor="#bdb8b3" />
            <stop offset="0.8" stopColor="#3a3633" />
            <stop offset="1" stopColor="#0a0908" />
          </radialGradient>

          {/* Specular hotspot, screened on top. */}
          <radialGradient id={`${metal}-hi`} cx="34%" cy="26%" r="26%">
            <stop offset="0" stopColor="#ffffff" stopOpacity="0.95" />
            <stop offset="1" stopColor="#ffffff" stopOpacity="0" />
          </radialGradient>

          {/*
            Liquid reflections: low-frequency noise, blurred smooth, then pushed
            through a zig-zag transfer table so its gradients fold into the
            alternating dark / bright bands that make metal read as chrome.
            The noise frequency drifts slowly, so the bands flow.
          */}
          <filter
            id={liquid}
            x="0"
            y="0"
            width="100"
            height="100"
            filterUnits="userSpaceOnUse"
            colorInterpolationFilters="sRGB"
          >
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.014"
              numOctaves="2"
              seed="23"
              result="noise"
            >
              <animate
                attributeName="baseFrequency"
                dur="18s"
                values="0.014;0.021;0.017;0.014"
                repeatCount="indefinite"
              />
            </feTurbulence>
            <feColorMatrix
              in="noise"
              type="matrix"
              values="1 0 0 0 0  1 0 0 0 0  1 0 0 0 0  0 0 0 0 1"
              result="grey"
            />
            <feGaussianBlur in="grey" stdDeviation="1.6" result="smooth" />
            <feComponentTransfer in="smooth" result="bands">
              <feFuncR type="table" tableValues="0.04 0.92 0.12 1 0.06 0.75 0.02" />
              <feFuncG type="table" tableValues="0.04 0.92 0.12 1 0.06 0.75 0.02" />
              <feFuncB type="table" tableValues="0.04 0.92 0.12 1 0.06 0.75 0.02" />
            </feComponentTransfer>
            <feBlend in="bands" in2="SourceGraphic" mode="multiply" />
          </filter>

          <clipPath id={clip}>
            <circle cx="50" cy="50" r="50" />
          </clipPath>
        </defs>

        <g clipPath={`url(#${clip})`}>
          <rect width="100" height="100" fill={`url(#${metal})`} filter={`url(#${liquid})`} />
          <rect width="100" height="100" fill={`url(#${metal}-hi)`} style={{ mixBlendMode: "screen" }} />
        </g>
      </svg>

      {/* Accent tint: invisible at rest, washes the chrome in brand colour on hover/focus. */}
      <span className="pointer-events-none absolute inset-0 rounded-full bg-brand opacity-0 mix-blend-color transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100" />
    </span>
  );
}
