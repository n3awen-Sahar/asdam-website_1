import Link from "next/link";
import { COLLECTIONS } from "@/lib/collections";
import { listItems } from "@/lib/content";
import { countUnreadMessages } from "@/lib/messages";

export const dynamic = "force-dynamic";

export default function AdminHomePage() {
  const stats = Object.values(COLLECTIONS).map((c) => ({
    ...c,
    count: listItems(c.id).length,
  }));
  const unread = countUnreadMessages();

  return (
    <div>
      <h1 className="text-2xl font-extrabold text-ink">مرحبًا بك 👋</h1>
      <p className="mt-1.5 text-text-mute">
        من هنا يمكنك تعديل كل محتوى الموقع دون الحاجة لأي خبرة برمجية.
      </p>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {stats.map((s) => (
          <Link
            key={s.id}
            href={`/admin/${s.id}`}
            className="focus-ring rounded-2xl border border-line bg-white p-5 transition-shadow hover:shadow-md"
          >
            <p className="text-3xl font-extrabold font-mono text-teal">{s.count}</p>
            <p className="mt-2 font-bold text-ink">{s.label}</p>
            <p className="mt-1 text-xs text-text-mute">{s.description}</p>
          </Link>
        ))}

        <Link
          href="/admin/messages"
          className="focus-ring rounded-2xl border border-line bg-white p-5 transition-shadow hover:shadow-md"
        >
          <p className="text-3xl font-extrabold font-mono text-teal">{unread}</p>
          <p className="mt-2 font-bold text-ink">رسائل تواصل غير مقروءة</p>
          <p className="mt-1 text-xs text-text-mute">
            رسائل واردة من نموذج التواصل في الموقع
          </p>
        </Link>
      </div>

      <div className="mt-10 rounded-2xl border border-line bg-white p-6">
        <h2 className="font-bold text-ink">خطوات سريعة</h2>
        <ul className="mt-3 list-inside list-disc space-y-2 text-sm text-text-mute">
          <li>لإضافة مشروع أو منتج جديد: افتح القسم من القائمة الجانبية ثم اضغط «إضافة».</li>
          <li>لتغيير نصوص الصفحة الرئيسية والتواصل: اذهب إلى «إعدادات الموقع».</li>
          <li>لتغيير كلمة المرور: اذهب إلى «الحساب».</li>
          <li>أي تعديل يظهر في الموقع مباشرة بعد الحفظ دون الحاجة لإعادة نشر.</li>
        </ul>
      </div>
    </div>
  );
}
