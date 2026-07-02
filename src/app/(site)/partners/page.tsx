import type { Metadata } from "next";
import Image from "next/image";
import PageHero from "@/components/site/PageHero";
import { listItems, Item } from "@/lib/content";

export const dynamic = "force-dynamic";

export const metadata: Metadata = { title: "شركاؤنا" };

function PartnerGrid({ partners }: { partners: Item[] }) {
  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
      {partners.map((p) => (
        <div
          key={p.id}
          className="flex h-28 items-center justify-center rounded-2xl border border-line bg-white p-4 transition-shadow hover:shadow-md"
        >
          {p.data.logo ? (
            <div className="relative h-full w-full">
              <Image
                src={p.data.logo}
                alt={p.data.name}
                fill
                className="object-contain"
              />
            </div>
          ) : (
            <span className="text-center text-sm font-bold text-ink">
              {p.data.name}
            </span>
          )}
        </div>
      ))}
    </div>
  );
}

export default function PartnersPage() {
  const partners = listItems("partners");
  const approved = partners.filter((p) => p.data.category !== "شريك مواد خام");
  const rawMaterial = partners.filter((p) => p.data.category === "شريك مواد خام");

  return (
    <>
      <PageHero
        eyebrow="شراكات"
        title="شركاؤنا المعتمدون"
        subtitle="اسدام مصنّع معتمد لدى كبرى العلامات العالمية في صناعة الزجاج والألمنيوم."
      />

      <section className="bg-white py-16">
        <div className="mx-auto max-w-5xl px-5">
          {approved.length > 0 && (
            <div>
              <h2 className="text-center text-lg font-extrabold text-ink">
                مصنّع معتمد لدى
              </h2>
              <div className="mt-8">
                <PartnerGrid partners={approved} />
              </div>
            </div>
          )}

          {rawMaterial.length > 0 && (
            <div className="mt-16">
              <h2 className="text-center text-lg font-extrabold text-ink">
                شركاء المواد الخام
              </h2>
              <div className="mt-8">
                <PartnerGrid partners={rawMaterial} />
              </div>
            </div>
          )}

          {partners.length === 0 && (
            <p className="text-center text-text-mute">لا يوجد شركاء مضافون بعد.</p>
          )}
        </div>
      </section>
    </>
  );
}
