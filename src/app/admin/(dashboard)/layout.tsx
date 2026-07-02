import Link from "next/link";
import Image from "next/image";
import AdminNav from "@/components/admin/AdminNav";
import LogoutButton from "@/components/admin/LogoutButton";
import { countUnreadMessages } from "@/lib/messages";
import { getAdminUsername } from "@/lib/admin-guard";

export const dynamic = "force-dynamic";

export default async function AdminDashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const unread = countUnreadMessages();
  const username = await getAdminUsername();

  return (
    <div className="flex min-h-screen flex-col bg-paper lg:flex-row" dir="rtl">
      <aside className="flex shrink-0 flex-col bg-ink px-4 py-5 lg:w-64">
        <div className="flex items-center justify-between gap-2 px-1 lg:flex-col lg:items-start">
          <Link href="/admin" className="flex items-center gap-2.5">
            <Image
              src="/brand/logo-mark.png"
              alt="اسدام"
              width={30}
              height={32}
            />
            <div>
              <p className="text-sm font-bold text-white">لوحة تحكم اسدام</p>
              <p className="text-[11px] text-white/50">{username}</p>
            </div>
          </Link>
          <Link
            href="/"
            target="_blank"
            className="focus-ring rounded-lg px-2.5 py-1.5 text-xs font-bold text-white/60 hover:bg-white/10 hover:text-white lg:mt-2"
          >
            عرض الموقع ↗
          </Link>
        </div>

        <div className="mt-6 flex-1 overflow-y-auto">
          <AdminNav unread={unread} />
        </div>

        <div className="mt-4 border-t border-white/10 pt-3">
          <LogoutButton />
        </div>
      </aside>

      <main className="flex-1 px-5 py-8 lg:px-10">{children}</main>
    </div>
  );
}
