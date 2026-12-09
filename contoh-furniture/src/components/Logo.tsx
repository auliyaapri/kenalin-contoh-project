// Logo dummy berupa teks (situs contoh, tanpa merek asli). Warna mengikuti currentColor.
export function Logo({ className = 'h-9' }: { className?: string }) {
  return (
    <span className={`flex flex-col justify-center leading-none ${className}`}>
      <span className="font-serif text-xl font-semibold tracking-wide sm:text-2xl">Contoh</span>
      <span className="mt-0.5 text-[10px] tracking-[0.4em] uppercase opacity-70">Furniture</span>
    </span>
  );
}
