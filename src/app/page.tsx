import type { Metadata } from "next";
import Link from "next/link";
import { Clock } from "lucide-react";

import { ChennaiTime } from "@/components/chennai-time";
import { GlobePanel } from "@/components/globe-section";
import { WorkTimeline } from "@/components/work-timeline";
import { site } from "@/lib/content";
import { elsewhere, work } from "@/lib/portfolio";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "/",
    siteName: "Soham Rawat",
    title: "Soham Rawat — Software Engineer",
    description: site.description,
  },
};

function countLabel(count: number, singular: string, plural = `${singular}s`) {
  return `${count} ${count === 1 ? singular : plural}`;
}

function SectionHead({
  id,
  title,
  count,
  titleHref,
}: {
  id: string;
  title: string;
  count: string;
  titleHref?: string;
}) {
  return (
    <div className="flex items-baseline justify-between gap-4 border-b border-ink pb-3 max-[599px]:pb-2.5">
      <h2
        id={id}
        className="text-[13.5px] leading-none font-medium tracking-[-0.005em] text-ink"
      >
        {titleHref ? (
          <Link href={titleHref} className="transition-colors hover:text-brand">
            {title}
          </Link>
        ) : (
          title
        )}
      </h2>
      <span className="text-[12px] leading-none font-normal tracking-[-0.003em] whitespace-nowrap text-faint">
        {count}
      </span>
    </div>
  );
}

export default function Home() {
  return (
    <>
      {/* ---------- hero: intro on the left, the globe on the right ---------- */}
      <section
        aria-labelledby="name"
        className="pt-8 pb-12 md:pt-12 md:pb-16 lg:pt-14 lg:pb-20"
      >
        <div className="grid items-center gap-y-10 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)] lg:gap-x-14 xl:gap-x-20">
          <div className="max-w-[620px]">
            <p className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[13.5px] leading-none font-normal tracking-[-0.003em] text-ink-soft max-[599px]:text-[13px]">
              <span
                aria-hidden="true"
                className="h-[2px] w-6 flex-none rounded-full bg-brand max-[599px]:w-5"
              />
              <span>
                Software engineer <span aria-hidden="true" className="text-faint">·</span>{" "}
                Chennai, India
              </span>
            </p>

            <h1
              id="name"
              className="mt-5 text-[clamp(2.8rem,5.6vw,4.25rem)] leading-[0.96] font-semibold tracking-[-0.04em] text-balance text-ink max-[599px]:mt-4 max-[599px]:text-[clamp(2.65rem,12.5vw,3.4rem)] max-[599px]:tracking-[-0.038em]"
            >
              Soham Rawat
            </h1>

            <p className="mt-5 max-w-[56ch] text-[16px] leading-[1.64] font-normal tracking-[-0.004em] text-pretty text-ink-soft max-[599px]:mt-4 max-[599px]:text-[15px] max-[599px]:leading-[1.62]">
              {site.bio}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-3 max-[599px]:mt-6 max-[599px]:gap-x-4 max-[599px]:gap-y-3">
              <p className="inline-flex items-center gap-2 rounded-full border border-pill-border bg-pill px-3 py-[7px] text-[12px] leading-none font-normal tracking-[0.002em] text-pill-ink max-[359px]:whitespace-normal max-[599px]:text-[11.5px]">
                <span
                  aria-hidden="true"
                  className="size-[7px] flex-none rounded-full bg-pill-dot shadow-[0_0_0_3px_color-mix(in_srgb,var(--pill-dot)_18%,transparent)]"
                />
                Open to full-time SWE roles · 2027
              </p>
              <p className="flex items-center gap-2 text-[13px] leading-none font-normal text-ink-soft max-[599px]:text-[12.5px]">
                <Clock
                  aria-hidden="true"
                  strokeWidth={1.7}
                  className="size-[15px] flex-none text-faint"
                />
                <ChennaiTime />
              </p>
            </div>
          </div>

          <GlobePanel />
        </div>
      </section>

      {/* ---------- work: two columns on tablet and up ---------- */}
      <section
        id="work"
        aria-labelledby="work-title"
        className="pb-12 md:pb-16 lg:pb-20"
      >
        <SectionHead id="work-title" title="Work" count={countLabel(work.length, "role")} />
        <WorkTimeline items={work} />
      </section>

      {/* ---------- elsewhere: four across on desktop ---------- */}
      <section
        id="elsewhere"
        aria-labelledby="elsewhere-title"
        className="pb-10 md:pb-14 lg:pb-16"
      >
        <SectionHead id="elsewhere-title" title="Elsewhere" count={countLabel(elsewhere.length, "link")} />
        <div className="grid grid-cols-1 gap-x-8 sm:grid-cols-2 lg:grid-cols-4">
          {elsewhere.map((link) => (
            <a
              key={link.label}
              href={link.href}
              {...(link.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className={cn(
                "group flex min-w-0 flex-col gap-1.5 border-t border-dashed border-rule pt-4 pb-4",
                "max-[639px]:border-t-0 max-[639px]:pt-3 max-[639px]:[&+&]:border-t max-[639px]:[&+&]:border-dashed max-[639px]:[&+&]:border-rule",
              )}
            >
              <span className="flex items-center justify-between gap-3 text-[12.5px] leading-none font-medium tracking-[-0.003em] text-ink-soft transition-colors group-hover:text-ink">
                {link.label}
                <span
                  aria-hidden="true"
                  className="inline-block text-[13px] leading-none font-normal text-faint transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-brand"
                >
                  ↗
                </span>
              </span>
              <span className="text-[14.5px] leading-[1.4] font-normal tracking-[-0.005em] text-ink underline decoration-rule-strong decoration-1 underline-offset-[4px] transition-colors [overflow-wrap:anywhere] group-hover:decoration-ink max-[599px]:text-[14px]">
                {link.address}
              </span>
              {link.external && <span className="sr-only"> (opens in new tab)</span>}
            </a>
          ))}
        </div>
      </section>
    </>
  );
}
