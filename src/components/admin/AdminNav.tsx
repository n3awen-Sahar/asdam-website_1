"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { COLLECTIONS } from "@/lib/collections";

const NAV: { href: string; label: string }[] = [
  { href: "/admin", label: "لوحة التحكم" },
  ...Object.values(COLLECTIONS).map((c) => ({
    href: `/admin/${c.id}`,
    label: c.label,
  })),
  { href: "/admin/messages", label: "رسائل التواصل" },
  { href: "/admin/settings", label: "إعدادات الموقع" },
  { href: "/admin/account", label: "الحساب" },
];

export default function AdminNav({ unread }: { unread: number }) {
  const pathname = usePathname();

  return (
    <nav className="flex flex-col gap-1">
      {NAV.map((item) => {
        const active =
          item.href === "/admin"
            ? pathname === "/admin"
            : pathname.startsWith(item.href);
        return (
          <Link
            key={item.href}
            href={item.href}
            className={`focus-ring flex items-center justify-between rounded-lg px-3.5 py-2.5 text-sm font-medium transition-colors ${
              active
                ? "bg-teal text-white"
                : "text-white/70 hover:bg-white/10 hover:text-white"
            }`}
          >
            <span>{item.label}</span>
            {item.href === "/admin/messages" && unread > 0 && (
              <span className="rounded-full bg-white/90 px-2 py-0.5 text-[11px] font-bold text-ink">
                {unread}
              </span>
            )}
          </Link>
        );
      })}
    </nav>
  );
}
