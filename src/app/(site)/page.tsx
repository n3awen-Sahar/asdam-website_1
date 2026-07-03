import Link from "next/link";
import Image from "next/image";
import Hero3DCanvas from "@/components/home/Hero3DCanvas";
import Counter from "@/components/site/Counter";
import FeatureIcon from "@/components/site/FeatureIcon";
import { getSiteSettings } from "@/lib/site-data";
import { listItems } from "@/lib/content";

export const dynamic = "force-dynamic";

export default function HomePage() {
  const settings = getSiteSettings();
  const features = listItems("features");
  const projects = listItems("projects").slice(0, 3);

  return (
    <>
      {/* Hero — 3D scene, homepage only */}
      <section className="relative flex h-[100svh] min-h-[640px] items-center overflow-hidden">
        <Hero3DCanvas fallbackImage={settings.heroFallbackImage} />

        <div className="relative z-10 mx-auto w-full max-w-5xl px-5 text-center text-white">
          <div className="fade-up mx-auto mb-6 w-fit">
            <Image
              src="/brand/logo-mark.png"
              alt="شعار اسدام"
              width={72}
              height={76}
              className="mx-auto drop-shadow-[0_2px_10px_rgba(0,0,0,0.5)]"
              priority
            />
          </div>
          <h1
            className="fade-up text-3xl font-extrabold leading-tight sm:text-5xl"
            style={{ animationDelay: "0.1s" }}
          >
            {settings.companyNameAr}
          </h1>
          <p
            className="fade-up mt-3 font-mono text-sm tracking-wide text-silver sm:text-base"
            style={{ animationDelay: "0.2s" }}
          >
            {settings.tagline}
          </p>
          {settings.heroSubtitle && (
            <p
              className="fade-up mx-auto mt-5 max-w-xl text-white/75"
              style={{ animationDelay: "0.3s" }}
            >
              {settings.heroSubtitle}
            </p>
          )}
          <div
            className="fade-up mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row"
            style={{ animationDelay: "0.4s" }}
          >
            <Link
              href="/products"
              className="focus-ring w-full rounded-full bg-teal px-7 py-3.5 text-sm font-bold text-white transition-transform hover:-translate-y-0.5 hover:bg-teal-deep sm:w-auto"
            >
              استكشف المنتجات
            </Link>
            <Link
              href="/contact"
              className="focus-ring w-full rounded-full border border-white/35 bg-white/10 px-7 py-3.5 text-sm font-bold text-white backdrop-blur transition-transform hover:-translate-y-0.5 hover:bg-white/20 sm:w-auto"
            >
              تواصل معنا
            </Link>
          </div>
        </div>

        <div className="absolute inset-x-0 bottom-6 z-10 flex justify-center text-white/60">
          <svg width="22" height="34" viewBox="0 0 22 34" fill="none">
            <rect x="1" y="1" width="20" height="32" rx="10" stroke="currentColor" strokeWidth="1.5" />
            <circle className="fade-up" cx="11" cy="10" r="2.4" fill="currentColor" />
          </svg>
        </div>
      </section>

      {/* About + Stats */}
      <section className="bg-paper py-20 sm:py-28">
        <div className="mx-auto grid max-w-6xl gap-14 px-5 lg:grid-cols-2 lg:items-center lg:gap-20">
          <div>
            <span className="text-xs font-bold tracking-wide text-teal">من نحن</span>
            <h2 className="mt-3 text-2xl font-extrabold leading-snug text-ink sm:text-3xl">
              أكثر من <bdi>{settings.yearsExperience}</bdi> عامًا نبني واجهات المملكة زجاجًا وثقة
            </h2>
            <p className="mt-5 leading-relaxed text-text-mute">{settings.about}</p>
            <Link
              href="/about"
              className="focus-ring mt-7 inline-flex items-center gap-2 rounded-full border border-line bg-white px-6 py-2.5 text-sm font-bold text-teal-deep transition-colors hover:bg-teal-soft"
            >
              المزيد عن الشركة
              <span aria-hidden>←</span>
            </Link>
          </div>

          {settings.counters.length > 0 && (
            <div className="relative overflow-hidden rounded-3xl bg-ink">
              <div
                className="pointer-events-none absolute inset-0 opacity-20"
                style={{
                  backgroundImage:
                    "repeating-linear-gradient(115deg, rgba(255,255,255,.09) 0 2px, transparent 2px 46px), repeating-linear-gradient(25deg, rgba(255,255,255,.07) 0 1px, transparent 1px 64px)",
                }}
              />
              <div className="relative grid grid-cols-2 gap-3 p-3 sm:gap-4 sm:p-4">
                {settings.counters.map((c, i) => (
                  <div
                    key={i}
                    className="rounded-2xl border border-white/10 bg-white/5 p-6 text-center sm:p-7"
                  >
                    <Counter value={c.value} label={c.label} dark />
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Why Asdam */}
      {features.length > 0 && (
        <section className="bg-white py-20 sm:py-28">
          <div className="mx-auto max-w-6xl px-5">
            <div className="mx-auto max-w-xl text-center">
              <span className="text-xs font-bold tracking-wide text-teal">لماذا اسدام؟</span>
              <h2 className="mt-3 text-2xl font-extrabold text-ink sm:text-3xl">
                خبرة صناعية تُبنى عليها الثقة
              </h2>
            </div>
            <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {features.map((f) => (
                <div
                  key={f.id}
                  className="group rounded-2xl border border-line bg-paper p-7 transition-all hover:-translate-y-1 hover:border-teal/30 hover:bg-white hover:shadow-lg hover:shadow-teal-soft"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-teal text-white transition-transform group-hover:scale-110">
                    <FeatureIcon title={f.data.title} className="h-6 w-6" />
                  </div>
                  <h3 className="mt-5 font-bold text-ink">{f.data.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-text-mute">
                    {f.data.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Featured projects */}
      {projects.length > 0 && (
        <section className="bg-paper py-20">
          <div className="mx-auto max-w-6xl px-5">
            <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
              <div>
                <span className="text-xs font-bold tracking-wide text-teal">أعمالنا</span>
                <h2 className="mt-2 text-2xl font-extrabold text-ink sm:text-3xl">
                  مشاريع تتحدث عن نفسها
                </h2>
              </div>
              <Link
                href="/projects"
                className="focus-ring rounded-full border border-line px-5 py-2.5 text-sm font-bold text-teal-deep transition-colors hover:bg-teal-soft"
              >
                جميع المشاريع ←
              </Link>
            </div>
            <div className="mt-10 grid gap-6 sm:grid-cols-3">
              {projects.map((p) => (
                <Link
                  href="/projects"
                  key={p.id}
                  className="group focus-ring block overflow-hidden rounded-2xl border border-line bg-white shadow-sm transition-shadow hover:shadow-lg"
                >
                  <div className="relative h-52 w-full overflow-hidden bg-teal-soft">
                    {p.data.image && (
                      <Image
                        src={p.data.image}
                        alt={p.data.title}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    )}
                  </div>
                  <div className="p-5">
                    <h3 className="font-bold text-ink">{p.data.title}</h3>
                    {p.data.city && (
                      <p className="mt-1 text-sm text-text-mute">{p.data.city}</p>
                    )}
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="relative overflow-hidden bg-ink py-20 text-center text-white sm:py-24">
        <Image
          src="/uploads/seed/divider-glass-corridor.jpg"
          alt=""
          fill
          className="object-cover opacity-25"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ink/80 via-ink/90 to-ink" />
        <div className="relative mx-auto max-w-2xl px-5">
          <h2 className="text-2xl font-extrabold sm:text-3xl">
            لديك مشروع يحتاج زجاجًا معماريًا عالي الجودة؟
          </h2>
          <p className="mt-3 text-white/70">
            تواصل مع فريق اسدام واحصل على عرض سعر مخصص لمشروعك.
          </p>
          <Link
            href="/contact"
            className="focus-ring mt-7 inline-block rounded-full bg-teal px-8 py-3.5 text-sm font-bold text-white transition-transform hover:-translate-y-0.5 hover:bg-teal-deep"
          >
            تواصل معنا الآن
          </Link>
        </div>
      </section>
    </>
  );
}
