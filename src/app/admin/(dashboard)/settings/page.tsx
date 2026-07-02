import { SETTINGS_GROUPS } from "@/lib/settings-schema";
import { getAllSettings } from "@/lib/content";
import { updateSettingsAction } from "../../actions";
import SettingsForm from "@/components/admin/SettingsForm";

export const dynamic = "force-dynamic";

export default async function AdminSettingsPage({
  searchParams,
}: {
  searchParams: Promise<{ saved?: string }>;
}) {
  const { saved } = await searchParams;
  const values = getAllSettings();

  return (
    <div>
      <h1 className="text-2xl font-extrabold text-ink">إعدادات الموقع</h1>
      <p className="mt-1 text-sm text-text-mute">
        عدّل نصوص الشركة والصفحة الرئيسية وبيانات التواصل — تظهر التغييرات في الموقع فور الحفظ.
      </p>
      <div className="mt-8">
        <SettingsForm
          groups={SETTINGS_GROUPS}
          values={values}
          action={updateSettingsAction}
          saved={saved === "1"}
        />
      </div>
    </div>
  );
}
