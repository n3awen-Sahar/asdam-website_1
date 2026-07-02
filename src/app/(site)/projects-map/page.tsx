import type { Metadata } from "next";
import PageHero from "@/components/site/PageHero";
import CityProjectFilter from "@/components/site/CityProjectFilter";
import { listItems } from "@/lib/content";

export const dynamic = "force-dynamic";

export const metadata: Metadata = { title: "المشاريع حسب المدينة" };

export default function ProjectsMapPage() {
  const projects = listItems("projects");

  return (
    <>
      <PageHero
        eyebrow="انتشارنا"
        title="مشاريعنا حول المملكة"
        subtitle="اختر مدينة لعرض المشاريع المنفذة فيها."
      />
      <section className="bg-paper py-16">
        <div className="mx-auto max-w-6xl px-5">
          <CityProjectFilter projects={projects} />
        </div>
      </section>
    </>
  );
}
