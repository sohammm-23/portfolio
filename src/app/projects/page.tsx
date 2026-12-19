import type { Metadata } from "next";

import { StatNote } from "@/components/stat-note";
import { featuredProjects, moreProjects, type Project } from "@/data/projects";

const description =
  "Everything Soham Rawat has built, most recent first — featured projects with stats, plus more repos on GitHub.";
const ogImage = {
  url: "/opengraph-image",
  width: 1200,
  height: 630,
  alt: "Soham Rawat — software engineer in Chennai, India",
};

export const metadata: Metadata = {
  title: "Projects",
  description,
  alternates: { canonical: "/projects/" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "/projects/",
    siteName: "Soham Rawat",
    title: "Projects — Soham Rawat",
    description,
    images: [ogImage],
  },
  twitter: {
    card: "summary_large_image",
    title: "Projects — Soham Rawat",
    description,
    images: [ogImage],
  },
};

const external = { target: "_blank", rel: "noopener noreferrer" } as const;

function ProjectRow({ project }: { project: Project }) {
  return (
    <article className="py-5 [&+&]:border-t [&+&]:border-dashed [&+&]:border-rule max-[599px]:py-4">
      <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
        <h3 className="text-[17px] leading-[1.35] font-medium tracking-[-0.015em] text-ink max-[599px]:text-[16px] max-[599px]:tracking-[-0.012em]">
          <a
            href={project.repoUrl}
            {...external}
            className="group/name inline-flex items-baseline gap-1 text-ink transition-colors hover:text-brand"
          >
            {project.name}
            <span
              aria-hidden="true"
              className="inline-block text-[0.82em] leading-none font-normal text-faint transition-transform group-hover/name:translate-x-0.5 group-hover/name:-translate-y-0.5 group-hover/name:text-brand"
            >
              ↗
            </span>
            <span className="sr-only"> on GitHub (opens in new tab)</span>
          </a>
        </h3>
        <span className="font-mono text-[11px] leading-none font-normal tracking-[0.04em] text-faint">
          {project.year}
        </span>
        {project.stat && (
          <span className="ml-auto flex flex-col items-end">
            <span className="tabular font-mono text-[17px] leading-none font-semibold tracking-[-0.03em] whitespace-nowrap text-brand max-[599px]:text-[16px]">
              {project.stat}
            </span>
            {project.note && <StatNote text={project.note} />}
          </span>
        )}
      </div>

      <p className="mt-2 max-w-[64ch] text-[15px] leading-[1.62] font-normal tracking-[-0.002em] text-pretty text-ink-soft max-[599px]:text-[14.5px] max-[599px]:leading-[1.6]">
        {project.description}
      </p>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-x-5 gap-y-2">
        <p
          className="font-mono text-[11.5px] leading-[1.5] font-normal tracking-[0.005em] text-faint"
          aria-label="Stack"
        >
          {project.stack.join(" · ")}
        </p>
        <div className="flex items-center gap-4">
          <a
            href={project.repoUrl}
            {...external}
            className="group/code inline-flex items-center gap-1 text-[12.5px] leading-none font-normal tracking-[-0.003em] whitespace-nowrap text-ink transition-colors hover:text-brand"
          >
            code
            <span
              aria-hidden="true"
              className="inline-block text-[1.05em] leading-none transition-transform group-hover/code:translate-x-0.5 group-hover/code:-translate-y-0.5"
            >
              ↗
            </span>
            <span className="sr-only"> (opens in new tab)</span>
          </a>
          {project.live && (
            <a
              href={project.live.url}
              {...external}
              className="group/live inline-flex items-center gap-1 text-[12.5px] leading-none font-normal tracking-[-0.003em] whitespace-nowrap text-ink transition-colors hover:text-brand"
            >
              {project.live.label}
              <span
                aria-hidden="true"
                className="inline-block text-[1.05em] leading-none transition-transform group-hover/live:translate-x-0.5 group-hover/live:-translate-y-0.5"
              >
                ↗
              </span>
              <span className="sr-only"> (opens in new tab)</span>
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

export default function ProjectsPage() {
  const all = [...featuredProjects, ...moreProjects];

  return (
    <div className="grid gap-y-10 pt-8 pb-16 md:pt-11 md:pb-20 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.6fr)] lg:gap-x-16 lg:pt-14 lg:pb-24">
      <section aria-labelledby="page-title" className="max-w-[380px]">
        <h1
          id="page-title"
          className="text-[clamp(2.6rem,4.4vw,3.3rem)] leading-[0.98] font-semibold tracking-[-0.04em] text-ink max-[599px]:text-[clamp(2.5rem,12vw,3.1rem)] max-[599px]:tracking-[-0.038em]"
        >
          Projects
        </h1>
        <p className="mt-4 max-w-[30ch] text-[16px] leading-[1.62] font-normal tracking-[-0.004em] text-pretty text-ink-soft max-[599px]:mt-3.5 max-[599px]:text-[15px]">
          Everything I&apos;ve built, most recent first.
        </p>
      </section>

      <section aria-labelledby="all-projects-title" className="min-w-0 max-w-[760px]">
        <div className="flex items-baseline justify-between gap-4 border-b border-ink pb-3 max-[599px]:pb-2.5">
          <h2
            id="all-projects-title"
            className="text-[13.5px] leading-none font-medium tracking-[-0.005em] text-ink"
          >
            All projects
          </h2>
          <span className="text-[12px] leading-none font-normal tracking-[-0.003em] whitespace-nowrap text-faint">
            {all.length} {all.length === 1 ? "project" : "projects"}
          </span>
        </div>

        <div className="pt-0.5">
          {all.map((project) => (
            <ProjectRow key={project.name} project={project} />
          ))}
        </div>
      </section>
    </div>
  );
}
