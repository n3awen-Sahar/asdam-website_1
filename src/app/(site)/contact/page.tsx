import type { Metadata } from "next";
import QRCode from "qrcode";
import PageHero from "@/components/site/PageHero";
import ContactForm from "@/components/site/ContactForm";
import { getSiteSettings } from "@/lib/site-data";

export const dynamic = "force-dynamic";

export const metadata: Metadata = { title: "تواصل معنا" };

export default async function ContactPage() {
  const s = getSiteSettings();
  const waLink = s.whatsapp ? `https://wa.me/${s.whatsapp}` : "";
  const qrTarget = waLink || (s.phone ? `tel:${s.phone}` : "");
  const qrDataUrl = qrTarget
    ? await QRCode.toDataURL(qrTarget, {
        margin: 1,
        color: { dark: "#0e2430", light: "#00000000" },
      })
    : null;

  return (
    <>
      <PageHero
        eyebrow="نسعد بتواصلكم"
        title="تواصل معنا"
        subtitle="لأي استفسار أو طلب عرض سعر، فريقنا جاهز لمساعدتكم."
      />

      <section className="bg-white py-16">
        <div className="mx-auto grid max-w-5xl gap-10 px-5 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <h2 className="text-lg font-extrabold text-ink">معلومات التواصل</h2>
            <ul className="mt-5 space-y-4 text-sm">
              {s.address && (
                <li className="flex gap-3">
                  <span className="text-teal">📍</span>
                  <span className="leading-relaxed text-text">{s.address}</span>
                </li>
              )}
              {s.phone && (
                <li className="flex gap-3">
                  <span className="text-teal">📞</span>
                  <a href={`tel:${s.phone}`} dir="ltr" className="text-text hover:text-teal-deep">
                    {s.phone}
                  </a>
                </li>
              )}
              {s.email && (
                <li className="flex gap-3">
                  <span className="text-teal">✉️</span>
                  <a href={`mailto:${s.email}`} className="text-text hover:text-teal-deep">
                    {s.email}
                  </a>
                </li>
              )}
              {s.workingHours && (
                <li className="flex gap-3">
                  <span className="text-teal">🕐</span>
                  <span className="text-text">{s.workingHours}</span>
                </li>
              )}
            </ul>

            <div className="mt-6 flex flex-wrap gap-3">
              {waLink && (
                <a
                  href={waLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="focus-ring rounded-full bg-[#25D366] px-5 py-2.5 text-sm font-bold text-white"
                >
                  واتساب
                </a>
              )}
              {s.phone && (
                <a
                  href={`tel:${s.phone}`}
                  className="focus-ring rounded-full border border-line px-5 py-2.5 text-sm font-bold text-ink"
                >
                  اتصال مباشر
                </a>
              )}
            </div>

            {qrDataUrl && (
              <div className="mt-8 flex items-center gap-4 rounded-2xl border border-line bg-paper p-4">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={qrDataUrl} alt="رمز QR للتواصل السريع" width={92} height={92} />
                <p className="text-xs leading-relaxed text-text-mute">
                  امسح الرمز بكاميرا جوالك للتواصل السريع معنا عبر واتساب.
                </p>
              </div>
            )}
          </div>

          <div className="lg:col-span-3">
            <h2 className="text-lg font-extrabold text-ink">أرسل لنا رسالة</h2>
            <div className="mt-5">
              <ContactForm />
            </div>
          </div>
        </div>

        {s.mapEmbedUrl ? (
          <div className="mx-auto mt-14 max-w-5xl px-5">
            <div className="overflow-hidden rounded-2xl border border-line">
              <iframe
                src={s.mapEmbedUrl}
                width="100%"
                height="380"
                style={{ border: 0 }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="موقع اسدام على الخريطة"
              />
            </div>
          </div>
        ) : (
          <div className="mx-auto mt-14 max-w-5xl px-5">
            <div className="rounded-2xl border border-dashed border-line bg-paper p-8 text-center text-sm text-text-mute">
              لم يتم إضافة رابط خرائط جوجل بعد — يمكن إضافته من لوحة التحكم ← إعدادات الموقع ← التواصل.
            </div>
          </div>
        )}
      </section>
    </>
  );
}
