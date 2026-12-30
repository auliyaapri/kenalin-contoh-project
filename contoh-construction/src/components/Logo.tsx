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
          d="M22 33h4a7 7 0 0 0 7-7V10a7 7 0 0 0-7-7H10a7 7 0 0 0-7 7v16a7 7 0 0 0 7 7h2M19 3v9a4 4 0 0 0 4 4h10"
          fill="none"
          stroke="currentColor"
          strokeWidth="4"
          strokeLinecap="round"
        />
        <path
          d="M22 33a10 10 0 0 0-10-10v10"
          fill="none"
          stroke="#ff7a1f"
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <span className="font-judul text-[clamp(0.95rem,0.7rem+1.4vw,1.4rem)] leading-[1.05] font-bold tracking-[-0.02em] max-[299px]:text-[0.85rem] max-[179px]:text-[0.62rem]">
        {siteConfig.name}
      </span>
    </span>
  );
}
