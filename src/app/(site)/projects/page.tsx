import type { Metadata } from "next";
import Image from "next/image";
import PageHero from "@/components/site/PageHero";
import { listItems } from "@/lib/content";

export const dynamic = "force-dynamic";

export const metadata: Metadata = { title: "المشاريع" };

export default function ProjectsPage() {
  const projects = listItems("projects");

  return (
    <>
      <PageHero
        eyebrow="أعمالنا"
        title="مشاريع اسدام"
        subtitle="من الأبراج التجارية إلى الفنادق والفلل الخاصة — واجهات زجاجية نفذتها اسدام في مدن المملكة."
      />

      <section className="bg-paper py-16">
        <div className="mx-auto grid max-w-6xl gap-6 px-5 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <details
              key={project.id}
              className="group overflow-hidden rounded-2xl border border-line bg-white shadow-sm transition-shadow open:shadow-lg"
            >
              <summary className="focus-ring block cursor-pointer list-none">
                <div className="relative h-56 w-full overflow-hidden bg-teal-soft">
                  {project.data.image && (
                    <Image
                      src={project.data.image}
                      alt={project.data.title}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  )}
                  {project.data.city && (
                    <span className="absolute top-3 start-3 rounded-full bg-ink/70 px-3 py-1 text-xs font-bold text-white backdrop-blur">
                      {project.data.city}
                    </span>
                  )}
                </div>
                <div className="flex items-center justify-between gap-2 p-5">
                  <h2 className="font-bold text-ink">{project.data.title}</h2>
                  <svg
                    className="shrink-0 text-teal transition-transform group-open:rotate-180"
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                  >
                    <path d="M6 9l6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
              </summary>
              <div className="space-y-2 border-t border-line px-5 pb-5 pt-4 text-sm text-text-mute">
                {project.data.description && (
                  <p className="leading-relaxed text-text">{project.data.description}</p>
                )}
                {project.data.client && (
                  <p>
                    <span className="font-bold text-ink">العميل / المقاول: </span>
                    {project.data.client}
                  </p>
                )}
                {project.data.system && (
                  <p>
                    <span className="font-bold text-ink">النظام المستخدم: </span>
                    {project.data.system}
                  </p>
                )}
                {project.data.year && (
                  <p>
                    <span className="font-bold text-ink">سنة التنفيذ: </span>
                    <bdi className="font-mono">{project.data.year}</bdi>
                  </p>
                )}
              </div>
            </details>
          ))}

          {projects.length === 0 && (
            <p className="col-span-full text-center text-text-mute">
              لا توجد مشاريع مضافة بعد.
            </p>
          )}
        </div>
      </section>
    </>
  );
}
