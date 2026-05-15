import Link from "next/link";
import { Button } from "@/components/ui/button";
import { SearchX } from "lucide-react";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-slate-50 text-slate-900">
      <div className="rounded-full bg-slate-100 p-6 mb-6">
        <SearchX className="h-16 w-16 text-slate-400" />
      </div>
      <h1 className="mb-2 text-4xl font-bold tracking-tight text-slate-800">الصفحة غير موجودة</h1>
      <p className="mb-8 text-lg text-slate-500 font-medium">عذراً، لم نتمكن من العثور على الصفحة التي تبحث عنها.</p>
      <Link href="/">
        <Button size="lg" className="bg-indigo-600 hover:bg-indigo-700">
          العودة للصفحة الرئيسية
        </Button>
      </Link>
    </div>
  );
}
