type Props = { children: React.ReactNode; durasi?: string; balik?: boolean };

// Teks berjalan tanpa henti. Isinya digandakan supaya mulus; salinannya disembunyikan dari pembaca layar.
export function Marquee({ children, durasi = '40s', balik }: Props) {
  return (
    <div className="marquee overflow-hidden">
      <div
        className="marquee-track"
        style={
          {
            '--duration': durasi,
            animationDirection: balik ? 'reverse' : undefined,
          } as React.CSSProperties
        }
      >
        <div className="flex shrink-0 items-center">{children}</div>
        <div className="flex shrink-0 items-center" aria-hidden="true" inert>
          {children}
        </div>
      </div>
    </div>
  );
}
