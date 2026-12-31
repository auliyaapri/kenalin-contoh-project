import { buildWhatsAppLink } from '@/lib/whatsapp';

type Props = { text: string; onChange: (text: string) => void; onSent?: () => void };

/** Kolom ketik + tombol kirim. data-wa-kirim: langsung membuka WhatsApp, tidak lewat jendela WaPreview */
export function WaInput({ text, onChange, onSent }: Props) {
  const empty = !text.trim();
  return (
    <div className="flex items-end gap-2 bg-[#f0f2f5] p-3 max-[239px]:p-2">
      <label className="min-w-0 flex-1">
        <span className="sr-only">Ubah pesan</span>
        <textarea
          value={text}
          rows={3}
          maxLength={1000}
          onChange={(e) => onChange(e.target.value)}
          className="block w-full resize-none [color-scheme:light] [scrollbar-width:thin] rounded-2xl bg-white px-4 py-2.5 text-base text-[#111b21] max-[239px]:px-2"
        />
      </label>
      <a
        href={empty ? undefined : buildWhatsAppLink(text)}
        aria-disabled={empty || undefined}
        data-wa-kirim=""
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => !empty && onSent?.()}
        aria-label="Kirim di WhatsApp (tab baru)"
        className="grid size-12 shrink-0 place-items-center rounded-full bg-wa text-white hover:brightness-110 aria-disabled:opacity-40"
      >
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="size-5">
          <path d="M2.5 20.5 22 12 2.5 3.5v6.6L15 12 2.5 13.9z" />
        </svg>
      </a>
    </div>
  );
}
