import type { Metadata } from "next";
import Link from "next/link";

import { Badge } from "@/components/ui/badge";
import { draftPosts, posts, publishedPosts, type Post } from "@/lib/posts";

const description = "Notes by Soham Rawat on things he builds and what he learns along the way.";
const ogImage = {
  url: "/opengraph-image",
  width: 1200,
  height: 630,
  alt: "Soham Rawat — software engineer in Chennai, India",
};

export const metadata: Metadata = {
  title: "Writing",
  description,
  alternates: { canonical: "/writing/" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "/writing/",
    siteName: "Soham Rawat",
    title: "Writing — Soham Rawat",
    description: "Notes on things I build and what I learn along the way.",
    images: [ogImage],
  },
  twitter: {
    card: "summary_large_image",
    title: "Writing — Soham Rawat",
    description: "Notes on things I build and what I learn along the way.",
    images: [ogImage],
  },
};

function PostRow({ post }: { post: Post }) {
  const draft = Boolean(post.draft);

  return (
    <article className="py-[19px] max-[599px]:py-[15px] [&+&]:border-t [&+&]:border-dashed [&+&]:border-rule last:pb-0">
      <div className="flex items-baseline justify-between gap-x-[18px] gap-y-1 max-[599px]:gap-x-3">
        <h3 className="min-w-0 text-[18.5px] leading-[1.35] font-semibold tracking-[-0.018em] text-pretty max-[599px]:text-[16.5px] max-[599px]:leading-[1.38] max-[599px]:tracking-[-0.015em]">
          {draft ? (
            <span className="text-ink-soft">
              <Badge
                variant="outline"
                className="mr-[9px] h-auto translate-y-[-1.5px] rounded-[3px] border border-dashed border-rule-strong bg-transparent px-[6px] py-[3px] font-mono text-[9.5px] leading-none font-semibold tracking-[0.1em] text-faint uppercase max-[599px]:mr-[7px] max-[599px]:px-[5px] max-[599px]:py-[2px] max-[599px]:text-[9px] max-[599px]:tracking-[0.09em]"
              >
                draft
              </Badge>
              {post.title}
            </span>
          ) : post.href ? (
            <a
              href={post.href}
              className="text-ink underline decoration-transparent underline-offset-4 transition-colors hover:text-brand hover:decoration-brand"
            >
              {post.title}
            </a>
          ) : (
            <span className="text-ink">{post.title}</span>
          )}
        </h3>

        {draft ? (
          <span className="flex-none font-mono text-[10.5px] leading-[1.4] font-medium tracking-[0.09em] whitespace-nowrap text-faint uppercase max-[599px]:text-[9.5px] max-[599px]:tracking-[0.075em]">
            coming soon
          </span>
        ) : post.date ? (
          <time
            dateTime={post.dateTime}
            className="tabular flex-none font-mono text-[10.5px] leading-[1.4] font-medium tracking-[0.09em] whitespace-nowrap text-faint uppercase max-[599px]:text-[9.5px] max-[599px]:tracking-[0.075em]"
          >
            {post.date}
          </time>
        ) : null}
      </div>

      {post.summary && (
        <p className="mt-[7px] max-w-[60ch] text-[15.5px] leading-[1.58] text-pretty text-ink-soft max-[599px]:mt-1.5 max-[599px]:text-[15px] max-[599px]:leading-[1.56]">
          {post.summary}
        </p>
      )}
    </article>
  );
}

export default function WritingPage() {
  const count =
    publishedPosts.length === 0
      ? `${draftPosts.length} ${draftPosts.length === 1 ? "draft" : "drafts"}`
      : `${publishedPosts.length} published · ${draftPosts.length} drafts`;

  return (
    <>
      <section
        aria-labelledby="page-title"
        className="pt-7 pb-11 max-[599px]:pt-4 max-[599px]:pb-[30px]"
      >
        <Link
          href="/"
          className="group inline-flex items-center gap-1.5 rounded-sm py-[3px] font-mono text-[11.5px] leading-none font-medium tracking-[0.01em] text-faint transition-colors hover:text-ink max-[599px]:py-1.5 max-[599px]:text-[11px]"
        >
          <span
            aria-hidden="true"
            className="inline-block text-[1.05em] leading-none transition-transform group-hover:-translate-x-0.5"
          >
            ←
          </span>{" "}
          back home
        </Link>
        <h1
          id="page-title"
          className="mt-9 text-[clamp(2.6rem,7.5vw,3.6rem)] leading-[0.98] font-bold tracking-[-0.045em] text-ink max-[599px]:mt-[26px] max-[599px]:text-[clamp(2.5rem,12.5vw,3.1rem)] max-[599px]:tracking-[-0.042em]"
        >
          Writing
        </h1>
        <p className="mt-[17px] max-w-[48ch] text-[18px] leading-[1.6] tracking-[-0.005em] text-pretty text-ink-soft max-[599px]:mt-3.5 max-[599px]:text-[16.5px] max-[599px]:leading-[1.58]">
          Notes on things I build and what I learn along the way.
        </p>
      </section>

      <section aria-labelledby="posts-title" className="pb-16 max-[599px]:pb-[46px]">
        <div className="flex items-baseline justify-between gap-4 border-b border-ink pb-[11px] max-[599px]:pb-2.5">
          <h2 id="posts-title" className="eyebrow text-ink max-[599px]:text-[11px]">
            posts
          </h2>
          <span className="font-mono text-[10.5px] leading-none font-normal tracking-[0.09em] whitespace-nowrap text-faint uppercase">
            {count}
          </span>
        </div>

        {publishedPosts.length === 0 && (
          <p className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 py-5 max-[599px]:py-4">
            <span className="font-mono text-[17.5px] leading-[1.3] font-semibold tracking-[-0.025em] text-ink max-[599px]:text-[16.5px]">
              first post soon
              <span aria-hidden="true" className="ml-px font-normal text-faint">
                _
              </span>
            </span>
            <span className="font-mono text-[11.5px] leading-[1.4] tracking-[0.01em] text-faint max-[599px]:text-[10.8px]">
              no posts yet
            </span>
          </p>
        )}

        {posts.length > 0 && (
          <div className="border-t border-dashed border-rule">
            {posts.map((post) => (
              <PostRow key={post.title} post={post} />
            ))}
          </div>
        )}
      </section>
    </>
  );
}
