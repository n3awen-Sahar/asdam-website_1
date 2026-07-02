"use client";

import { useState, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Image from "next/image";

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");

    const res = await fetch("/api/admin/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password }),
    });

    if (!res.ok) {
      const data = await res.json().catch(() => ({}));
      setError(data.error || "حدث خطأ، حاول مرة أخرى");
      setLoading(false);
      return;
    }

    const next = searchParams.get("next") || "/admin";
    router.push(next);
    router.refresh();
  }

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-sm space-y-4">
      <div>
        <label htmlFor="username" className="mb-1.5 block text-sm font-bold text-white">
          اسم المستخدم
        </label>
        <input
          id="username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          required
          autoFocus
          className="focus-ring w-full rounded-xl border border-white/20 bg-white/10 px-4 py-2.5 text-sm text-white placeholder:text-white/40"
        />
      </div>
      <div>
        <label htmlFor="password" className="mb-1.5 block text-sm font-bold text-white">
          كلمة المرور
        </label>
        <input
          id="password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          className="focus-ring w-full rounded-xl border border-white/20 bg-white/10 px-4 py-2.5 text-sm text-white"
        />
      </div>

      {error && (
        <p className="rounded-xl bg-red-500/15 px-4 py-2.5 text-sm font-bold text-red-200">
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={loading}
        className="focus-ring w-full rounded-full bg-teal px-6 py-3 text-sm font-bold text-white transition-transform hover:-translate-y-0.5 hover:bg-teal-deep disabled:opacity-60"
      >
        {loading ? "جارٍ الدخول..." : "تسجيل الدخول"}
      </button>
    </form>
  );
}

export default function AdminLoginPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-ink px-5">
      <div className="flex w-full max-w-sm flex-col items-center">
        <Image
          src="/brand/logo-mark.png"
          alt="اسدام"
          width={56}
          height={58}
          className="mb-3"
        />
        <h1 className="text-lg font-extrabold text-white">لوحة تحكم اسدام</h1>
        <p className="mb-8 mt-1 text-sm text-white/50">
          سجّل الدخول لإدارة محتوى الموقع
        </p>
        <Suspense>
          <LoginForm />
        </Suspense>
      </div>
    </div>
  );
}
