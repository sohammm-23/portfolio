import { ChennaiTime } from "@/components/chennai-time";
import { Kbd } from "@/components/ui/kbd";

const KEYS: { key: string; action: string }[] = [
  { key: "h", action: "home" },
  { key: "w", action: "work" },
  { key: "p", action: "projects" },
  { key: "b", action: "writing" },
  { key: "c", action: "cv" },
];

export function SiteFooter() {
  return (
    <footer className="mx-auto flex w-full max-w-[960px] flex-wrap items-baseline justify-between gap-x-5 gap-y-2 border-t border-rule px-[22px] pt-6 pb-8 text-[12px] leading-relaxed font-normal tracking-[-0.003em] text-faint md:px-8 md:pt-6 md:pb-9">
      <span>© 2026 Soham Rawat</span>
      <span className="flex flex-wrap items-center gap-x-3 gap-y-2">
        <ChennaiTime />
        <span aria-hidden="true" className="hidden h-3 w-px bg-rule-strong min-[600px]:inline-block" />
        <span
          className="hidden items-center gap-1.5 min-[600px]:inline-flex"
          title="h: home · w: work · p: projects · b: writing · c: cv"
        >
          <span className="mr-0.5">press</span>
          {KEYS.map(({ key, action }) => (
            <Kbd key={key} title={`${key}: ${action}`} className="bg-transparent">
              {key}
            </Kbd>
          ))}
        </span>
        <span aria-hidden="true" className="hidden h-3 w-px bg-rule-strong min-[600px]:inline-block" />
        <a
          href="#home"
          className="whitespace-nowrap text-ink-soft underline decoration-transparent underline-offset-4 transition-colors hover:decoration-rule-strong"
        >
          back to top ↑
        </a>
      </span>
    </footer>
  );
}
