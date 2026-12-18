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
    <article className="py-5 max-[599px]:py-4 [&+&]:border-t [&+&]:border-dashed [&+&]:border-rule last:pb-0">
      <div className="flex items-baseline justify-between gap-x-5 gap-y-1 max-[599px]:gap-x-3">
        <h3 className="min-w-0 text-[17px] leading-[1.4] font-medium tracking-[-0.015em] text-pretty max-[599px]:text-[16px] max-[599px]:tracking-[-0.012em]">
          {draft ? (
            <span className="text-ink-soft">
              <Badge
                variant="outline"
                className="mr-2.5 h-auto translate-y-[-2px] rounded-[5px] border border-dashed border-rule-strong bg-transparent px-[7px] py-[4px] font-mono text-[9.5px] leading-none font-medium tracking-[0.09em] text-faint uppercase max-[599px]:mr-2 max-[599px]:px-[6px] max-[599px]:py-[3px] max-[599px]:text-[9px]"
              >
                draft
              </Badge>
              {post.title}
            </span>
          ) : post.href ? (
            <a
              href={post.href}
              className="text-ink underline decoration-transparent underline-offset-[5px] transition-colors hover:text-brand hover:decoration-brand"
            >
              {post.title}
            </a>
          ) : (
            <span className="text-ink">{post.title}</span>
          )}
        </h3>

        {draft ? (
          <span className="flex-none font-mono text-[11px] leading-[1.4] font-normal tracking-[0.06em] whitespace-nowrap text-faint uppercase max-[599px]:text-[10px] max-[599px]:tracking-[0.04em]">
            coming soon
          </span>
        ) : post.date ? (
          <time
            dateTime={post.dateTime}
            className="tabular flex-none font-mono text-[11px] leading-[1.4] font-normal tracking-[0.06em] whitespace-nowrap text-faint uppercase max-[599px]:text-[10px] max-[599px]:tracking-[0.04em]"
          >
            {post.date}
          </time>
        ) : null}
      </div>

      {post.summary && (
        <p className="mt-1.5 max-w-[64ch] text-[14.5px] leading-[1.62] font-normal text-pretty text-ink-soft max-[599px]:mt-1.5 max-[599px]:text-[14px]">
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
      : `${publishedPosts.length} published · ${draftPosts.length} ${draftPosts.length === 1 ? "draft" : "drafts"}`;

  return (
    <div className="grid gap-y-10 pt-8 pb-16 md:pt-11 md:pb-20 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.5fr)] lg:gap-x-16 lg:pt-14 lg:pb-24">
      <section aria-labelledby="page-title" className="max-w-[430px]">
        <Link
          href="/"
          className="group inline-flex items-center gap-1.5 rounded-md text-[13px] leading-none font-normal tracking-[-0.003em] text-faint transition-colors hover:text-ink max-[599px]:py-1"
        >
          <span
            aria-hidden="true"
            className="inline-block text-[1.05em] leading-none transition-transform group-hover:-translate-x-0.5"
          >
            ←
          </span>{" "}
          Back home
        </Link>
        <h1
          id="page-title"
          className="mt-6 text-[clamp(2.6rem,4.4vw,3.3rem)] leading-[0.98] font-semibold tracking-[-0.04em] text-ink max-[599px]:mt-5 max-[599px]:text-[clamp(2.5rem,12vw,3.1rem)] max-[599px]:tracking-[-0.038em]"
        >
          Writing
        </h1>
        <p className="mt-4 max-w-[36ch] text-[16px] leading-[1.62] font-normal tracking-[-0.004em] text-pretty text-ink-soft max-[599px]:mt-3.5 max-[599px]:text-[15px]">
          Notes on things I build and what I learn along the way.
        </p>
      </section>

      <section aria-labelledby="posts-title" className="min-w-0 max-w-[720px]">
        <div className="flex items-baseline justify-between gap-4 border-b border-ink pb-3 max-[599px]:pb-2.5">
          <h2
            id="posts-title"
            className="text-[13.5px] leading-none font-medium tracking-[-0.005em] text-ink"
          >
            Posts
          </h2>
          <span className="text-[12px] leading-none font-normal tracking-[-0.003em] whitespace-nowrap text-faint">
            {count}
          </span>
        </div>

        {publishedPosts.length === 0 && (
          <p className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 py-5 max-[599px]:py-4">
            <span className="font-mono text-[16px] leading-[1.3] font-medium tracking-[-0.02em] text-ink max-[599px]:text-[15px]">
              first post soon
              <span aria-hidden="true" className="ml-px font-normal text-faint">
                _
              </span>
            </span>
            <span className="text-[12.5px] leading-[1.4] font-normal tracking-[-0.003em] text-faint">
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
    </div>
  );
}
