import { getAllSettings } from "@/lib/content";

export function splitLines(value: string | undefined | null): string[] {
  if (!value) return [];
  return value
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);
}

export interface SiteSettings {
  companyNameAr: string;
  companyNameEn: string;
  tagline: string;
  founded: string;
  yearsExperience: string;
  founder: string;
  about: string;
  vision: string;
  mission: string;
  valuesTitle: string;
  valuesText: string;
  heroSubtitle: string;
  heroFallbackImage: string;
  counters: { value: string; label: string }[];
  address: string;
  phone: string;
  whatsapp: string;
  email: string;
  mapEmbedUrl: string;
  workingHours: string;
}

export function getSiteSettings(): SiteSettings {
  const s = getAllSettings();
  const g = (key: string, fallback = "") => s[key] || fallback;

  return {
    companyNameAr: g("company.nameAr", "شركة اسدام الفنية للزجاج"),
    companyNameEn: g("company.nameEn", "Asdam Technical Glass Company"),
    tagline: g("company.tagline", "Beyond Glass, Building Dreams"),
    founded: g("company.founded", "1990"),
    yearsExperience: g("company.yearsExperience", "+30"),
    founder: g("company.founder", ""),
    about: g("company.about", ""),
    vision: g("company.vision", ""),
    mission: g("company.mission", ""),
    valuesTitle: g("company.valuesTitle", "الثقة والجودة"),
    valuesText: g("company.valuesText", ""),
    heroSubtitle: g("home.heroSubtitle", ""),
    heroFallbackImage: g("home.heroFallbackImage", ""),
    counters: [
      { value: g("home.counter1Value"), label: g("home.counter1Label") },
      { value: g("home.counter2Value"), label: g("home.counter2Label") },
      { value: g("home.counter3Value"), label: g("home.counter3Label") },
      { value: g("home.counter4Value"), label: g("home.counter4Label") },
    ].filter((c) => c.value || c.label),
    address: g("contact.address", ""),
    phone: g("contact.phone", ""),
    whatsapp: g("contact.whatsapp", ""),
    email: g("contact.email", ""),
    mapEmbedUrl: g("contact.mapEmbedUrl", ""),
    workingHours: g("contact.workingHours", ""),
  };
}
