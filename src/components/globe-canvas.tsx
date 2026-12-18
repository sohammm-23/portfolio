"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Globe, { type GlobeMethods } from "react-globe.gl";
import * as THREE from "three";
import { useTheme } from "next-themes";
import lookupTz from "tz-lookup";

import world from "@/data/world.json";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";
import { CHENNAI, zoneLabel, type Pin } from "@/lib/time";

export type GlobeApi = { home: () => void };

type ThemeName = "light" | "dark";

type Palette = {
  ocean: string;
  land: string;
  landBorder: string;
  atmosphere: string;
  atmosphereAltitude: number;
  specular: string;
};

/** Colours mirror the site tokens in globals.css. */
const PALETTES: Record<ThemeName, Palette> = {
  light: {
    // Warm "paper map": deeper stone ocean, pale cream land on top.
    ocean: "#a39a8c",
    land: "#f0ebe2",
    landBorder: "rgba(28,25,23,0.2)",
    atmosphere: "#c2410c",
    atmosphereAltitude: 0.09,
    specular: "#d3ccc0",
  },
  dark: {
    // Espresso ocean with warm taupe land, so the globe sits in the new
    // brown/black background.
    ocean: "#201814",
    land: "#6a5c50",
    landBorder: "rgba(246,236,224,0.22)",
    atmosphere: "#fb923c",
    atmosphereAltitude: 0.12,
    specular: "#3d2f25",
  },
};

const HOME_POV = { lat: 16, lng: 75, altitude: 1.6 };
const PIN_ALTITUDE = 0.012;
const NEAR_CHENNAI = 0.75; // degrees
// Antarctica is not in the bundled geometry; keep the rest as GeoJSON features.
const LAND = (world as { features: object[] }).features;

type OrbitControlsLike = {
  autoRotate: boolean;
  autoRotateSpeed: number;
  enableZoom: boolean;
  enablePan: boolean;
};

