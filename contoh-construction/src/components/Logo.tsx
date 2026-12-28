import { siteConfig } from '@/lib/config';

// Logo contoh: potongan dinding bata di bawah garis atap. Warna mengikuti currentColor.
export function Logo() {
  return (
    <span className="flex items-center gap-2.5 leading-none">
      <svg
        viewBox="0 0 36 36"
        className="h-9 w-auto shrink-0 max-[299px]:hidden"
        aria-hidden="true"
      >
        <path d="M1 15.5 18 3l17 12.5v5L18 8 1 20.5z" fill="currentColor" />
        <path
          d="M5 21h12v5H5zM19 21h12v5H19zM5 28h5v5H5zM12 28h12v5H12zM26 28h5v5h-5zM12 14.5 18 10l6 4.5V19H12z"
          fill="var(--accent)"
        />
      </svg>
      <span className="font-serif text-[clamp(0.95rem,0.7rem+1.4vw,1.4rem)] leading-[1.05] font-semibold tracking-[-0.01em] max-[299px]:text-[0.85rem] max-[179px]:text-[0.62rem]">
        {siteConfig.name}
      </span>
    </span>
  );
}
