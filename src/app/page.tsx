"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { BrainCircuit, BookOpen, Layers, ShieldCheck, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/components/providers/AuthProvider";

export default function LandingPage() {
  const { user, signInWithGoogle, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && user) {
      router.push("/dashboard");
    }
  }, [user, loading, router]);

  if (loading) {
    return <div className="flex min-h-screen items-center justify-center bg-slate-50 text-indigo-600 font-bold">جاري التحميل...</div>;
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 overflow-hidden font-sans">
      
      {/* Navbar */}
      <nav className="flex items-center justify-between px-6 py-4 bg-white/80 backdrop-blur-md sticky top-0 z-50 border-b border-slate-100">
        <div className="flex items-center gap-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-600 to-primary-600 text-white shadow-md">
            <BrainCircuit className="h-5 w-5" />
          </div>
          <span className="text-xl font-bold tracking-tight text-slate-800">هندسة التقييمات</span>
        </div>
        <div>
          <Button onClick={signInWithGoogle} className="bg-indigo-600 hover:bg-indigo-700 font-bold">
            تسجيل الدخول
          </Button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative px-6 pt-24 pb-32 max-w-7xl mx-auto text-center">
        {/* Background blobs */}
        <div className="absolute top-0 right-1/4 h-96 w-96 rounded-full bg-indigo-100/50 blur-3xl -z-10" />
        <div className="absolute bottom-0 left-1/4 h-96 w-96 rounded-full bg-emerald-100/30 blur-3xl -z-10" />

        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-700 text-sm font-bold mb-8">
          <Sparkles className="h-4 w-4" /> 
          <span>المنصة الأولى المعتمدة على الذكاء التربوي</span>
        </div>

        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-slate-900 mb-6 leading-tight">
          لا تكتفِ بتوليد الأسئلة... <br/>
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-emerald-500">
            بل هندس تقييماتك بذكاء.
          </span>
        </h1>
        
        <p className="text-lg md:text-xl text-slate-500 font-medium max-w-3xl mx-auto mb-10 leading-relaxed">
          منصة احترافية تساعد المعلمين والمدارس على بناء، هندسة، واعتماد اختبارات تعليمية مبنية على مصفوفات المهارات، مستويات بلوم الحقيقية، والقياس التربوي الدقيق.
        </p>

        <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
          <Button 
            size="lg" 
            className="h-14 px-8 text-lg font-bold gap-3 shadow-xl shadow-indigo-600/20 bg-indigo-600 hover:bg-indigo-700 w-full sm:w-auto"
            onClick={signInWithGoogle}
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5 bg-white rounded-full p-0.5" aria-hidden="true">
              <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
              <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
              <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
              <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
            </svg>
            ابدأ تجربتك مجاناً عبر Google
          </Button>
        </div>
      </section>

      {/* Features Section */}
      <section className="px-6 py-24 bg-white border-y border-slate-100">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-800 mb-4">لماذا منصة "هندسة التقييمات"؟</h2>
            <p className="text-slate-500 font-medium">ليس مجرد ذكاء اصطناعي، بل مساعد تربوي حقيقي.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-slate-50 p-8 rounded-3xl border border-slate-100">
              <div className="bg-indigo-100 w-12 h-12 rounded-xl flex items-center justify-center mb-6">
                <BrainCircuit className="h-6 w-6 text-indigo-600" />
              </div>
              <h3 className="text-xl font-bold text-slate-800 mb-3">ذكاء تربوي حقيقي</h3>
              <p className="text-slate-500 leading-relaxed font-medium">
                النظام لا يولد نصوصاً فقط، بل يبني مخطط تقييم (Blueprint) يوازن بين مستويات بلوم والعمق المعرفي قبل صياغة الأسئلة.
              </p>
            </div>

            <div className="bg-slate-50 p-8 rounded-3xl border border-slate-100">
              <div className="bg-emerald-100 w-12 h-12 rounded-xl flex items-center justify-center mb-6">
                <Layers className="h-6 w-6 text-emerald-600" />
              </div>
              <h3 className="text-xl font-bold text-slate-800 mb-3">مصفوفة مهارات ذكية</h3>
              <p className="text-slate-500 leading-relaxed font-medium">
                تأكد من عدم وجود تكرار مفاهيمي. النظام يعرض لك مصفوفة توضح كثافة القياس التربوي والمفاهيم المفقودة.
              </p>
            </div>

            <div className="bg-slate-50 p-8 rounded-3xl border border-slate-100">
              <div className="bg-amber-100 w-12 h-12 rounded-xl flex items-center justify-center mb-6">
                <ShieldCheck className="h-6 w-6 text-amber-600" />
              </div>
              <h3 className="text-xl font-bold text-slate-800 mb-3">طباعة رسمية جاهزة</h3>
              <p className="text-slate-500 leading-relaxed font-medium">
                بنقرة واحدة يمكنك تصدير الاختبار كملف PDF رسمي يحمل ترويسات وزارية مخصصة، وأماكن لإجابات الطلاب، وأدلة تصحيح مقالية.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 py-12 text-center text-sm font-medium">
        <p>بُنيت بحب من أجل تطوير التعليم العربي © {new Date().getFullYear()}</p>
      </footer>
    </div>
  );
}
