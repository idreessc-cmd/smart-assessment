import type { Metadata } from "next";
import { Cairo } from "next/font/google";
import "./globals.css";
import { AuthProvider } from "@/components/providers/AuthProvider";
import { Toaster } from "sonner";

const cairo = Cairo({
  variable: "--font-cairo",
  subsets: ["arabic", "latin"],
});

export const metadata: Metadata = {
  title: "منصة هندسة التقييم الذكي",
  description: "المنصة الأولى للمعلمين والمدارس لبناء تقييمات واختبارات تعليمية ذكية مبنية على مصفوفات المهارات ونواتج التعلم بدقة وسرعة.",
  keywords: "تقييم تربوي, بناء اختبارات, ذكاء اصطناعي للتعليم, أسئلة, منصة للمعلمين",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl">
      <body
        className={`${cairo.variable} font-sans antialiased bg-slate-50 text-slate-900`}
      >
        <AuthProvider>
          {children}
          <Toaster position="top-center" richColors />
        </AuthProvider>
      </body>
    </html>
  );
}
