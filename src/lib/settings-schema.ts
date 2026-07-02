import { FieldSchema } from "@/lib/collections";

export interface SettingsGroup {
  id: string;
  label: string;
  description: string;
  fields: FieldSchema[];
}

export const SETTINGS_GROUPS: SettingsGroup[] = [
  {
    id: "company",
    label: "بيانات الشركة",
    description: "تظهر في صفحة «من نحن» والصفحة الرئيسية",
    fields: [
      { key: "company.nameAr", label: "اسم الشركة (عربي)", type: "text" },
      { key: "company.nameEn", label: "اسم الشركة (إنجليزي)", type: "text" },
      { key: "company.tagline", label: "الشعار النصي (Tagline)", type: "text" },
      { key: "company.founded", label: "سنة التأسيس", type: "text" },
      { key: "company.yearsExperience", label: "عدد سنوات الخبرة", type: "text" },
      { key: "company.founder", label: "اسم المؤسس", type: "text" },
      { key: "company.about", label: "نبذة عن الشركة", type: "textarea" },
      { key: "company.vision", label: "الرؤية", type: "textarea" },
      { key: "company.mission", label: "الرسالة", type: "textarea" },
      { key: "company.valuesTitle", label: "عنوان القيم", type: "text" },
      { key: "company.valuesText", label: "نص القيم", type: "textarea" },
    ],
  },
  {
    id: "home",
    label: "الصفحة الرئيسية",
    description: "نصوص وعدادات مشهد الرئيسية ثلاثي الأبعاد",
    fields: [
      { key: "home.heroSubtitle", label: "الجملة تحت الشعار", type: "text" },
      {
        key: "home.heroFallbackImage",
        label: "صورة احتياطية للمشهد (تظهر بدل الـ3D عند الحاجة)",
        type: "image",
      },
      { key: "home.counter1Value", label: "عداد 1 — القيمة", type: "text" },
      { key: "home.counter1Label", label: "عداد 1 — الوصف", type: "text" },
      { key: "home.counter2Value", label: "عداد 2 — القيمة", type: "text" },
      { key: "home.counter2Label", label: "عداد 2 — الوصف", type: "text" },
      { key: "home.counter3Value", label: "عداد 3 — القيمة", type: "text" },
      { key: "home.counter3Label", label: "عداد 3 — الوصف", type: "text" },
      { key: "home.counter4Value", label: "عداد 4 — القيمة", type: "text" },
      { key: "home.counter4Label", label: "عداد 4 — الوصف", type: "text" },
    ],
  },
  {
    id: "contact",
    label: "التواصل",
    description: "تظهر في صفحة تواصل معنا والتذييل",
    fields: [
      { key: "contact.address", label: "العنوان", type: "textarea" },
      { key: "contact.phone", label: "رقم الهاتف", type: "text" },
      { key: "contact.whatsapp", label: "رقم واتساب (بالصيغة الدولية بدون +)", type: "text" },
      { key: "contact.email", label: "البريد الإلكتروني", type: "text" },
      { key: "contact.mapEmbedUrl", label: "رابط تضمين خرائط جوجل (Embed URL)", type: "text" },
      { key: "contact.workingHours", label: "ساعات العمل", type: "text" },
    ],
  },
];

export const ALL_SETTINGS_KEYS = SETTINGS_GROUPS.flatMap((g) =>
  g.fields.map((f) => f.key)
);
