// Logo teks dummy "Contoh Construction" (website contoh, tanpa merek asli).
export function Logo({ light = false }: { light?: boolean }) {
  return (
    <span
      role="img"
      aria-label="Contoh Construction"
      className={`flex flex-col justify-center leading-none ${light ? 'text-white' : 'text-foreground'}`}
    >
      <span className="font-display text-xl font-black tracking-tight uppercase sm:text-2xl">Contoh</span>
      <span className="mt-0.5 text-[9px] font-semibold tracking-[0.35em] uppercase opacity-70 sm:text-[10px]">
        Construction
      </span>
    </span>
  );
}
