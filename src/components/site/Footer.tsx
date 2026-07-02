import Image from "next/image";
import Link from "next/link";
import { getSiteSettings } from "@/lib/site-data";

const LINK_GROUPS = [
  {
    title: "الشركة",
    links: [
      { href: "/about", label: "من نحن" },
      { href: "/production-lines", label: "خطوط الإنتاج" },
      { href: "/partners", label: "شركاؤنا" },
      { href: "/certificates", label: "الشهادات" },
    ],
  },
  {
    title: "الأعمال",
    links: [
      { href: "/products", label: "المنتجات" },
      { href: "/projects", label: "المشاريع" },
      { href: "/projects-map", label: "المشاريع على الخريطة" },
      { href: "/contact", label: "تواصل معنا" },
    ],
  },
];

export default function Footer() {
  const s = getSiteSettings();

  return (
    <footer className="bg-ink text-white/80">
      <div className="mx-auto max-w-7xl px-5 py-14">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <Image
              src="/brand/logo-mark.png"
              alt="شعار اسدام"
              width={46}
              height={48}
              style={{ filter: "brightness(0) invert(1)" }}
            />
            <p className="mt-4 text-sm font-bold text-white">{s.companyNameAr}</p>
            <p className="mt-2 max-w-xs text-sm leading-relaxed text-white/60">
              <bdi>{s.tagline}</bdi> — <bdi>{s.yearsExperience}</bdi> عامًا من الخبرة في تصنيع ومعالجة الزجاج المعماري.
            </p>
          </div>

          {LINK_GROUPS.map((group) => (
            <div key={group.title}>
              <h3 className="text-sm font-bold text-white">{group.title}</h3>
              <ul className="mt-4 flex flex-col gap-2.5">
                {group.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-white/60 transition-colors hover:text-white"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div>
            <h3 className="text-sm font-bold text-white">تواصل معنا</h3>
            <ul className="mt-4 flex flex-col gap-3 text-sm text-white/60">
              {s.address && <li className="leading-relaxed">{s.address}</li>}
              {s.phone && (
                <li>
                  <a href={`tel:${s.phone}`} className="hover:text-white" dir="ltr">
                    {s.phone}
                  </a>
                </li>
              )}
              {s.email && (
                <li>
                  <a href={`mailto:${s.email}`} className="hover:text-white">
                    {s.email}
                  </a>
                </li>
              )}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-white/45 sm:flex-row">
          <p>© {new Date().getFullYear()} {s.companyNameAr}. جميع الحقوق محفوظة.</p>
          <p>مصنّع معتمد من Guardian Glass · ALUPCO · Jotun · Somfy</p>
        </div>
      </div>
    </footer>
  );
}
