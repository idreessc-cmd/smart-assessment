import AppLayout from "@/components/layout/AppLayout";

export default function OcrToolPage() {
  return (
    <AppLayout>
      <div className="w-full h-[calc(100vh-6rem)] overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
        <iframe 
          src="/ocr.html" 
          className="w-full h-full border-0"
          title="مستخرج النصوص الذكي من الصور"
        />
      </div>
    </AppLayout>
  );
}
