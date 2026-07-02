import { changePasswordAction } from "../../actions";
import { getAdminUsername } from "@/lib/admin-guard";

export const dynamic = "force-dynamic";

export default async function AccountPage({
  searchParams,
}: {
  searchParams: Promise<{ saved?: string; error?: string }>;
}) {
  const { saved, error } = await searchParams;
  const username = await getAdminUsername();

  return (
    <div>
      <h1 className="text-2xl font-extrabold text-ink">الحساب</h1>
      <p className="mt-1 text-sm text-text-mute">
        مسجّل الدخول باسم: <span className="font-bold text-ink">{username}</span>
      </p>

      <div className="mt-8 max-w-md rounded-2xl border border-line bg-white p-6">
        <h2 className="font-bold text-ink">تغيير كلمة المرور</h2>

        {saved === "1" && (
          <p className="mt-4 rounded-xl bg-teal-soft px-4 py-2.5 text-sm font-bold text-teal-deep">
            تم تغيير كلمة المرور بنجاح.
          </p>
        )}
        {error && (
          <p className="mt-4 rounded-xl bg-red-50 px-4 py-2.5 text-sm font-bold text-red-600">
            {error}
          </p>
        )}

        <form action={changePasswordAction} className="mt-5 space-y-4">
          <div>
            <label className="mb-1.5 block text-sm font-bold text-ink">
              كلمة المرور الحالية
            </label>
            <input
              type="password"
              name="currentPassword"
              required
              className="focus-ring w-full rounded-xl border border-line bg-paper px-4 py-2.5 text-sm"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-sm font-bold text-ink">
              كلمة المرور الجديدة
            </label>
            <input
              type="password"
              name="newPassword"
              required
              minLength={6}
              className="focus-ring w-full rounded-xl border border-line bg-paper px-4 py-2.5 text-sm"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-sm font-bold text-ink">
              تأكيد كلمة المرور الجديدة
            </label>
            <input
              type="password"
              name="confirmPassword"
              required
              minLength={6}
              className="focus-ring w-full rounded-xl border border-line bg-paper px-4 py-2.5 text-sm"
            />
          </div>
          <button
            type="submit"
            className="focus-ring rounded-full bg-teal px-6 py-2.5 text-sm font-bold text-white hover:bg-teal-deep"
          >
            تحديث كلمة المرور
          </button>
        </form>
      </div>
    </div>
  );
}
