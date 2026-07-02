import type { Metadata } from "next";
import PageHero from "@/components/site/PageHero";
import { getSiteSettings } from "@/lib/site-data";

export const dynamic = "force-dynamic";

export const metadata: Metadata = { title: "من نحن" };

export default function AboutPage() {
  const s = getSiteSettings();

  return (
    <>
      <PageHero
        eyebrow="من نحن"
        title={s.companyNameAr}
        subtitle={
          <>
            <bdi>{s.tagline}</bdi> — تأسست عام <bdi>{s.founded}</bdi>
          </>
        }
      />

      <section className="bg-white py-16">
        <div className="mx-auto max-w-3xl px-5">
          <p className="text-lg leading-relaxed text-text">{s.about}</p>

          {s.founder && (
            <p className="mt-6 rounded-xl border border-line bg-paper p-5 text-sm text-text-mute">
              تأسست الشركة عام <bdi>{s.founded}</bdi> على يد {s.founder}، وبنت
              على مدار <bdi>{s.yearsExperience}</bdi> عامًا سمعة قوية في
              القطاعين الإنشائي والصناعي بالمملكة العربية السعودية.
            </p>
          )}
        </div>
      </section>

      <section className="bg-paper py-16">
        <div className="mx-auto grid max-w-5xl gap-6 px-5 sm:grid-cols-2">
          <div className="rounded-2xl border border-line bg-white p-8">
            <span className="text-xs font-bold tracking-wide text-teal">الرؤية</span>
            <p className="mt-3 leading-relaxed text-text">{s.vision}</p>
          </div>
          <div className="rounded-2xl border border-line bg-white p-8">
            <span className="text-xs font-bold tracking-wide text-teal">الرسالة</span>
            <p className="mt-3 leading-relaxed text-text">{s.mission}</p>
          </div>
        </div>
      </section>

      <section className="bg-ink py-16 text-white">
        <div className="mx-auto max-w-3xl px-5 text-center">
          <span className="text-xs font-bold tracking-wide text-silver">
            {s.valuesTitle}
          </span>
          <p className="mx-auto mt-4 max-w-2xl leading-relaxed text-white/80">
            {s.valuesText}
          </p>
        </div>
      </section>
    </>
  );
}
