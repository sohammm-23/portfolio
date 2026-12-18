"use client";

import { useMinuteClock } from "@/hooks/use-minute-clock";
import { CHENNAI, formatZoneTime } from "@/lib/time";

/** "It's 7:42 pm in Chennai" — live, refreshed each minute. */
export function ChennaiTime({ className }: { className?: string }) {
  const now = useMinuteClock();
  return (
    <span className={className} suppressHydrationWarning>
      It&apos;s{" "}
      <span className="tabular font-mono text-[0.9em] tracking-[-0.01em] text-ink-soft">
        {formatZoneTime(now, CHENNAI.tz)}
      </span>{" "}
      in Chennai
    </span>
  );
}
