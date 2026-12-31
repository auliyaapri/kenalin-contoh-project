'use client';

// Klik tombol WhatsApp mana pun membuka jendela chat ini dulu: pesannya terlihat, bisa diubah, baru dikirim.
// Dipasang sekali di layout. Tanpa JavaScript, tombolnya tetap langsung membuka WhatsApp.
import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { projects } from '@/data/projects';
import { siteConfig } from '@/lib/config';
import { buildWhatsAppLink, projectUrl } from '@/lib/whatsapp';
import { CloseIcon, WhatsAppIcon } from './icons';

export function WaPreview() {
  const ref = useRef<HTMLDialogElement>(null);
  const [text, setText] = useState('');

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
      const a = e.target instanceof Element ? e.target.closest('a') : null;
      if (!a || a.host !== 'wa.me' || a.hasAttribute('data-wa-kirim')) return;
      const message = new URL(a.href).searchParams.get('text');
      if (!message || !ref.current) return;
      e.preventDefault();
      setText(message);
      ref.current.showModal();
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);

  const close = () => ref.current?.close();
  const project = projects.find((p) => text.split(/\s+/).includes(projectUrl(p.slug)));
  const empty = !text.trim();

  return (
    <dialog
      ref={ref}
      aria-labelledby="judul-chat-wa"
      onClick={(e) => e.target === e.currentTarget && close()}
      className="wa-chat"
    >
      <div className="flex max-h-[inherit] flex-col">
        <div className="flex items-center gap-3 bg-[#075e54] py-2.5 pr-2 pl-4 text-white max-[239px]:pl-2">
          <span className="grid size-10 shrink-0 place-items-center rounded-full bg-white/15 max-[239px]:hidden">
            <WhatsAppIcon className="size-5" />
          </span>
          <div className="min-w-0 flex-1 leading-tight">
            <h2 id="judul-chat-wa" className="font-bold break-words">
              {siteConfig.name}
            </h2>
            <p className="text-sm text-white/80">{siteConfig.waDisplay}</p>
          </div>
          <button
            type="button"
            onClick={close}
            aria-label="Tutup preview chat"
            className="grid size-11 shrink-0 place-items-center rounded-full hover:bg-white/15"
          >
            <CloseIcon className="size-5" />
          </button>
        </div>

        <div className="min-h-32 flex-1 overflow-y-auto [scrollbar-width:thin] bg-[#ece5dd] p-4 max-[239px]:p-2">
          <div className="ml-auto w-fit max-w-[92%] rounded-2xl rounded-tr-sm bg-[#dcf8c6] p-1.5 text-[#111b21] shadow-sm">
            {project && (
              <div className="mb-1 overflow-hidden rounded-xl bg-[#cfe9ba]">
                <Image
                  src={`/og/${project.slug}.jpg`}
                  alt=""
                  width={1200}
                  height={630}
                  className="h-auto w-full"
                />
                <p className="px-3 py-2 text-sm font-bold">{project.name}</p>
              </div>
            )}
            <p className="px-2.5 py-1.5 leading-relaxed [overflow-wrap:anywhere] whitespace-pre-wrap">
              {empty ? 'Tulis pesan Anda di bawah.' : text}
            </p>
          </div>
        </div>

        <div className="flex items-end gap-2 bg-[#f0f2f5] p-3 max-[239px]:p-2">
          <label className="min-w-0 flex-1">
            <span className="sr-only">Ubah pesan</span>
            <textarea
              value={text}
              rows={3}
              maxLength={1000}
              onChange={(e) => setText(e.target.value)}
              className="block w-full resize-none [scrollbar-width:thin] rounded-2xl bg-white px-4 py-2.5 text-base text-[#111b21] max-[239px]:px-2"
            />
          </label>
          <a
            href={empty ? undefined : buildWhatsAppLink(text)}
            aria-disabled={empty || undefined}
            data-wa-kirim=""
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => !empty && close()}
            aria-label="Kirim di WhatsApp (tab baru)"
            className="grid size-12 shrink-0 place-items-center rounded-full bg-wa text-white hover:brightness-110 aria-disabled:opacity-40"
          >
            <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="size-5">
              <path d="M2.5 20.5 22 12 2.5 3.5v6.6L15 12 2.5 13.9z" />
            </svg>
          </a>
        </div>
      </div>
    </dialog>
  );
}
