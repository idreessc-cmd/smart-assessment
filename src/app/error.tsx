"use client";
import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { AlertOctagon } from "lucide-react";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Log the error to an error reporting service
    console.error(error);
  }, [error]);

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-slate-50 text-slate-900 px-4 text-center">
      <div className="rounded-full bg-rose-100 p-6 mb-6">
        <AlertOctagon className="h-16 w-16 text-rose-500" />
      </div>
      <h1 className="mb-2 text-3xl font-bold tracking-tight text-slate-800">حدث خطأ غير متوقع</h1>
      <p className="mb-8 text-slate-500 max-w-md font-medium">نعتذر عن ذلك، يبدو أن هناك مشكلة فنية. يرجى المحاولة مرة أخرى أو تحديث الصفحة.</p>
      <div className="flex gap-4">
        <Button size="lg" onClick={() => reset()} className="bg-indigo-600 hover:bg-indigo-700">
          المحاولة مجدداً
        </Button>
        <Button size="lg" variant="outline" onClick={() => window.location.href = '/'}>
          العودة للرئيسية
        </Button>
      </div>
    </div>
  );
}
