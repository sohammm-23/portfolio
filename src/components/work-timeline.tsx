"use client";

import { useEffect, useRef } from "react";

import { BusTrackerVisual, ClassifierVisual } from "@/components/work-visuals";
import type { WorkItem } from "@/lib/content";

/**
 * Work as a vertical timeline:
 * - an amber line fills in as you scroll through the section;
 * - each role "lights up" (dot fills, content fades in) when it reaches the
 *   lower-middle of the viewport, and stays lit;
 * - any stats count up from zero as their role lights up;
 * - each role can show a small animated illustration (work-visuals.tsx).
 *
 * Everything is driven by data attributes / a CSS variable rather than React
 * state, so scrolling never re-renders. The prerendered HTML shows every role
 * lit with a full line, so nothing is hidden without JavaScript; the dimmed
 * "not yet reached" state only applies once the script has armed the list.
 * Under prefers-reduced-motion the line is full and all roles are lit.
 */
export function WorkTimeline({ items }: { items: WorkItem[] }) {
  const listRef = useRef<HTMLOListElement | null>(null);

  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const roles = Array.from(list.querySelectorAll<HTMLElement>("[data-role]"));
    const isLit = (el: HTMLElement) => el.dataset.lit === "true";

    // Roles already past the trigger line on load are lit straight away.
    const trigger = () => window.innerHeight * 0.62;
    for (const role of roles) {
      if (role.getBoundingClientRect().top < trigger()) light(role, false);
      else resetCounts(role);
    }
    list.dataset.armed = "true";

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const role = entry.target as HTMLElement;
          if (entry.isIntersecting && !isLit(role)) {
            light(role, true);
            io.unobserve(role);
          }
        }
      },
      // A role counts as reached once its top crosses ~62% of the viewport height.
      { rootMargin: "0px 0px -38% 0px" },
    );
    for (const role of roles) if (!isLit(role)) io.observe(role);

    // Line fill: how far the trigger line has travelled through the list.
    let frame = 0;
    const update = () => {
      frame = 0;
      const rect = list.getBoundingClientRect();
      const p = (trigger() - rect.top) / Math.max(rect.height, 1);
      list.style.setProperty("--progress", String(Math.min(1, Math.max(0, p))));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
      delete list.dataset.armed;
      list.style.removeProperty("--progress");
    };
  }, []);

  return (
    <ol ref={listRef} className="work-tl relative mt-7 md:mt-9">
      {/* track + scroll-driven fill */}
      <span aria-hidden="true" className="work-tl-track" />
      <span aria-hidden="true" className="work-tl-fill" />

      {items.map((job) => (
        <li key={job.org} data-role className="work-tl-item">
          <span aria-hidden="true" className="work-tl-dot" />

          <time
            dateTime={job.dateTime}
            className="work-tl-date font-mono text-[11px] leading-none tracking-[0.05em] text-faint uppercase"
          >
            {job.dates}
          </time>

          <div className="grid gap-x-10 gap-y-5 lg:grid-cols-[minmax(0,1fr)_300px]">
            <div className="min-w-0">
              <h3 className="text-[18px] leading-[1.3] font-medium tracking-[-0.015em] text-ink max-[599px]:text-[17px]">
                {job.org}
              </h3>
              <p className="mt-1.5 text-[13px] leading-none text-ink-soft max-[599px]:text-[12.5px]">
                {job.role}
              </p>
              <p className="mt-3 max-w-[50ch] text-[15px] leading-[1.62] text-pretty text-ink-soft max-[599px]:text-[14.5px]">
                {job.description}
              </p>

              {job.stats && job.stats.length > 0 && (
                <dl className="mt-4 flex flex-wrap gap-x-8 gap-y-3">
                  {job.stats.map((stat) => (
                    <div key={stat.label} className="flex flex-col-reverse gap-1.5">
                      <dt className="text-[12px] leading-none text-faint">{stat.label}</dt>
                      <dd
                        data-count={stat.value}
                        className="font-mono text-[21px] leading-none font-semibold tracking-[-0.01em] text-brand tabular-nums"
                      >
                        {stat.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              )}

              {job.stack && job.stack.length > 0 && (
                <ul aria-label="Stack" className="mt-4 flex flex-wrap gap-1.5">
                  {job.stack.map((tag) => (
                    <li
                      key={tag}
                      className="rounded-md border border-rule px-2 py-[3px] font-mono text-[11.5px] leading-none text-ink-soft"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {job.visual && (
              <div className="max-w-[340px] self-center lg:max-w-none">
                {job.visual === "bus-tracker" ? <BusTrackerVisual /> : <ClassifierVisual />}
              </div>
            )}
          </div>
        </li>
      ))}
    </ol>
  );
}

/* ---------- reveal + count-up helpers (DOM only, no React state) ---------- */

const NUMBER = /^(\D*)([\d,]*\.?\d+)(.*)$/;

function resetCounts(role: HTMLElement) {
  for (const el of role.querySelectorAll<HTMLElement>("[data-count]")) {
    const m = NUMBER.exec(el.dataset.count ?? "");
    if (m) el.textContent = `${m[1]}0${m[3]}`;
  }
}

function light(role: HTMLElement, animate: boolean) {
  role.dataset.lit = "true";
  for (const el of role.querySelectorAll<HTMLElement>("[data-count]")) {
    const target = el.dataset.count ?? "";
    const m = NUMBER.exec(target);
    if (!m || !animate) {
      el.textContent = target;
      continue;
    }
    const [, prefix, num, suffix] = m;
    const end = Number(num.replace(/,/g, ""));
    const decimals = num.includes(".") ? num.split(".")[1].length : 0;
    const grouped = num.includes(",");
    const start = performance.now();
    const duration = 1100;
    const step = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      const value = (end * eased).toLocaleString("en-US", {
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals,
        useGrouping: grouped,
      });
      el.textContent = `${prefix}${value}${suffix}`;
      if (t < 1) requestAnimationFrame(step);
      else el.textContent = target;
    };
    requestAnimationFrame(step);
  }
}
