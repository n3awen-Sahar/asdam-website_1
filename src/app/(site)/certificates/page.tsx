import type { Metadata } from "next";
import Image from "next/image";
import PageHero from "@/components/site/PageHero";
import { listItems } from "@/lib/content";

export const dynamic = "force-dynamic";

export const metadata: Metadata = { title: "الشهادات والتراخيص" };

export default function CertificatesPage() {
  const certificates = listItems("certificates");

  return (
    <>
      <PageHero
        eyebrow="مصداقية موثّقة"
        title="الشهادات والتراخيص الرسمية"
        subtitle="اضغط على أي شهادة لتكبيرها ومشاهدة تفاصيلها كاملة."
      />

      <section className="bg-paper py-16">
        <div className="mx-auto grid max-w-6xl gap-6 px-5 sm:grid-cols-2 lg:grid-cols-3">
          {certificates.map((cert) => (
            <a
              key={cert.id}
              href={`#cert-${cert.id}`}
              className="focus-ring group block overflow-hidden rounded-2xl border border-line bg-white shadow-sm transition-shadow hover:shadow-lg"
            >
              <div className="relative h-56 w-full bg-teal-soft">
                {cert.data.image && (
                  <Image
                    src={cert.data.image}
                    alt={cert.data.title}
                    fill
                    className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />
                )}
                <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/80 to-transparent px-4 pb-3 pt-8 text-xs font-bold text-white">
                  اضغط للتكبير ↗
                </span>
              </div>
              <div className="p-5">
                <h3 className="font-bold text-ink">{cert.data.title}</h3>
                {cert.data.issuer && (
                  <p className="mt-1 text-sm text-text-mute">{cert.data.issuer}</p>
                )}
                {cert.data.validUntil && (
                  <p className="mt-2 font-mono text-xs text-teal-deep">
                    ساري حتى: <bdi>{cert.data.validUntil}</bdi>
                  </p>
                )}
              </div>
            </a>
          ))}

          {certificates.length === 0 && (
            <p className="col-span-full text-center text-text-mute">
              لا توجد شهادات مضافة بعد.
            </p>
          )}
        </div>
      </section>

      {/* CSS-only lightbox targets */}
      {certificates.map((cert) => (
        <div
          key={cert.id}
          id={`cert-${cert.id}`}
          className="css-lightbox fixed inset-0 z-[100] items-center justify-center bg-ink/90 p-5 backdrop-blur-sm"
        >
          <a
            href="#"
            aria-label="إغلاق"
            className="focus-ring absolute inset-0"
          />
          <div className="relative z-10 max-h-[88vh] w-full max-w-2xl overflow-auto rounded-2xl bg-white p-3">
            <a
              href="#"
              className="focus-ring absolute -top-3 -end-3 flex h-9 w-9 items-center justify-center rounded-full bg-white text-ink shadow-lg"
              aria-label="إغلاق"
            >
              ✕
            </a>
            {cert.data.image && (
              <Image
                src={cert.data.image}
                alt={cert.data.title}
                width={1000}
                height={1400}
                className="h-auto w-full rounded-lg"
              />
            )}
            <div className="space-y-1 p-4 text-sm">
              <h3 className="text-base font-bold text-ink">{cert.data.title}</h3>
              {cert.data.issuer && <p className="text-text-mute">{cert.data.issuer}</p>}
              {cert.data.registrationNo && (
                <p className="font-mono text-xs text-text-mute">
                  رقم التسجيل: <bdi>{cert.data.registrationNo}</bdi>
                </p>
              )}
              {cert.data.scope && <p className="text-text">{cert.data.scope}</p>}
              <p className="font-mono text-xs text-teal-deep">
                {cert.data.issueDate && (
                  <>
                    صدرت: <bdi>{cert.data.issueDate}</bdi>
                  </>
                )}
                {cert.data.issueDate && cert.data.validUntil && " · "}
                {cert.data.validUntil && (
                  <>
                    سارية حتى: <bdi>{cert.data.validUntil}</bdi>
                  </>
                )}
              </p>
            </div>
          </div>
        </div>
      ))}
    </>
  );
}
