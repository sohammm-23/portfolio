export const CHENNAI = {
  lat: 13.0827,
  lng: 80.2707,
  tz: "Asia/Kolkata",
  label: "chennai, india",
} as const;

export type Pin = { lat: number; lng: number; tz: string };

export type PlaceReadout = {
  main: string;
  sub: string;
  coords: string;
  ocean: boolean;
};

/** "7:42 pm" in the given IANA time zone. */
export function formatZoneTime(date: Date, tz: string): string {
  return new Intl.DateTimeFormat("en-US", {
    timeZone: tz,
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  })
    .format(date)
    .replace(/[\s\u00a0\u202f]+/g, " ")
    .toLowerCase();
}

/** Minutes east of UTC for an IANA zone at a given instant. */
export function zoneOffsetMinutes(date: Date, tz: string): number {
  // Etc/GMT±N uses inverted POSIX signs, and not every runtime accepts it.
  const etc = /^Etc\/GMT([+-])(\d{1,2})$/.exec(tz);
  if (etc) {
    return (etc[1] === "-" ? 1 : -1) * Number(etc[2]) * 60;
  }
  const name =
    new Intl.DateTimeFormat("en-US", { timeZone: tz, timeZoneName: "longOffset" })
      .formatToParts(date)
      .find((p) => p.type === "timeZoneName")?.value ?? "GMT";
  const m = /GMT([+-])(\d{1,2})(?::(\d{2}))?/.exec(name);
  if (!m) return 0;
  return (m[1] === "-" ? -1 : 1) * (Number(m[2]) * 60 + Number(m[3] ?? 0));
}

/** "+05:30" style offset → "UTC+5:30". */
export function formatOffset(minutes: number): string {
  const sign = minutes < 0 ? "-" : "+";
  const abs = Math.abs(minutes);
  const h = Math.floor(abs / 60);
  const m = abs % 60;
  return `UTC${sign}${h}${m ? `:${String(m).padStart(2, "0")}` : ""}`;
}

/** "5h 30m behind Chennai" / "Same time as Chennai". */
export function formatDiff(tz: string, date: Date, baseTz: string = CHENNAI.tz): string {
  const diff = zoneOffsetMinutes(date, tz) - zoneOffsetMinutes(date, baseTz);
  if (diff === 0) return "Same time as Chennai";
  const abs = Math.abs(diff);
  const h = Math.floor(abs / 60);
  const m = abs % 60;
  const dur = h && m ? `${h}h ${m}m` : h ? `${h}h` : `${m}m`;
  return `${dur} ${diff > 0 ? "ahead of" : "behind"} Chennai`;
}

/** "13.1° n, 80.3° e" */
export function formatCoords(lat: number, lng: number): string {
  const ns = lat >= 0 ? "n" : "s";
  const ew = lng >= 0 ? "e" : "w";
  return `${Math.abs(lat).toFixed(1)}° ${ns}, ${Math.abs(lng).toFixed(1)}° ${ew}`;
}

/**
 * Short label for a dropped pin, derived from its IANA zone:
 * "Asia/Bangkok" → "bangkok", "America/Los_Angeles" → "los angeles",
 * ocean zones (Etc/GMT±N) → "open ocean".
 */
export function zoneLabel(tz: string): string {
  if (/^Etc\//.test(tz)) return "open ocean";
  const parts = tz.split("/");
  return parts[parts.length - 1].replace(/_/g, " ").toLowerCase();
}

/** Shown in place of a clock time until the page is running in the browser. */
export const TIME_PLACEHOLDER = "--:-- --";

/**
 * Everything the globe readout needs for the current pin (null = Chennai).
 * `date` is null before the clock starts (prerender / hydration).
 */
export function describePin(pin: Pin | null, date: Date | null): PlaceReadout {
  const place = pin ?? { lat: CHENNAI.lat, lng: CHENNAI.lng, tz: CHENNAI.tz };
  const ocean = /^Etc\//.test(place.tz);
  const time = date ? formatZoneTime(date, place.tz) : TIME_PLACEHOLDER;
  const coords = formatCoords(place.lat, place.lng);

  if (!pin) {
    return {
      main: `${CHENNAI.tz} · ${time}`,
      sub: "Chennai, India · home base",
      coords,
      ocean: false,
    };
  }

  // Pins are only dropped by clicking the globe, which runs after the clock has
  // started, so `date` is set here in practice; fall back to now just in case.
  const at = date ?? new Date();
  const offset = formatOffset(zoneOffsetMinutes(at, place.tz));
  const diff = formatDiff(place.tz, at);
  if (ocean) {
    return { main: `Open ocean · ${offset} · ${time}`, sub: diff, coords, ocean: true };
  }
  return { main: `${place.tz} · ${time}`, sub: diff, coords, ocean: false };
}
