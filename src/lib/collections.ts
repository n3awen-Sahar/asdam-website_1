export type FieldType = "text" | "textarea" | "image" | "number" | "date";

export interface FieldSchema {
  key: string;
  label: string;
  type: FieldType;
  required?: boolean;
  placeholder?: string;
  help?: string;
}

export interface CollectionSchema {
  id: string;
  label: string;
  labelSingular: string;
  description: string;
  icon: string;
  fields: FieldSchema[];
  titleField: string;
  imageField?: string;
  subtitleField?: string;
}

export const COLLECTIONS: Record<string, CollectionSchema> = {
  products: {
    id: "products",
    label: "المنتجات",
    labelSingular: "منتج",
    description: "أنواع الزجاج التي تقدمها الشركة",
    icon: "layers",
    titleField: "title",
    imageField: "image",
    subtitleField: "summary",
    fields: [
      { key: "title", label: "اسم المنتج", type: "text", required: true, placeholder: "مثال: زجاج معزول (IGU)" },
      { key: "image", label: "الصورة الرئيسية", type: "image" },
      { key: "summary", label: "وصف مختصر (يظهر في البطاقة)", type: "textarea", placeholder: "جملة أو جملتان" },
      { key: "description", label: "الوصف الكامل", type: "textarea" },
      { key: "applications", label: "الاستخدامات (كل استخدام في سطر)", type: "textarea" },
      { key: "specs", label: "المواصفات (كل مواصفة في سطر: العنوان: القيمة)", type: "textarea" },
    ],
  },
  projects: {
    id: "projects",
    label: "المشاريع",
    labelSingular: "مشروع",
    description: "أعمال ومشاريع الشركة المنفذة",
    icon: "building",
    titleField: "title",
    imageField: "image",
    subtitleField: "city",
    fields: [
      { key: "title", label: "اسم المشروع", type: "text", required: true, placeholder: "مثال: Oscar Tower" },
      { key: "image", label: "صورة المشروع", type: "image" },
      { key: "city", label: "المدينة", type: "text", placeholder: "مثال: جدة" },
      { key: "client", label: "العميل / المقاول الرئيسي", type: "text" },
      { key: "system", label: "النظام المستخدم", type: "text", placeholder: "مثال: Silicon Joint" },
      { key: "year", label: "سنة التنفيذ", type: "text", placeholder: "مثال: 2023 – 2024" },
      { key: "description", label: "تفاصيل إضافية", type: "textarea" },
    ],
  },
  certificates: {
    id: "certificates",
    label: "الشهادات",
    labelSingular: "شهادة",
    description: "شهادات الجودة والتراخيص الرسمية",
    icon: "award",
    titleField: "title",
    imageField: "image",
    subtitleField: "issuer",
    fields: [
      { key: "title", label: "اسم الشهادة", type: "text", required: true, placeholder: "مثال: ISO 9001:2015" },
      { key: "image", label: "صورة الشهادة", type: "image" },
      { key: "issuer", label: "الجهة المانحة", type: "text", placeholder: "مثال: ABS Global" },
      { key: "registrationNo", label: "رقم التسجيل", type: "text" },
      { key: "scope", label: "النطاق", type: "textarea" },
      { key: "issueDate", label: "تاريخ الإصدار", type: "text" },
      { key: "validUntil", label: "ساري حتى", type: "text" },
    ],
  },
  partners: {
    id: "partners",
    label: "الشركاء المعتمدون",
    labelSingular: "شريك",
    description: "العلامات التي تعتمد اسدام كمصنّع معتمد",
    icon: "handshake",
    titleField: "name",
    imageField: "logo",
    subtitleField: "category",
    fields: [
      { key: "name", label: "اسم الشريك", type: "text", required: true, placeholder: "مثال: Guardian Glass" },
      { key: "category", label: "التصنيف", type: "text", placeholder: "مصنّع معتمد / شريك مواد خام" },
      { key: "logo", label: "الشعار", type: "image" },
    ],
  },
  machines: {
    id: "machines",
    label: "آلات المصنع",
    labelSingular: "آلة",
    description: "خطوط الإنتاج والآلات المستخدمة في المصنع",
    icon: "cog",
    titleField: "name",
    imageField: "image",
    subtitleField: "description",
    fields: [
      { key: "name", label: "اسم الآلة", type: "text", required: true, placeholder: "مثال: خط تقسية LandGlass" },
      { key: "image", label: "صورة الآلة", type: "image" },
      { key: "description", label: "وصف مختصر", type: "textarea" },
    ],
  },
  features: {
    id: "features",
    label: "لماذا اسدام",
    labelSingular: "ميزة",
    description: "بطاقات المزايا التي تظهر في الصفحة الرئيسية",
    icon: "sparkles",
    titleField: "title",
    subtitleField: "description",
    fields: [
      { key: "title", label: "العنوان", type: "text", required: true, placeholder: "مثال: الجودة" },
      { key: "description", label: "وصف قصير", type: "textarea" },
    ],
  },
};

export const COLLECTION_PUBLIC_PATHS: Record<string, string[]> = {
  products: ["/products"],
  projects: ["/projects", "/projects-map"],
  certificates: ["/certificates"],
  partners: ["/partners"],
  machines: ["/production-lines"],
  features: ["/"],
};

export const COLLECTION_IDS = Object.keys(COLLECTIONS);

export function isValidCollection(id: string): boolean {
  return Object.prototype.hasOwnProperty.call(COLLECTIONS, id);
}
