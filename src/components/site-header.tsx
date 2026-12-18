"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useCallback, useEffect } from "react";

import { ThemeToggle } from "@/components/theme-toggle";
import { Kbd } from "@/components/ui/kbd";
import { cn } from "@/lib/utils";

type NavItem = {
  key: string;
  label: string;
  /** In-page anchor used on the home page ("home" / "work"). */
  section?: "home" | "work";
  /** Route opened by clicking the item (Next <Link>). */
  route?: string;
  newTab?: boolean;
};

const NAV: NavItem[] = [
  { key: "h", label: "home", section: "home" },
  { key: "w", label: "work", section: "work" },
  { key: "p", label: "projects", route: "/projects/" },
  { key: "b", label: "writing", route: "/writing/" },
  { key: "c", label: "cv", route: "/cv.pdf", newTab: true },
];

function scrollToSection(section: "home" | "work") {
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
  const onProjects = pathname.startsWith("/projects");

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

      const key = event.key.toLowerCase();
      if (!NAV.some((n) => n.key === key)) return;
      event.preventDefault();

      switch (key) {
        case "h":
          if (onHome) scrollToSection("home");
          else router.push("/");
          break;
        case "w":
          if (onHome) scrollToSection("work");
          else router.push("/#work");
          break;
        case "p":
          router.push("/projects/");
          break;
        case "b":
          if (onWriting) scrollToSection("home");
          else router.push("/writing/");
          break;
        case "c":
          window.open("/cv.pdf", "_blank", "noopener,noreferrer");
          break;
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
      <div className="mx-auto flex max-w-[960px] flex-wrap items-center justify-between gap-x-6 gap-y-2.5 px-[22px] py-3.5 md:px-8 md:py-[15px]">
        <div className="flex w-full items-center justify-between gap-3 min-[600px]:w-auto">
          <a
            href={onHome ? "#home" : "/"}
            aria-label="Soham Rawat, home"
            className="inline-flex flex-none items-center gap-2.5"
          >
            <span
              aria-hidden="true"
              className="grid size-[28px] place-items-center rounded-[6px] bg-ink font-mono text-[11px] font-bold leading-none tracking-[0.02em] text-[var(--bg)]"
            >
              SR
            </span>
            <span className="text-[14.5px] font-medium leading-none tracking-[-0.012em] text-ink">
              Soham Rawat
            </span>
          </a>
          <ThemeToggle className="min-[600px]:hidden" />
        </div>

        <div className="flex w-full items-center justify-between gap-3 min-[600px]:w-auto min-[600px]:justify-end">
          <nav
            aria-label="Main"
            className="flex flex-wrap items-center gap-x-1 gap-y-1 max-[599px]:w-full max-[599px]:justify-between max-[599px]:gap-x-2 max-[359px]:justify-start max-[359px]:gap-x-3.5"
          >
            {NAV.map((item) => {
              const active =
                item.route === "/projects/"
                  ? onProjects
                  : item.route === "/writing/"
                    ? onWriting
                    : item.section === "home" && onHome;
              const href = item.section
                ? onHome
                  ? `#${item.section}`
                  : `/#${item.section}`
                : (item.route ?? "#");

              const className = cn(
                "group inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-[14px] leading-none tracking-[-0.004em] transition-colors max-[599px]:px-0 max-[599px]:py-1.5 max-[599px]:text-[13.5px]",
                active
                  ? "font-medium text-ink underline decoration-brand decoration-[1.5px] underline-offset-[6px]"
                  : "font-normal text-faint hover:text-ink",
              );
              const content = (
                <>
                  {item.label}
                  <Kbd
                    aria-hidden="true"
                    className="hidden opacity-0 transition-opacity duration-150 group-hover:opacity-100 group-focus-visible:opacity-100 min-[600px]:inline-flex"
                  >
                    {item.key}
                  </Kbd>
                </>
              );

              if (item.route && !item.newTab) {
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
