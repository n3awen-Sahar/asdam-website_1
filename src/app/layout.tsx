import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "اسدام الفنية للزجاج | Asdam Technical Glass Company",
    template: "%s | اسدام الفنية للزجاج",
  },
  description:
    "شركة اسدام الفنية للزجاج — أكثر من 30 عامًا في تصنيع ومعالجة الزجاج المعماري وأنظمة الألمنيوم في المملكة العربية السعودية.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
