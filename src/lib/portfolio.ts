import type { ElsewhereLink, WorkItem } from "./content";
import { site } from "./content";

export const work: WorkItem[] = [
  {
    org: "Consilio Intelligence Research Lab",
    role: "Research Intern",
    dates: "May–Jul 2026",
    dateTime: "2026-05",
    description: "Real-time bus ETA and tracking system.",
    stack: ["go · gin", "postgresql", "redis", "websockets", "docker"],
    visual: "bus-tracker",
  },
  {
    org: "Indian Oil Corporation (IOCL)",
    role: "ML Intern",
    dates: "May–Jun 2025",
    dateTime: "2025-05",
    description: "PyTorch CNN for industrial equipment image classification.",
    stack: ["pytorch", "cnn"],
    visual: "classifier",
  },
];

export const elsewhere: ElsewhereLink[] = [
  { label: "GitHub", address: "github.com/sohammm-23", href: site.github, external: true },
  {
    label: "LinkedIn",
    address: "soham-rawat",
    href: site.linkedin,
    external: true,
  },
  { label: "Email", address: site.email, href: `mailto:${site.email}` },
  { label: "CV", address: "cv.pdf", href: "/cv.pdf" },
];
