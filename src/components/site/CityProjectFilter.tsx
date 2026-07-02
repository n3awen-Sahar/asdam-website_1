"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import type { Item } from "@/lib/content";

interface Props {
  projects: Item[];
}

export default function CityProjectFilter({ projects }: Props) {
  const cities = useMemo(() => {
    const set = new Set<string>();
    for (const p of projects) {
      if (p.data.city) set.add(p.data.city);
    }
    return Array.from(set).sort();
  }, [projects]);

  const [active, setActive] = useState<string | null>(null);

  const visible = active
    ? projects.filter((p) => p.data.city === active)
    : projects;

  return (
    <div>
      <div className="flex flex-wrap justify-center gap-2">
        <button
          type="button"
          onClick={() => setActive(null)}
          className={`focus-ring rounded-full px-4 py-2 text-sm font-bold transition-colors ${
            active === null
              ? "bg-teal text-white"
              : "border border-line bg-white text-text-mute hover:bg-teal-soft"
          }`}
        >
          كل المدن ({projects.length})
        </button>
        {cities.map((city) => {
          const count = projects.filter((p) => p.data.city === city).length;
          return (
            <button
              key={city}
              type="button"
              onClick={() => setActive(city)}
              className={`focus-ring rounded-full px-4 py-2 text-sm font-bold transition-colors ${
                active === city
                  ? "bg-teal text-white"
                  : "border border-line bg-white text-text-mute hover:bg-teal-soft"
              }`}
            >
              {city} ({count})
            </button>
          );
        })}
      </div>

      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((project) => (
          <div
            key={project.id}
            className="overflow-hidden rounded-2xl border border-line bg-white shadow-sm"
          >
            <div className="relative h-44 w-full bg-teal-soft">
              {project.data.image && (
                <Image
                  src={project.data.image}
                  alt={project.data.title}
                  fill
                  className="object-cover"
                />
              )}
            </div>
            <div className="p-4">
              <h3 className="font-bold text-ink">{project.data.title}</h3>
              <p className="mt-1 text-sm text-text-mute">
                {project.data.city || "—"}
              </p>
            </div>
          </div>
        ))}
        {visible.length === 0 && (
          <p className="col-span-full text-center text-text-mute">
            لا توجد مشاريع في هذه المدينة بعد.
          </p>
        )}
      </div>
    </div>
  );
}