export default function GlobeCanvas({
  size,
  pin,
  onPick,
  apiRef,
}: {
  size: number;
  pin: Pin | null;
  onPick: (pin: Pin) => void;
  apiRef: React.RefObject<GlobeApi | null>;
}) {
  const globeRef = useRef<GlobeMethods | undefined>(undefined);
  const homePinRef = useRef<HTMLDivElement | null>(null);
  const youPinRef = useRef<HTMLDivElement | null>(null);
  const { resolvedTheme } = useTheme();
  const theme: ThemeName = resolvedTheme === "light" ? "light" : "dark";
  const palette = PALETTES[theme];
  const reduced = usePrefersReducedMotion();
  const reducedRef = useRef(reduced);
  const [touching, setTouching] = useState(false);
  const idleTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const nearChennai =
    !!pin &&
    Math.abs(pin.lat - CHENNAI.lat) < NEAR_CHENNAI &&
    Math.abs(pin.lng - CHENNAI.lng) < NEAR_CHENNAI;
  const showYouPin = !!pin && !nearChennai;
  // Label the dropped pin with its timezone's city (or "open ocean").
  const youLabel = pin ? zoneLabel(pin.tz) : "";

  const onPickRef = useRef(onPick);
  useEffect(() => {
    onPickRef.current = onPick;
  }, [onPick]);

  useEffect(() => {
    reducedRef.current = reduced;
  }, [reduced]);

  // Once the globe instance exists: aim the camera at India and expose `home()`.
  useEffect(() => {
    const globe = globeRef.current;
    if (!globe) return;
    globe.pointOfView(HOME_POV, 0);
    apiRef.current = {
      home: () => {
        globeRef.current?.pointOfView(HOME_POV, reducedRef.current ? 0 : 700);
      },
    };
  }, [apiRef, size]);

  // Orbit controls: drag to rotate, no wheel zoom (page scroll stays intact),
  // slow auto-rotate while idle, off for reduced motion.
  useEffect(() => {
    const globe = globeRef.current;
    if (!globe) return;
    const controls = globe.controls() as unknown as OrbitControlsLike;
    controls.enableZoom = false;
    controls.enablePan = false;
    controls.autoRotateSpeed = 0.38;
    controls.autoRotate = !reduced && !touching;
  }, [size, reduced, touching, theme]);

  // Sphere material follows the active theme.
  const oceanMaterial = useMemo(
    () =>
      new THREE.MeshPhongMaterial({
        color: palette.ocean,
        specular: palette.specular,
        shininess: 6,
      }),
    [palette.ocean, palette.specular],
  );
  useEffect(() => () => oceanMaterial.dispose(), [oceanMaterial]);

  // Track the pins' screen positions with the globe's own camera. The pins are
  // plain DOM nodes layered over the canvas, so they stay crisp and styleable.
  useEffect(() => {
    const globe = globeRef.current;
    if (!globe || size <= 0) return;
    let frame = 0;

    const place = (el: HTMLDivElement | null, lat: number, lng: number, active: boolean) => {
      if (!el) return;
      if (!active) {
        el.style.opacity = "0";
        return;
      }
      const p = globe.getCoords(lat, lng, PIN_ALTITUDE);
      const cam = globe.camera().position;
      const dx = cam.x - p.x;
      const dy = cam.y - p.y;
      const dz = cam.z - p.z;
      const facing =
        (p.x * dx + p.y * dy + p.z * dz) /
        (Math.hypot(p.x, p.y, p.z) * Math.hypot(dx, dy, dz));
      const s = globe.getScreenCoords(lat, lng, PIN_ALTITUDE);
      const onCanvas = s.x >= 0 && s.y >= 0 && s.x <= size && s.y <= size;
      el.style.transform = `translate3d(${s.x.toFixed(1)}px, ${s.y.toFixed(1)}px, 0)`;
      el.style.opacity = facing > 0.33 && onCanvas ? "1" : "0";
    };

    const tick = () => {
      place(homePinRef.current, nearChennai && pin ? pin.lat : CHENNAI.lat, nearChennai && pin ? pin.lng : CHENNAI.lng, true);
      place(youPinRef.current, pin ? pin.lat : 0, pin ? pin.lng : 0, showYouPin);
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [size, pin, nearChennai, showYouPin]);

  const pickAt = useCallback((lat: number, lng: number) => {
    let tz = "Etc/UTC";
    try {
      tz = lookupTz(lat, lng);
    } catch {
      // keep UTC if the lookup has no answer for this point
    }
    onPickRef.current({ lat, lng, tz });
  }, []);

  const handleGlobeClick = useCallback(
    ({ lat, lng }: { lat: number; lng: number }) => pickAt(lat, lng),
    [pickAt],
  );

  // Clicks that land on a country polygon (i.e. land) arrive here instead.
  const handlePolygonClick = useCallback(
    (_polygon: object, _event: MouseEvent, coords: { lat: number; lng: number }) => {
      if (coords) pickAt(coords.lat, coords.lng);
    },
    [pickAt],
  );

  const beginTouch = useCallback(() => {
    if (idleTimer.current) clearTimeout(idleTimer.current);
    setTouching(true);
  }, []);

  const endTouch = useCallback(() => {
    if (idleTimer.current) clearTimeout(idleTimer.current);
    idleTimer.current = setTimeout(() => setTouching(false), 2600);
  }, []);

  useEffect(
    () => () => {
      if (idleTimer.current) clearTimeout(idleTimer.current);
    },
    [],
  );

  const capColor = useCallback(() => palette.land, [palette.land]);
  const sideColor = useCallback(() => "rgba(0,0,0,0)", []);
  const strokeColor = useCallback(() => palette.landBorder, [palette.landBorder]);

  return (
    <div
      className="relative touch-none"
      style={{ width: size, height: size }}
      onPointerDown={beginTouch}
      onPointerUp={endTouch}
      onPointerCancel={endTouch}
      onPointerLeave={endTouch}
    >
      <div
        role="img"
        aria-label="Interactive 3D globe with a pin on Chennai. Click or tap any spot to drop a pin and see its local time; drag to rotate."
      >
        {size > 0 && (
          <Globe
            ref={globeRef}
            width={size}
            height={size}
            backgroundColor="rgba(0,0,0,0)"
            globeMaterial={oceanMaterial}
            showAtmosphere
            atmosphereColor={palette.atmosphere}
            atmosphereAltitude={palette.atmosphereAltitude}
            polygonsData={LAND}
            polygonAltitude={0.008}
            polygonCapColor={capColor}
            polygonSideColor={sideColor}
            polygonStrokeColor={strokeColor}
            polygonsTransitionDuration={0}
            onPolygonClick={handlePolygonClick}
            onGlobeClick={handleGlobeClick}
          />
        )}
      </div>

      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div ref={homePinRef} className="globe-pin">
          <span className="globe-pin__label">chennai</span>
          <span className="globe-pin__ring" />
          <span className="globe-pin__dot" />
        </div>
        <div ref={youPinRef} className="globe-pin">
          <span className="globe-pin__label">{youLabel}</span>
          <span className="globe-pin__ring" />
          <span className="globe-pin__dot" />
        </div>
      </div>
    </div>
  );
}
