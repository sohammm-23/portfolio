"use client";

import { useMinuteClock } from "@/hooks/use-minute-clock";
import { CHENNAI, formatZoneTime } from "@/lib/time";

/** "it's 7:42 pm in chennai" — live, refreshed each minute. */
export function ChennaiTime({ className }: { className?: string }) {
  const now = useMinuteClock();
  return (
    <span className={className} suppressHydrationWarning>
      it&apos;s {formatZoneTime(now, CHENNAI.tz)} in chennai
    </span>
  );
}
