/**
 * Every project shown on the site.
 *
 * Projects are shown on /projects only. `featured: true` entries lead the list
 * (in array order, with stats); the rest follow, most recent first.
 *
 * Every fact here comes from the repo itself (README, description or code):
 * - `stat` is a concrete number the README/code states.
 * - `year` is the repo's creation/push year.
 * - `repoUrl` is the public GitHub repo; `live` is an optional public URL.
 */
export type Project = {
  /** Display name. */
  name: string;
  /** One-line description. */
  description: string;
  /** Stack tags, lowercase. */
  stack: string[];
  /** Public GitHub repository. */
  repoUrl: string;
  /** Optional public live / demo / report link. */
  live?: { url: string; label: string };
  /** Concrete metric from the repo (README/code). */
  stat?: string;
  /** Handwritten annotation shown under the stat on the home page. */
  note?: string;
  /** Repo year. */
  year: string;
  /** Shown on the home page and first in /projects. */
  featured: boolean;
};

export const projects: Project[] = [
  // ---------- featured (top of /projects, in this order) ----------
  {
    name: "MailPilot",
    description:
      "Plain English → automated workflows across Gmail, Calendar, Sheets and iOS. 12 integrations.",
    stack: ["next.js", "typescript", "postgres", "llms"],
    repoUrl: "https://github.com/sohammm-23/mailpilot",
    stat: "1,272 tests",
    note: "all passing ✓",
    year: "2026",
    featured: true,
  },
  {
    name: "Samvad",
    description:
      "Phone voice agent that handles interruptions and hands off to a human when needed.",
    stack: ["python", "fastapi", "twilio", "whisper"],
    repoUrl: "https://github.com/sohammm-23/samvad",
    stat: "~300 ms barge-in",
    year: "2026",
    featured: true,
  },
  {
    name: "RetroPlay",
    description:
      "Retro game emulators in the browser via WebAssembly. Nothing leaves your device.",
    stack: ["next.js", "webassembly", "indexeddb"],
    repoUrl: "https://github.com/sohammm-23/emu",
    stat: "9 emulator cores",
    year: "2026",
    featured: true,
  },
  {
    name: "Skim",
    description:
      "Turns lecture videos into notes with diagrams. Exports to PDF, Obsidian, Notion.",
    stack: ["python", "whisper", "ffmpeg", "ocr"],
    repoUrl: "https://github.com/sohammm-23/skim",
    stat: "32 min → 10 min",
    year: "2026",
    featured: true,
  },

  // ---------- the rest (most recent first) ----------
  {
    name: "Yubi market-making agent",
    description:
      "Adversarially certified market-making agent in Rust: Hedge learner over GLFT quoting, a type-enforced risk gate and a red-team worst-case search.",
    stack: ["rust", "docker"],
    repoUrl: "https://github.com/sohammm-23/yubi-challenge-soham",
    live: {
      url: "https://sohammm-23.github.io/yubi-challenge-soham/",
      label: "live report",
    },
    stat: "419,765 states checked",
    year: "2026",
    featured: false,
  },
  {
    name: "Veyra",
    description:
      "Real-time bus tracking for passengers, drivers and operators: a live map of the corridor, an arrival forecast and a delay verdict over WebSocket.",
    stack: ["go", "postgresql", "redis", "react", "typescript"],
    repoUrl: "https://github.com/sohammm-23/veyra",
    stat: "183 frontend tests",
    year: "2026",
    featured: false,
  },
];

export const featuredProjects = projects.filter((p) => p.featured);
export const moreProjects = projects.filter((p) => !p.featured);
