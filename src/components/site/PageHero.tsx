interface Props {
  eyebrow?: string;
  title: string;
  subtitle?: React.ReactNode;
}

export default function PageHero({ eyebrow, title, subtitle }: Props) {
  return (
    <section className="relative overflow-hidden bg-ink pb-16 pt-32 text-white sm:pt-40">
      <div
        className="pointer-events-none absolute inset-0 opacity-25"
        style={{
          backgroundImage:
            "repeating-linear-gradient(115deg, rgba(255,255,255,.08) 0 2px, transparent 2px 46px), repeating-linear-gradient(25deg, rgba(255,255,255,.06) 0 1px, transparent 1px 64px)",
        }}
      />
      <div className="relative mx-auto max-w-5xl px-5 text-center">
        {eyebrow && (
          <span className="inline-block rounded-full border border-white/25 px-4 py-1.5 text-xs font-bold tracking-wide text-silver">
            {eyebrow}
          </span>
        )}
        <h1 className="mt-5 text-3xl font-extrabold sm:text-4xl">{title}</h1>
        {subtitle && (
          <p className="mx-auto mt-4 max-w-2xl text-white/70">{subtitle}</p>
        )}
      </div>
    </section>
  );
}
