import type { ElsewhereLink, Project, WorkItem } from "./content";
import { site } from "./content";

export const work: WorkItem[] = [
  {
    org: "Consilio Intelligence Research Lab",
    role: "Research Intern",
    dates: "May–Jul 2026",
    dateTime: "2026-05",
    description: "Real-time bus ETA & tracking system:",
    tech: "Go (Gin), PostgreSQL, Redis, WebSockets, Docker.",
  },
  {
    org: "Indian Oil Corporation (IOCL)",
    role: "ML Intern",
    dates: "May–Jun 2025",
    dateTime: "2025-05",
    description: "PyTorch CNN for industrial equipment image classification.",
  },
];

export const projects: Project[] = [
  {
    num: "01",
    title: "MailPilot",
    stat: "1,272 tests",
    description:
      "Plain English → automated workflows across Gmail, Calendar, Sheets and iOS. 12 integrations.",
    stack: ["next.js", "typescript", "postgres", "llms"],
    href: "https://github.com/sohammm-23/mailpilot",
    note: "all passing ✓",
  },
  {
    num: "02",
    title: "Samvad",
    stat: "~300 ms barge-in",
    description:
      "Phone voice agent that handles interruptions and hands off to a human when needed.",
    stack: ["python", "fastapi", "twilio", "whisper"],
  },
  {
    num: "03",
    title: "RetroPlay",
    stat: "9 emulator cores",
    description:
      "Retro game emulators in the browser via WebAssembly. Nothing leaves your device.",
    stack: ["next.js", "webassembly", "indexeddb"],
  },
  {
    num: "04",
    title: "Skim",
    stat: "32 min → 10 min",
    description:
      "Turns lecture videos into notes with diagrams. Exports to PDF, Obsidian, Notion.",
    stack: ["python", "whisper", "ffmpeg", "ocr"],
  },
];

export const elsewhere: ElsewhereLink[] = [
  { label: "GitHub", address: "github.com/sohammm-23", href: site.github, external: true },
  {
    label: "LinkedIn",
    address: "linkedin.com/in/soham-rawat-4b4047280/",
    href: site.linkedin,
    external: true,
  },
  { label: "Email", address: site.email, href: `mailto:${site.email}` },
  { label: "CV", address: "cv.pdf", href: "/cv.pdf" },
];
