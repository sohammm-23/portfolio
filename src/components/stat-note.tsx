/**
 * Hand-drawn note under a project stat: a quick ink arrow + handwriting.
 * Rendered in normal flow inside the stat column, so it can never overlap text.
 */
export function StatNote({ text }: { text: string }) {
  return (
    <div className="mt-[5px] flex items-center gap-1 pr-0.5 max-[599px]:gap-0.5">
      <svg
        aria-hidden="true"
        viewBox="0 0 44 26"
        fill="none"
        className="h-[20px] w-[34px] flex-none overflow-visible text-brand max-[599px]:h-[17px] max-[599px]:w-[28px]"
      >
        <path
          d="M4 22 C 11 13, 22 7, 38 4.5"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <path
          d="M29.5 2.5 L 39 4.6 L 33 11.5"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <span className="-rotate-[2deg] inline-block font-hand text-[19px] leading-none font-medium tracking-[0.01em] whitespace-nowrap text-brand-ink max-[599px]:text-[17px]">
        {text}
      </span>
    </div>
  );
}
