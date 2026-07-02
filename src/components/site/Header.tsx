"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const NAV_LINKS = [
  { href: "/", label: "الرئيسية" },
  { href: "/about", label: "من نحن" },
  { href: "/products", label: "المنتجات" },
  { href: "/projects", label: "المشاريع" },
  { href: "/production-lines", label: "خطوط الإنتاج" },
  { href: "/partners", label: "شركاؤنا" },
  { href: "/certificates", label: "الشهادات" },
  { href: "/contact", label: "تواصل معنا" },
];

export default function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [lastPathname, setLastPathname] = useState(pathname);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the mobile menu whenever navigation happens, computed during
  // render (React's recommended pattern) instead of in an effect.
  if (pathname !== lastPathname) {
    setLastPathname(pathname);
    setOpen(false);
  }

  const isHome = pathname === "/";
  const solid = scrolled || !isHome || open;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        solid ? "glass-card shadow-sm" : "bg-transparent border-b border-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3">
        <Link href="/" className="flex items-center gap-3 focus-ring rounded-md">
          <Image
            src="/brand/logo-mark.png"
            alt="شعار اسدام"
            width={40}
            height={42}
            className={!solid ? "drop-shadow-[0_1px_6px_rgba(0,0,0,0.5)]" : ""}
            priority
          />
          <span
            className={`hidden text-sm font-bold leading-tight sm:block ${
              solid ? "text-ink" : "text-white"
            }`}
          >
            اسدام الفنية للزجاج
            <span className="block text-[11px] font-normal opacity-70">
              Asdam Technical Glass
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`focus-ring rounded-full px-3.5 py-2 text-sm font-medium transition-colors ${
                  active
                    ? solid
                      ? "bg-teal-soft text-teal-deep"
                      : "bg-white/20 text-white"
                    : solid
                    ? "text-text hover:bg-teal-soft/70"
                    : "text-white/90 hover:bg-white/10"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden lg:block">
          <Link
            href="/contact"
            className="focus-ring rounded-full bg-teal px-5 py-2.5 text-sm font-bold text-white transition-transform hover:-translate-y-0.5 hover:bg-teal-deep"
          >
            اطلب عرض سعر
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "إغلاق القائمة" : "فتح القائمة"}
          aria-expanded={open}
          className={`focus-ring flex h-10 w-10 items-center justify-center rounded-full lg:hidden ${
            solid ? "text-ink" : "text-white"
          }`}
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            {open ? (
              <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
            ) : (
              <path d="M3 6h18M3 12h18M3 18h18" strokeLinecap="round" />
            )}
          </svg>
        </button>
      </div>

      {open && (
        <nav className="glass-card mx-4 mb-4 flex flex-col gap-1 rounded-2xl p-3 lg:hidden">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="focus-ring rounded-xl px-4 py-2.5 text-sm font-medium text-text hover:bg-teal-soft"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/contact"
            className="focus-ring mt-1 rounded-xl bg-teal px-4 py-2.5 text-center text-sm font-bold text-white"
          >
            اطلب عرض سعر
          </Link>
        </nav>
      )}
    </header>
  );
}
