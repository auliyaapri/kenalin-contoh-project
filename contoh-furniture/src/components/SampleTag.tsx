// Label kecil "Foto contoh": situs ini template/demo, fotonya hanya ilustrasi.
export function SampleTag({ className = 'top-3 left-3' }: { className?: string }) {
  return (
    <span
      className={`pointer-events-none absolute z-10 rounded-full bg-black/55 px-2.5 py-1 text-[10px] font-medium tracking-wide text-white backdrop-blur ${className}`}
    >
      Foto contoh
    </span>
  );
}
