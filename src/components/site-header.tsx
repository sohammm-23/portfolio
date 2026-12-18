"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useCallback, useEffect } from "react";

import { ThemeToggle } from "@/components/theme-toggle";
import { cn } from "@/lib/utils";

type NavItem = {
  key: string;
  label: string;
  section?: "home" | "work" | "projects";
  route?: string;
  newTab?: boolean;
};

const NAV: NavItem[] = [
  { key: "h", label: "home", section: "home" },
  { key: "w", label: "work", section: "work" },
  { key: "p", label: "projects", section: "projects" },
  { key: "b", label: "writing", route: "/writing/" },
  { key: "c", label: "cv", route: "/cv.pdf", newTab: true },
];

function scrollToSection(section: "home" | "work" | "projects") {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const behavior: ScrollBehavior = reduce ? "auto" : "smooth";

  if (section === "home") {
    window.scrollTo({ top: 0, behavior });
    history.replaceState(null, "", window.location.pathname);
    return;
  }

  const el = document.getElementById(section);
  if (!el) return;
  el.scrollIntoView({ behavior, block: "start" });
  history.replaceState(null, "", `#${section}`);
}

export function SiteHeader() {
  const pathname = usePathname() ?? "/";
  const router = useRouter();
  const onHome = pathname === "/";
  const onWriting = pathname.startsWith("/writing");

  const handleKey = useCallback(
    (event: KeyboardEvent) => {
      if (
        event.defaultPrevented ||
        event.repeat ||
        event.metaKey ||
        event.ctrlKey ||
        event.altKey ||
        event.shiftKey ||
        event.isComposing
      ) {
        return;
      }

      const target = event.target as HTMLElement | null;
      if (target) {
        const tag = target.tagName;
        if (
          target.isContentEditable ||
          tag === "INPUT" ||
          tag === "TEXTAREA" ||
          tag === "SELECT"
        ) {
          return;
        }
      }

      const item = NAV.find((n) => n.key === event.key.toLowerCase());
      if (!item) return;
      event.preventDefault();

      if (item.section) {
        if (onHome) scrollToSection(item.section);
        else router.push(`/#${item.section}`);
        return;
      }

      if (item.route === "/writing/") {
        if (onWriting) scrollToSection("home");
        else router.push("/writing/");
        return;
      }

      if (item.route && item.newTab) {
        window.open(item.route, "_blank", "noopener,noreferrer");
      }
    },
    [onHome, onWriting, router],
  );

  useEffect(() => {
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [handleKey]);

  return (
    <header
      id="home"
      className="z-30 border-b border-rule bg-[var(--topbar-bg)] backdrop-blur-md min-[600px]:sticky min-[600px]:top-0"
    >
      <div className="mx-auto flex max-w-[688px] flex-wrap items-center justify-between gap-x-6 gap-y-2.5 px-[22px] py-3 min-[600px]:px-6 min-[600px]:py-[15px]">
        <div className="flex w-full items-center justify-between gap-3 min-[600px]:w-auto">
          <a
            href={onHome ? "#home" : "/"}
            aria-label="Soham Rawat, home"
            className="inline-flex flex-none items-center gap-[9px]"
          >
            <span
              aria-hidden="true"
              className="grid size-[26px] place-items-center rounded-[4px] bg-ink font-mono text-[10.5px] font-bold leading-none tracking-[0.02em] text-[var(--bg-from)]"
            >
              SR
            </span>
            <span className="text-[14.5px] font-semibold leading-none tracking-[-0.012em] text-ink">
              Soham Rawat
            </span>
          </a>
          <ThemeToggle className="min-[600px]:hidden" />
        </div>

        <div className="flex w-full items-center justify-between gap-3 min-[600px]:w-auto min-[600px]:justify-end">
          <nav
            aria-label="Pages"
            className="flex flex-wrap items-center gap-x-[17px] gap-y-1 font-mono leading-none text-ink-soft max-[599px]:w-full max-[599px]:justify-between max-[599px]:gap-x-2 max-[599px]:gap-y-0.5 max-[359px]:justify-start max-[359px]:gap-x-[13px]"
          >
            {NAV.map((item) => {
              const active = item.route === "/writing/" ? onWriting : Boolean(item.section) && onHome && item.key === "h";
              const href = item.section
                ? onHome
                  ? `#${item.section}`
                  : `/#${item.section}`
                : (item.route ?? "#");

              const className = cn(
                "group inline-flex items-baseline gap-1 whitespace-nowrap rounded-sm py-[3px] text-[11.5px] leading-none tracking-[0.005em] text-ink-soft underline decoration-transparent underline-offset-[5px] transition-colors hover:text-ink hover:decoration-rule-strong max-[599px]:py-[7px] max-[599px]:text-[11px] max-[599px]:tracking-[-0.01em]",
                active &&
                  "font-semibold text-ink decoration-brand underline-offset-[5px] hover:decoration-brand",
              );
              const bracket = cn(
                "font-medium text-faint transition-colors group-hover:text-ink-soft",
                active && "text-brand group-hover:text-brand",
              );
              const content = (
                <>
                  <span className={bracket} aria-hidden="true">
                    [{item.key}]
                  </span>{" "}
                  {item.label}
                </>
              );

              if (item.route === "/writing/") {
                return (
                  <Link
                    key={item.key}
                    href={item.route}
                    data-key={item.key}
                    aria-current={active ? "page" : undefined}
                    className={className}
                  >
                    {content}
                  </Link>
                );
              }

              return (
                <a
                  key={item.key}
                  href={href}
                  data-key={item.key}
                  aria-current={active ? "page" : undefined}
                  className={className}
                  {...(item.newTab
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                >
                  {content}
                  {item.newTab && <span className="sr-only"> (opens in new tab)</span>}
                </a>
              );
            })}
          </nav>
          <ThemeToggle className="hidden min-[600px]:inline-flex" />
        </div>
      </div>
    </header>
  );
}
