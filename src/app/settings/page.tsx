import AppLayout from "@/components/layout/AppLayout";
import { Settings, Wrench } from "lucide-react";

export default function SettingsPage() {
  return (
    <AppLayout>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900 flex items-center gap-3">
          <Settings className="h-8 w-8 text-indigo-600" />
          الإعدادات
        </h1>
        <p className="mt-1 text-slate-500 font-medium">إدارة إعدادات حسابك والمنصة</p>
      </div>

      <div className="flex flex-col items-center justify-center h-64 bg-white rounded-2xl border border-slate-200 border-dashed text-center p-6">
        <div className="bg-indigo-50 p-4 rounded-full mb-4">
          <Wrench className="h-10 w-10 text-indigo-600" />
        </div>
        <h3 className="text-xl font-bold text-slate-800 mb-2">صفحة الإعدادات قيد التطوير</h3>
        <p className="text-slate-500 max-w-md">
          نحن نعمل حالياً على بناء صفحة إعدادات شاملة تتيح لك تخصيص ملفك الشخصي، وتغيير الترويسات الرسمية للاختبارات (مثل الشعار واسم المديرية والمدرسة) لطباعتها تلقائياً.
        </p>
      </div>
    </AppLayout>
  );
}
