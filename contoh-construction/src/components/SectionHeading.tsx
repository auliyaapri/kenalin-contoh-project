type Props = { title: string; description?: string; as?: 'h1' | 'h2'; id?: string };

export function SectionHeading({ title, description, as: Tag = 'h2', id }: Props) {
  return (
    <div className="max-w-3xl">
      <Tag
        id={id}
        className={`reveal font-judul leading-[1.08] font-bold tracking-[-0.03em] text-balance [overflow-wrap:anywhere] ${
          Tag === 'h1'
            ? 'text-[clamp(1.8rem,1rem+4.6vw,4.4rem)]'
            : 'text-[clamp(1.55rem,1.05rem+2.5vw,3.1rem)]'
        }`}
      >
        {title}
      </Tag>
      {description && (
        <p className="reveal mt-3 max-w-[62ch] text-[1.05rem] leading-relaxed text-muted">
          {description}
        </p>
      )}
    </div>
  );
}
