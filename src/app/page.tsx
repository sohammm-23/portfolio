import type { Metadata } from "next";

import { ChennaiTime } from "@/components/chennai-time";
import { GlobeSection } from "@/components/globe-section";
import { StatNote } from "@/components/stat-note";
import { site } from "@/lib/content";
import { elsewhere, projects, work } from "@/lib/portfolio";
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

function SectionHead({
  id,
  title,
  count,
}: {
  id: string;
  title: string;
  count: string;
}) {
  return (
    <div className="flex items-baseline justify-between gap-4 border-b border-ink pb-[11px] max-[599px]:pb-2.5">
      <h2 id={id} className="eyebrow text-ink max-[599px]:text-[11px]">
        {title}
      </h2>
      <span className="font-mono text-[10.5px] leading-none font-normal tracking-[0.09em] whitespace-nowrap text-faint uppercase">
        {count}
      </span>
    </div>
  );
}

export default function Home() {
  return (
    <>
      <section
        aria-labelledby="name"
        className="pt-16 pb-14 max-[599px]:pt-10 max-[599px]:pb-10"
      >
        <h1
          id="name"
          className="text-[clamp(2.9rem,8.8vw,4.45rem)] leading-[0.96] font-bold tracking-[-0.045em] text-balance text-ink max-[599px]:text-[clamp(2.75rem,13.2vw,3.55rem)] max-[599px]:tracking-[-0.042em]"
        >
          Soham Rawat
        </h1>
        <p className="mt-[19px] flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-[12.5px] leading-[1.35] font-medium tracking-[0.005em] text-ink-soft max-[599px]:mt-4 max-[599px]:text-[11.5px]">
          <span aria-hidden="true" className="h-px w-[22px] flex-none bg-rule-strong" />
          <span>
            software engineer <span aria-hidden="true" className="text-faint">·</span> chennai,
            india
          </span>
        </p>
        <p className="mt-[27px] max-w-[57ch] text-[18px] leading-[1.62] tracking-[-0.005em] text-pretty text-ink-soft max-[599px]:mt-[22px] max-[599px]:text-[16.5px] max-[599px]:leading-[1.6]">
          {site.bio}
        </p>
        <div className="mt-[25px] flex flex-wrap items-center gap-x-4 gap-y-3 max-[599px]:mt-[21px]">
          <p className="inline-flex items-center gap-[9px] rounded-full border border-pill-border bg-pill px-3 py-[7px] pl-[11px] font-mono text-[11.5px] leading-[1.2] font-medium tracking-[0.01em] whitespace-nowrap text-pill-ink max-[359px]:rounded-[14px] max-[359px]:whitespace-normal max-[599px]:gap-2 max-[599px]:py-[7px] max-[599px]:pr-3 max-[599px]:pl-2.5 max-[599px]:text-[11px]">
            <span
              aria-hidden="true"
              className="size-[7px] flex-none rounded-full bg-pill-dot shadow-[0_0_0_3px_color-mix(in_srgb,var(--pill-dot)_18%,transparent)]"
            />
            {site.status}
          </p>
          <p className="font-mono text-[11.5px] leading-none text-faint max-[599px]:text-[11px]">
            <ChennaiTime className="tabular" />
          </p>
        </div>
      </section>

      <section
        id="work"
        aria-labelledby="work-title"
        className="pb-14 max-[599px]:pb-[42px]"
      >
        <SectionHead id="work-title" title="work" count="2 roles" />
        {work.map((job) => (
          <article
            key={job.org}
            className="py-[21px] max-[599px]:py-[18px] [&+&]:border-t [&+&]:border-dashed [&+&]:border-rule last:pb-0"
          >
            <h3 className="text-[18px] leading-[1.3] font-semibold tracking-[-0.017em] text-ink max-[599px]:text-[17px]">
              {job.org}
            </h3>
            <p className="mono-meta mt-1.5 flex flex-wrap items-baseline gap-x-[9px] gap-y-[3px] text-faint max-[599px]:gap-x-[7px] max-[599px]:text-[10.5px] max-[599px]:tracking-[0.045em]">
              <span className="font-semibold text-ink-soft">{job.role}</span>
              <span aria-hidden="true">·</span>
              <time className="font-normal whitespace-nowrap" dateTime={job.dateTime}>
                {job.dates}
              </time>
            </p>
            <p className="mt-[9px] max-w-[62ch] text-[15.5px] leading-[1.58] text-pretty text-ink-soft max-[599px]:mt-2 max-[599px]:text-[15px] max-[599px]:leading-[1.56]">
              {job.description}
              {job.tech && (
                <>
                  {" "}
                  <span className="font-mono text-[0.83em] tracking-[-0.005em] text-ink-soft">
                    {job.tech}
                  </span>
                </>
              )}
            </p>
          </article>
        ))}
      </section>

      <section
        id="projects"
        aria-labelledby="projects-title"
        className="pb-14 max-[599px]:pb-[42px]"
      >
        <SectionHead id="projects-title" title="projects" count="4 projects" />
        {projects.map((project) => (
          <article
            key={project.title}
            className="py-[21px] max-[599px]:py-[18px] [&+&]:border-t [&+&]:border-dashed [&+&]:border-rule last:pb-0"
          >
            <div className="flex flex-wrap items-start">
              <div className="inline-flex min-w-0 items-baseline gap-2.5 max-[599px]:gap-[7px]">
                <span
                  aria-hidden="true"
                  className="tabular flex-none font-mono text-[11px] leading-none font-medium tracking-[0.02em] text-faint max-[599px]:text-[10px]"
                >
                  {project.num}
                </span>
                <h3 className="text-[22px] leading-[1.15] font-semibold tracking-[-0.027em] whitespace-nowrap text-ink max-[599px]:text-[20px] max-[599px]:tracking-[-0.022em]">
                  {project.title}
                </h3>
              </div>
              <span
                aria-hidden="true"
                className="mx-3 mt-[12px] min-w-2 flex-1 self-start border-b border-dotted border-rule-strong max-[599px]:mx-[7px] max-[599px]:mt-[11px] max-[599px]:min-w-1.5"
              />
              <div className="ml-auto flex flex-none flex-col items-end">
                <p className="tabular mt-[2px] font-mono text-[21px] leading-none font-bold tracking-[-0.04em] whitespace-nowrap text-brand max-[599px]:text-[19px] max-[599px]:tracking-[-0.042em]">
                  {project.stat}
                </p>
                {project.note && <StatNote text={project.note} />}
              </div>
            </div>
            <p className="mt-2 max-w-[62ch] text-[16.5px] leading-[1.55] tracking-[-0.003em] text-pretty text-ink-soft max-[599px]:mt-[7px] max-[599px]:text-[15.5px]">
              {project.description}
            </p>
            <div className="mt-[13px] flex flex-wrap items-center justify-between gap-x-4 gap-y-1.5 max-[599px]:mt-[11px] max-[599px]:gap-x-2.5 max-[599px]:gap-y-[5px]">
              <p className="font-mono text-[11px] leading-[1.5] tracking-[0.005em] text-faint max-[599px]:text-[10.5px]">
                {project.stack.join(" · ")}
              </p>
              {project.href && (
                <a
                  href={project.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative inline-flex flex-none items-center gap-1 font-mono text-[10.5px] leading-[1.4] font-semibold tracking-[0.08em] whitespace-nowrap text-ink uppercase underline decoration-rule-strong decoration-1 underline-offset-4 transition-colors after:absolute after:-inset-x-1.5 after:-inset-y-1.5 hover:decoration-ink max-[599px]:text-[10px] max-[599px]:tracking-[0.07em]"
                >
                  view repo{" "}
                  <span
                    aria-hidden="true"
                    className="inline-block text-[1.05em] leading-none transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  >
                    ↗
                  </span>
                  <span className="sr-only"> (opens in new tab)</span>
                </a>
              )}
            </div>
          </article>
        ))}
      </section>

      <GlobeSection />

      <section
        id="elsewhere"
        aria-labelledby="elsewhere-title"
        className="pb-12 max-[599px]:pb-[38px]"
      >
        <SectionHead id="elsewhere-title" title="elsewhere" count="4 links" />
        <div className="grid grid-cols-2 gap-x-8 pt-0.5 max-[599px]:grid-cols-1 max-[599px]:gap-x-0 max-[599px]:pt-1">
          {elsewhere.map((link, index) => (
            <a
              key={link.label}
              href={link.href}
              {...(link.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className={cn(
                "group flex min-w-0 flex-col gap-[5px] py-3 max-[599px]:gap-1 max-[599px]:py-[11px]",
                index >= 2 && "border-t border-dashed border-rule max-[599px]:border-t-0",
                index > 0 && "max-[599px]:border-t max-[599px]:border-dashed max-[599px]:border-rule",
              )}
            >
              <span className="flex items-center justify-between gap-3 font-mono text-[10.5px] leading-[1.2] font-medium tracking-[0.11em] text-faint uppercase transition-colors group-hover:text-ink">
                {link.label}
                <span
                  aria-hidden="true"
                  className="inline-block text-[13px] leading-none tracking-normal text-ink-soft transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                >
                  ↗
                </span>
              </span>
              <span className="text-[14.5px] leading-[1.4] font-medium tracking-[-0.006em] text-ink underline decoration-rule-strong decoration-1 underline-offset-4 transition-colors [overflow-wrap:anywhere] group-hover:decoration-ink max-[599px]:text-[14px]">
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
