'use client';

// Header menyatu dengan halaman di atas, lalu jadi pil mengambang saat digulir
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';

export function HeaderShell({ children }: { children: React.ReactNode }) {
  const [gulir, setGulir] = useState(false);
  // Di Beranda header menumpang di atas panggung 3D yang gelap: teksnya dipaksa terang sampai halaman digulir
  const diFoto = usePathname() === '/' && !gulir;
  useEffect(() => {
    const f = () => setGulir(window.scrollY > 24);
    f();
    window.addEventListener('scroll', f, { passive: true });
    return () => window.removeEventListener('scroll', f);
  }, []);
  return (
    <header
      data-gulir={gulir}
      className={`${diFoto ? 'theme-dark' : ''} group/kepala sticky top-0 z-30 pt-2 sm:pt-3`}
    >
      {children}
    </header>
  );
}
