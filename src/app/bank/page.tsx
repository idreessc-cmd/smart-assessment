"use client";
import { useEffect, useState } from "react";
import AppLayout from "@/components/layout/AppLayout";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Search, Filter, BookOpen, Loader2, Database } from "lucide-react";
import { useAuth } from "@/components/providers/AuthProvider";
import { getUserExams } from "@/lib/db";
import { Exam, Question } from "@/store/examStore";

export default function QuestionBank() {
  const { user } = useAuth();
  const [questions, setQuestions] = useState<Question[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchQuestions = async () => {
      if (user) {
        try {
          const exams = await getUserExams(user.uid);
          const allQuestions: Question[] = [];
          exams.forEach((exam: Exam) => {
            if (exam.questions) {
              allQuestions.push(...exam.questions);
            }
          });
          setQuestions(allQuestions);
        } catch (error) {
          console.error("Failed to fetch questions:", error);
        } finally {
          setLoading(false);
        }
      } else {
        setLoading(false);
      }
    };
    fetchQuestions();
  }, [user]);

  return (
    <AppLayout>
      <div className="mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">بنك المهارات والأسئلة</h1>
          <p className="mt-1 text-slate-500 font-medium">إدارة وتصفح جميع الأسئلة والمفاهيم المحفوظة في مسيرتك المهنية</p>
        </div>
        <Button className="gap-2 bg-indigo-600 hover:bg-indigo-700">
          <BookOpen className="h-4 w-4" />
          إضافة سؤال جديد
        </Button>
      </div>

      <Card className="border-slate-200 mb-6">
        <CardContent className="p-4 flex flex-col md:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute right-3 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
            <Input className="pr-10 bg-slate-50" placeholder="ابحث عن سؤال في البنك..." />
          </div>
          <div className="flex gap-4">
            <Select className="w-40 bg-slate-50">
              <option>جميع المواد</option>
              <option>علوم</option>
              <option>رياضيات</option>
              <option>لغة عربية</option>
            </Select>
            <Select className="w-40 bg-slate-50">
              <option>كل المستويات</option>
              <option>سهل</option>
              <option>متوسط</option>
              <option>صعب</option>
            </Select>
            <Button variant="outline" className="gap-2">
              <Filter className="h-4 w-4" />
              تصفية متقدمة
            </Button>
          </div>
        </CardContent>
      </Card>

      {loading ? (
        <div className="flex justify-center items-center py-16">
          <Loader2 className="h-8 w-8 animate-spin text-indigo-500" />
        </div>
      ) : questions.length === 0 ? (
        <div className="flex flex-col items-center justify-center h-64 bg-white rounded-2xl border border-slate-200 border-dashed text-center p-6">
          <Database className="h-12 w-12 text-slate-300 mb-4" />
          <h3 className="text-lg font-semibold text-slate-700 mb-1">بنك الأسئلة فارغ</h3>
          <p className="text-slate-500">سيتم إضافة الأسئلة هنا تلقائياً عندما تقوم بإنشاء واعتماد تقييمات جديدة.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {questions.map((q, i) => (
            <Card key={i} className="border-slate-100 hover:border-indigo-200 transition-colors">
              <CardContent className="p-5 flex flex-col sm:flex-row justify-between gap-4">
                <div className="flex-1">
                  <div className="flex gap-2 mb-2">
                    <span className="text-xs font-bold text-indigo-700 bg-indigo-50 px-2 py-1 rounded">{q.type}</span>
                    <span className="text-xs font-medium text-emerald-700 bg-emerald-50 px-2 py-1 rounded">{q.bloomLevel || "تقييم"}</span>
                  </div>
                  <p className="text-lg font-medium text-slate-800">{q.text}</p>
                </div>
                <div className="flex sm:flex-col gap-2 justify-center">
                  <Button variant="outline" size="sm">تعديل</Button>
                  <Button variant="ghost" size="sm" className="text-indigo-600 bg-indigo-50 hover:bg-indigo-100">إضافة لاختبار</Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </AppLayout>
  );
}
