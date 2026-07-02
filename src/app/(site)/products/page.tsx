import type { Metadata } from "next";
import Image from "next/image";
import PageHero from "@/components/site/PageHero";
import { listItems } from "@/lib/content";
import { splitLines } from "@/lib/site-data";

export const dynamic = "force-dynamic";

export const metadata: Metadata = { title: "المنتجات" };

export default function ProductsPage() {
  const products = listItems("products");

  return (
    <>
      <PageHero
        eyebrow="منتجاتنا"
        title="أنواع الزجاج المعماري"
        subtitle="حلول زجاجية متكاملة من التصنيع إلى المعالجة النهائية، بمواصفات تناسب كل مشروع."
      />

      <section className="bg-white py-16">
        <div className="mx-auto flex max-w-4xl flex-col gap-6 px-5">
          {products.map((product) => {
            const applications = splitLines(product.data.applications);
            const specs = splitLines(product.data.specs);
            return (
              <article
                key={product.id}
                className="overflow-hidden rounded-2xl border border-line bg-paper"
              >
                <div className="grid gap-0 sm:grid-cols-5">
                  <div className="relative h-56 sm:col-span-2 sm:h-full sm:min-h-[240px]">
                    {product.data.image && (
                      <Image
                        src={product.data.image}
                        alt={product.data.title}
                        fill
                        className="object-cover"
                      />
                    )}
                  </div>
                  <div className="p-6 sm:col-span-3">
                    <h2 className="text-lg font-extrabold text-ink">
                      {product.data.title}
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-text-mute">
                      {product.data.summary}
                    </p>

                    <details className="group mt-4">
                      <summary className="focus-ring flex cursor-pointer list-none items-center gap-2 text-sm font-bold text-teal-deep">
                        <span>عرض التفاصيل والمواصفات</span>
                        <svg
                          className="transition-transform group-open:rotate-180"
                          width="14"
                          height="14"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.5"
                        >
                          <path d="M6 9l6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </summary>
                      <div className="mt-4 space-y-4 border-t border-line pt-4 text-sm">
                        {product.data.description && (
                          <p className="leading-relaxed text-text">
                            {product.data.description}
                          </p>
                        )}
                        {applications.length > 0 && (
                          <div>
                            <h3 className="font-bold text-ink">الاستخدامات</h3>
                            <ul className="mt-2 list-inside list-disc space-y-1 text-text-mute">
                              {applications.map((a, i) => (
                                <li key={i}>{a}</li>
                              ))}
                            </ul>
                          </div>
                        )}
                        {specs.length > 0 && (
                          <div>
                            <h3 className="font-bold text-ink">المواصفات</h3>
                            <ul className="mt-2 space-y-1 font-mono text-xs text-text-mute">
                              {specs.map((sLine, i) => (
                                <li key={i}>{sLine}</li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </div>
                    </details>
                  </div>
                </div>
              </article>
            );
          })}

          {products.length === 0 && (
            <p className="text-center text-text-mute">لا توجد منتجات مضافة بعد.</p>
          )}
        </div>
      </section>
    </>
  );
}
