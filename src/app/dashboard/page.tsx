"use client";
import { useEffect, useState } from "react";
import AppLayout from "@/components/layout/AppLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { BookOpen, BrainCircuit, FileSignature, Layers, PlusCircle, TrendingUp, Calendar, Loader2, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { useAuth } from "@/components/providers/AuthProvider";
import { getUserExams } from "@/lib/db";
import { Exam } from "@/store/examStore";

export default function Dashboard() {
  const { user } = useAuth();
  const [exams, setExams] = useState<Exam[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchExams = async () => {
      if (user) {
        try {
          const fetchedExams = await getUserExams(user.uid);
          setExams(fetchedExams);
        } catch (error) {
          console.error("Failed to fetch exams:", error);
        } finally {
          setLoading(false);
        }
      } else {
        setLoading(false);
      }
    };
    fetchExams();
  }, [user]);

  const totalExams = exams.length;
  const totalQuestions = exams.reduce((acc, exam) => acc + (exam.questions?.length || 0), 0);
  const avgDensity = exams.length > 0 ? 
    Math.round(exams.reduce((acc, exam) => acc + (exam.metadata?.measurementDensity || 0), 0) / exams.length) 
    : 0;

  const stats = [
    { title: "تقييمات مهندسة", value: loading ? "..." : totalExams.toString(), icon: FileSignature, color: "text-indigo-600", bg: "bg-indigo-100" },
    { title: "المهارات المقاسة", value: loading ? "..." : totalQuestions.toString(), icon: Layers, color: "text-emerald-600", bg: "bg-emerald-100" },
    { title: "متوسط كثافة القياس", value: loading ? "..." : `${avgDensity}%`, icon: TrendingUp, color: "text-blue-600", bg: "bg-blue-100" },
    { title: "نطاق التغطية", value: "85%", icon: BookOpen, color: "text-amber-600", bg: "bg-amber-100" },
  ];

  return (
    <AppLayout>
      <div className="mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">لوحة تحكم المعلم</h1>
          <p className="mt-1 text-slate-500 font-medium">نظرة عامة على نشاطاتك وتقييماتك الأخيرة</p>
        </div>
        <Link href="/create">
          <Button size="lg" className="gap-2 rounded-xl">
            <PlusCircle className="h-5 w-5" />
            إنشاء اختبار جديد
          </Button>
        </Link>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4 mb-8">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <Card key={stat.title} className="border-slate-100 shadow-sm hover:shadow-md transition">
              <CardContent className="flex items-center gap-4 p-6">
                <div className={`flex h-14 w-14 items-center justify-center rounded-2xl ${stat.bg} ${stat.color}`}>
                  <Icon className="h-7 w-7" />
                </div>
                <div>
                  <p className="text-sm font-medium text-slate-500">{stat.title}</p>
                  <h3 className="text-2xl font-bold text-slate-900">{stat.value}</h3>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
        <Card className="col-span-1 xl:col-span-2 border-slate-100 shadow-sm">
          <CardHeader className="border-b border-slate-50 bg-slate-50/50">
            <CardTitle className="text-lg">آخر التقييمات المحفوظة</CardTitle>
          </CardHeader>
          <CardContent className="p-6">
            {loading ? (
              <div className="flex justify-center items-center py-8">
                <Loader2 className="h-6 w-6 animate-spin text-indigo-500" />
              </div>
            ) : exams.length === 0 ? (
              <div className="text-center py-8">
                <p className="text-slate-500 font-medium mb-4">لا توجد تقييمات محفوظة في حسابك حتى الآن.</p>
                <Link href="/create">
                  <Button variant="outline" className="text-indigo-600 border-indigo-200">
                    إنشاء التقييم الأول
                  </Button>
                </Link>
              </div>
            ) : (
              <div className="space-y-4">
                {exams.slice(0, 4).map((exam) => (
                  <div key={exam.id} className="flex items-center justify-between rounded-xl border border-slate-100 bg-white p-4 transition hover:bg-slate-50 hover:border-indigo-100">
                    <div className="flex flex-col gap-1">
                      <h4 className="font-semibold text-slate-800">{exam.title}</h4>
                      <div className="flex gap-3 text-sm text-slate-500 font-medium">
                        <span>{exam.settings?.subject || "عام"}</span>
                        <span>•</span>
                        <span>{new Date(exam.createdAt).toLocaleDateString('ar-EG')}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="rounded-full px-3 py-1 text-xs font-bold bg-emerald-100 text-emerald-700">
                        معتمد
                      </span>
                      <Link href={`/exam/${exam.id}`}>
                        <Button variant="ghost" size="sm" className="text-indigo-600 hover:text-indigo-700 hover:bg-indigo-50">عرض</Button>
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        <Card className="border-slate-100 bg-gradient-to-br from-indigo-600 to-primary-700 text-white shadow-lg">
          <CardHeader>
            <CardTitle className="text-white flex items-center gap-2">
              <BrainCircuit className="h-6 w-6" />
              مساعد الذكاء الاصطناعي
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="mb-6 text-primary-100">
              يمكنك لصق محتوى الدرس وسيقوم المحرك الذكي بتحليله وبناء تقييم متكامل يشمل مستويات بلوم المتنوعة.
            </p>
            <Link href="/create">
              <Button className="w-full bg-white text-primary-700 hover:bg-slate-100 font-bold">
                ابدأ هندسة تقييم جديد الآن
              </Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  );
}
