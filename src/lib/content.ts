export type WorkItem = {
  org: string;
  role: string;
  dates: string;
  dateTime: string;
  description: string;
  /** Optional trailing tech list rendered in mono. */
  tech?: string;
};

export type Project = {
  num: string;
  title: string;
  stat: string;
  description: string;
  stack: string[];
  href?: string;
  /** Handwritten annotation for the stat. */
  note?: string;
};

export type ElsewhereLink = {
  label: string;
  address: string;
  href: string;
  external?: boolean;
};

export const site = {
  name: "Soham Rawat",
  role: "software engineer · chennai, india",
  bio: "Final-year CS student at VIT Chennai who loves building things end to end: backends, AI and the products around them. I work in Python, Go and TypeScript, learn fast and ship tested code.",
  status: "open to full-time SWE roles · 2027",
  description:
    "Soham Rawat — software engineer in Chennai, India. Final-year CS student at VIT Chennai building backends, AI and the products around them.",
  github: "https://github.com/sohammm-23",
  linkedin: "https://www.linkedin.com/in/soham-rawat-4b4047280/",
  email: "sohamr424@gmail.com",
};
