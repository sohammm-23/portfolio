import { ChennaiTime } from "@/components/chennai-time";

export function SiteFooter() {
  return (
    <footer className="mx-auto flex w-full max-w-[688px] flex-wrap items-baseline justify-between gap-x-4 gap-y-1.5 border-t border-rule px-[22px] pt-[17px] pb-[25px] font-mono text-[10.5px] leading-normal tracking-[0.01em] text-faint min-[600px]:px-6 min-[600px]:pt-[19px] min-[600px]:pb-[30px] min-[600px]:text-[11px]">
      <span>© 2026 Soham Rawat</span>
      <span className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
        <ChennaiTime className="tabular" />
        <span aria-hidden="true" className="text-rule-strong">
          /
        </span>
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
