import { siteConfig } from '@/lib/config';

// Logo contoh: denah dua ruang dengan daun pintu terbuka. Warna mengikuti currentColor.
export function Logo() {
  return (
    <span className="flex items-center gap-2.5 leading-none">
      <svg
        viewBox="0 0 36 36"
        className="h-9 w-auto shrink-0 max-[299px]:hidden"
        aria-hidden="true"
      >
        <path
          d="M3 3h30v30H22M12 33H3V3M19 3v13h14"
          fill="none"
          stroke="currentColor"
          strokeWidth="4"
        />
        <path d="M22 33a10 10 0 0 0-10-10v10" fill="none" stroke="#ff7a1f" strokeWidth="4" />
      </svg>
      <span className="font-judul text-[clamp(0.95rem,0.7rem+1.4vw,1.4rem)] leading-[1.05] font-bold tracking-[-0.02em] max-[299px]:text-[0.85rem] max-[179px]:text-[0.62rem]">
        {siteConfig.name}
      </span>
    </span>
  );
}
