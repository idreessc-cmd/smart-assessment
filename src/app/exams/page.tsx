"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import AppLayout from "@/components/layout/AppLayout";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { FileText, PlusCircle, ArrowUpRight, Calendar, Loader2, Copy } from "lucide-react";
import { getUserExams } from "@/lib/db";
import { useAuth } from "@/components/providers/AuthProvider";
import { Exam, useExamStore } from "@/store/examStore";
import { toast } from "sonner";

export default function ExamsList() {
  const { user } = useAuth();
  const router = useRouter();
  const setCurrentExam = useExamStore((state) => state.setCurrentExam);
  const [exams, setExams] = useState<Exam[]>([]);
  const [loading, setLoading] = useState(true);

  const handleDuplicate = (exam: Exam) => {
    // Set to global store and redirect to draft mode
    setCurrentExam({
      ...exam,
      id: Date.now().toString(),
      title: exam.title + " (نسخة معدلة)"
    });
    toast.success("تم نسخ التقييم بنجاح إلى مساحة العمل");
    router.push("/exam/draft");
  };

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

  return (
    <AppLayout>
      <div className="mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">التقييمات المحفوظة</h1>
          <p className="mt-1 text-slate-500 font-medium">سجل جميع التقييمات التي قمت بهندستها واعتمادها مسبقاً</p>
        </div>
        <Link href="/create">
          <Button className="gap-2 bg-indigo-600 hover:bg-indigo-700 shadow-md">
            <PlusCircle className="h-5 w-5" />
            هندسة تقييم جديد
          </Button>
        </Link>
      </div>

      {loading ? (
        <div className="flex justify-center items-center h-64">
          <Loader2 className="h-8 w-8 animate-spin text-indigo-500" />
        </div>
      ) : exams.length === 0 ? (
        <div className="flex flex-col items-center justify-center h-64 bg-white rounded-2xl border border-slate-200 border-dashed">
          <FileText className="h-12 w-12 text-slate-300 mb-4" />
          <h3 className="text-lg font-semibold text-slate-700 mb-1">لا توجد تقييمات محفوظة</h3>
          <p className="text-slate-500 mb-4">لم تقم باعتماد أي تقييم في المنصة بعد.</p>
          <Link href="/create">
            <Button variant="outline" className="text-indigo-600 border-indigo-200 hover:bg-indigo-50">
              ابدأ بهندسة تقييمك الأول
            </Button>
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {exams.map((exam) => (
            <Card key={exam.id} className="border-slate-200 shadow-sm hover:border-indigo-300 transition-colors group">
              <CardContent className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-xl font-bold text-slate-800 mb-2">{exam.title}</h3>
                    <div className="flex gap-2 text-xs">
                      <span className="bg-slate-100 text-slate-600 px-2 py-1 rounded font-medium border border-slate-200">
                        {exam.settings?.gradeLevel}
                      </span>
                      <span className="bg-slate-100 text-slate-600 px-2 py-1 rounded font-medium border border-slate-200">
                        {exam.settings?.subject}
                      </span>
                    </div>
                  </div>
                  <div className="flex flex-col items-end gap-2">
                    <span className="text-xs text-slate-500 flex items-center gap-1 font-medium">
                      <Calendar className="h-3 w-3" />
                      {new Date(exam.createdAt).toLocaleDateString('ar-EG')}
                    </span>
                    <span className="text-xs font-bold text-indigo-600 bg-indigo-50 px-2 py-1 rounded-md border border-indigo-100">
                      {exam.questions?.length} أسئلة
                    </span>
                  </div>
                </div>
                
                <div className="flex items-center justify-between mt-6 pt-4 border-t border-slate-100">
                  <div className="flex gap-4">
                    <div className="flex flex-col">
                      <span className="text-[10px] text-slate-400 font-bold uppercase">كثافة القياس</span>
                      <span className="text-sm font-semibold text-slate-700">{exam.metadata?.measurementDensity || 0}%</span>
                    </div>
                    <div className="flex flex-col">
                      <span className="text-[10px] text-slate-400 font-bold uppercase">المهارات</span>
                      <span className="text-sm font-semibold text-slate-700">{exam.metadata?.skillMatrix?.length || 0} مهارة</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button variant="ghost" size="icon" onClick={() => handleDuplicate(exam)} className="text-slate-400 hover:text-indigo-600 hover:bg-indigo-50" title="نسخ التقييم كمسودة">
                      <Copy className="h-4 w-4" />
                    </Button>
                    <Link href={`/exam/${exam.id}`}>
                      <Button variant="ghost" className="text-indigo-600 hover:text-indigo-700 hover:bg-indigo-50 gap-1 group-hover:bg-indigo-50">
                        عرض وطباعة <ArrowUpRight className="h-4 w-4" />
                      </Button>
                    </Link>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </AppLayout>
  );
}
