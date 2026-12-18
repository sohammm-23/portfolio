/**
 * Writing posts. Add an entry here to publish; the /writing page renders
 * published posts (title left, mono date right, optional summary below) and
 * lists entries marked `draft` with a DRAFT tag and "coming soon".
 *
 * Example published post:
 *   {
 *     title: "Making an LLM automation tool prompt-injection safe",
 *     date: "Jan 2027",
 *     dateTime: "2027-01-14",
 *     summary: "One-line summary shown under the title.",
 *     href: "/writing/prompt-injection-safe/", // or an external URL
 *   }
 * Drafts need only `title` and `draft: true`.
 */
export type Post = {
  title: string;
  /** Optional one-line summary shown under the title (published posts). */
  summary?: string;
  /** Human-readable date, e.g. "Jan 2027". Omit for drafts. */
  date?: string;
  /** Machine-readable date, e.g. "2027-01-14" (for <time datetime>). */
  dateTime?: string;
  /** Defaults to true when `draft` is set. */
  draft?: boolean;
  /** Target for a published post. Drafts have none yet. */
  href?: string;
};

export const posts: Post[] = [
  {
    title: "Making an LLM automation tool prompt-injection safe",
    draft: true,
  },
  {
    title: "Sub-300 ms barge-in for phone voice agents",
    draft: true,
  },
];

export const publishedPosts = posts.filter((p) => !p.draft);
export const draftPosts = posts.filter((p) => p.draft);
