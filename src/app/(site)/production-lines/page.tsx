import type { Metadata } from "next";
import Image from "next/image";
import PageHero from "@/components/site/PageHero";
import { listItems } from "@/lib/content";

export const dynamic = "force-dynamic";

export const metadata: Metadata = { title: "خطوط الإنتاج" };

export default function ProductionLinesPage() {
  const machines = listItems("machines");

  return (
    <>
      <PageHero
        eyebrow="المصنع"
        title="خطوط الإنتاج والآلات"
        subtitle="مصنع متكامل بأحدث الأنظمة العالمية لتصنيع ومعالجة الزجاج، من القص حتى التغليف."
      />

      <section className="bg-white py-16">
        <div className="mx-auto grid max-w-6xl gap-6 px-5 sm:grid-cols-2 lg:grid-cols-3">
          {machines.map((m) => (
            <div
              key={m.id}
              className="overflow-hidden rounded-2xl border border-line bg-paper"
            >
              <div className="relative h-48 w-full bg-teal-soft">
                {m.data.image && (
                  <Image
                    src={m.data.image}
                    alt={m.data.name}
                    fill
                    className="object-cover"
                  />
                )}
              </div>
              <div className="p-5">
                <h3 className="font-bold text-ink">{m.data.name}</h3>
                {m.data.description && (
                  <p className="mt-1.5 text-sm leading-relaxed text-text-mute">
                    {m.data.description}
                  </p>
                )}
              </div>
            </div>
          ))}

          {machines.length === 0 && (
            <p className="col-span-full text-center text-text-mute">
              لا توجد آلات مضافة بعد.
            </p>
          )}
        </div>
      </section>
    </>
  );
}
