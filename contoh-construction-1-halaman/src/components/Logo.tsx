// Logo teks dummy "Contoh Construction" (website contoh, tanpa merek asli).
export function Logo({ light = false }: { light?: boolean }) {
  return (
    <span
      role="img"
      aria-label="Contoh Construction"
      className={`flex items-center gap-2.5 leading-none ${light ? 'text-white' : 'text-foreground'}`}
    >
      <svg
        viewBox="0 0 28 28"
        aria-hidden="true"
        className="size-7 shrink-0"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      >
        <path d="M3 13 14 4l11 9" />
        <path d="M6 11v13h16V11" />
        <path d="M11 24v-7h6v7" />
      </svg>
      <span className="flex flex-col">
        <span className="font-display text-[15px] font-extrabold tracking-wide uppercase">
          Contoh
        </span>
        <span className="mt-0.5 text-[9px] font-medium tracking-[0.22em] uppercase opacity-65">
          Construction
        </span>
      </span>
    </span>
  );
}
