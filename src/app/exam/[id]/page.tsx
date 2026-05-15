"use client"
import { useEffect, useState } from "react";
import { useRouter, useParams } from "next/navigation";
import AppLayout from "@/components/layout/AppLayout";
import { QuestionCard } from "@/components/exam/QuestionCard";
import { CoverageMap } from "@/components/exam/CoverageMap";
import { SkillMatrix } from "@/components/exam/SkillMatrix";
import { Button } from "@/components/ui/button";
import { FileText, Printer, Download, Save, ArrowRight, Layers, FileSignature, Loader2, CheckCircle } from "lucide-react";
import { useExamStore, Exam } from "@/store/examStore";
import { useAuth } from "@/components/providers/AuthProvider";
import { saveExam, getExamById } from "@/lib/db";
import { toast } from "sonner";

export default function ExamReview() {
  const router = useRouter();
  const params = useParams();
  const examId = params.id as string;
  const isDraft = examId === "draft";
  
  const { currentExam, reorderQuestions, setCurrentExam } = useExamStore();
  const { user } = useAuth();
  const [isMounted, setIsMounted] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [isLoadingSaved, setIsLoadingSaved] = useState(false);
  
  // For saved exams
  const [fetchedExam, setFetchedExam] = useState<Exam | null>(null);

  // Derived state: Use store for draft, fetched state for saved exams
  const displayExam = isDraft ? currentExam : fetchedExam;

  // Drag and Drop State
  const [draggedIndex, setDraggedIndex] = useState<number | null>(null);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  useEffect(() => {
    const fetchSavedExam = async () => {
      if (!isDraft && examId) {
        setIsLoadingSaved(true);
        try {
          const fetched = await getExamById(examId);
          if (fetched) {
            setFetchedExam(fetched);
            // Optionally sync to store for CoverageMap/SkillMatrix
            setCurrentExam(fetched);
          }
        } catch (error) {
          toast.error("حدث خطأ في تحميل التقييم");
        } finally {
          setIsLoadingSaved(false);
        }
      }
    };
    
    if (isMounted) fetchSavedExam();
  }, [examId, isDraft, isMounted, setCurrentExam]);

  if (!isMounted) return null;

  if (isLoadingSaved) {
    return (
      <AppLayout>
        <div className="flex flex-col items-center justify-center h-[60vh]">
          <Loader2 className="h-12 w-12 animate-spin text-indigo-500 mb-4" />
          <h2 className="text-xl font-bold text-slate-800">جاري تحميل التقييم...</h2>
        </div>
      </AppLayout>
    );
  }

  if (!displayExam) {
    return (
      <AppLayout>
        <div className="flex flex-col items-center justify-center h-[60vh]">
          <div className="bg-slate-100 p-6 rounded-full mb-6 text-slate-400">
            <FileSignature className="h-16 w-16" />
          </div>
          <h2 className="text-2xl font-bold text-slate-800 mb-2">التقييم غير موجود</h2>
          <p className="text-slate-500 mb-6">لم يتم العثور على التقييم المطلوب أو أنه لا توجد مسودة قيد العمل.</p>
          <Button onClick={() => router.push("/create")} className="gap-2" size="lg">
            <ArrowRight className="h-5 w-5" />
            العودة لإنشاء تقييم
          </Button>
        </div>
      </AppLayout>
    );
  }

  const { title, metadata, questions, settings } = displayExam;

  const handleDragStart = (e: React.DragEvent, index: number) => {
    setDraggedIndex(index);
    e.dataTransfer.effectAllowed = "move";
    // For visual ghost effect
    const crt = e.currentTarget.cloneNode(true) as HTMLElement;
    crt.style.opacity = "0.5";
    document.body.appendChild(crt);
    e.dataTransfer.setDragImage(crt, 0, 0);
    setTimeout(() => {
      document.body.removeChild(crt);
    }, 0);
  };

  const handleDragOver = (e: React.DragEvent, index: number) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = "move";
  };

  const handleDrop = (e: React.DragEvent, dropIndex: number) => {
    e.preventDefault();
    if (draggedIndex !== null && draggedIndex !== dropIndex) {
      reorderQuestions(draggedIndex, dropIndex);
    }
    setDraggedIndex(null);
  };

  const handleSaveExam = async () => {
    if (!user) {
      toast.error("يرجى تسجيل الدخول لحفظ التقييم");
      return;
    }
    if (!currentExam) {
      toast.error("لا يوجد تقييم لحفظه");
      return;
    }
    setIsSaving(true);
    try {
      await saveExam(user.uid, currentExam);
      toast.success("تم حفظ التقييم بنجاح في قاعدة البيانات!");
      router.push("/exams");
    } catch (error: any) {
      console.error("Save Exam Error: ", error);
      toast.error(`حدث خطأ أثناء حفظ التقييم: ${error.message || 'خطأ غير معروف'}`);
    } finally {
      setIsSaving(false);
    }
  };

  const handleExportWord = () => {
    if (!displayExam) return;
    
    let content = `
      <html dir="rtl" lang="ar">
        <head>
          <meta charset="utf-8">
          <style>
            body { font-family: 'Times New Roman', Arial, sans-serif; font-size: 14pt; }
            h1, h2, h3 { text-align: center; }
            .question { margin-bottom: 20px; }
            .options { margin-top: 10px; }
          </style>
        </head>
        <body>
          <table width="100%" style="margin-bottom: 20px; border-bottom: 2px solid black; padding-bottom: 10px;">
            <tr>
              <td width="33%" valign="top" style="text-align: right;">
                <h3 style="margin: 0; font-size: 16pt;">المملكة الأردنية الهاشمية<br>وزارة التربية والتعليم</h3>
                <p style="margin: 5px 0; font-weight: bold;">مديرية التربية والتعليم لـ ....................</p>
                <p style="margin: 5px 0; font-weight: bold;">اسم المدرسة: .......................................</p>
              </td>
              <td width="34%" valign="top" style="text-align: center;">
                 <br><br>
                <div style="border: 2px solid #ccc; width: 80px; height: 80px; border-radius: 40px; margin: 0 auto; display: inline-block; line-height: 80px; color: #888; font-size: 10pt;">الشعار</div>
              </td>
              <td width="33%" valign="top" style="text-align: left;" dir="rtl">
                <h3 style="margin: 0; font-size: 16pt;">المبحث: ${displayExam.settings?.subject || ''}</h3>
                <p style="margin: 5px 0; font-weight: bold;">الصف: ${displayExam.settings?.gradeLevel || ''}</p>
                <p style="margin: 5px 0; font-weight: bold;">الزمن: ....................</p>
              </td>
            </tr>
          </table>
          
          <table width="100%" style="margin-bottom: 30px;">
            <tr>
              <td style="text-align: right; font-weight: bold; font-size: 14pt;">
                اسم الطالب: ..............................................................
              </td>
              <td style="text-align: left; font-weight: bold; font-size: 14pt;" dir="ltr">
                العلامة: &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; / &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
              </td>
            </tr>
          </table>

          <h1 style="text-decoration: underline; margin-bottom: 30px;">${displayExam.title}</h1>
    `;

    displayExam.questions.forEach((q: any, index: number) => {
      content += `
        <div class="question">
          <p><strong>السؤال ${index + 1}:</strong> ${q.text}</p>
      `;
      
      if (q.options && q.options.length > 0) {
        content += `<ul class="options">`;
        q.options.forEach((opt: string) => {
          content += `<li>${opt}</li>`;
        });
        content += `</ul>`;
      }
      
      if (q.type === 'مقالي') {
        content += `<br/><br/><br/><br/>`;
      }
      
      content += `</div>`;
    });

    content += `</body></html>`;

    // Create a Blob with the content. \ufeff ensures UTF-8 encoding in MS Word
    const blob = new Blob(['\ufeff', content], { type: 'application/msword' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${displayExam.title}.doc`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    toast.success("تم تصدير الاختبار كملف وورد بنجاح!");
  };

  return (
    <AppLayout>
      {/* Official Print Header (Visible only when printing) */}
      <div className="hidden print:block mb-8 border-b-2 border-slate-800 pb-4">
        <div className="flex justify-between items-center mb-4">
          <div className="text-right">
            <h2 className="text-xl font-bold font-serif mb-1">المملكة الأردنية الهاشمية / وزارة التربية والتعليم</h2>
            <h3 className="text-lg font-bold font-serif">مديرية التربية والتعليم لـ ....................</h3>
            <p className="text-md font-semibold mt-2">اسم المدرسة: .......................................</p>
          </div>
          <div className="text-center">
            <div className="w-24 h-24 border-2 border-slate-300 rounded-full flex items-center justify-center mb-1 mx-auto text-xs text-slate-400">
              (الشعار الرسمي)
            </div>
          </div>
          <div className="text-left" dir="ltr">
            <h2 className="text-xl font-bold font-serif mb-1">المبحث: {settings?.subject}</h2>
            <h3 className="text-lg font-bold font-serif">الصف: {settings?.gradeLevel}</h3>
            <p className="text-md font-semibold mt-2 text-right">الزمن: ....................</p>
          </div>
        </div>
        <div className="flex justify-between items-end mt-6">
          <p className="text-lg font-bold">اسم الطالب: ..............................................................</p>
          <p className="text-lg font-bold">العلامة: <span className="inline-block w-20 border-b-2 border-slate-800 mx-1"></span> / <span className="inline-block w-16 border-b-2 border-slate-800 mx-1"></span></p>
        </div>
      </div>

      <div className="mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-3 mb-2 print-hide">
            {isDraft ? (
              <span className="bg-indigo-100 text-indigo-700 text-xs font-bold px-2 py-1 rounded-md flex items-center gap-1 border border-indigo-200">
                <Layers className="h-3 w-3" /> مسودة هندسة التقييم
              </span>
            ) : (
              <span className="bg-emerald-100 text-emerald-700 text-xs font-bold px-2 py-1 rounded-md flex items-center gap-1 border border-emerald-200">
                <CheckCircle className="h-3 w-3" /> تقييم معتمد
              </span>
            )}
          </div>
          <h1 className="text-3xl font-bold text-slate-900">{title}</h1>
        </div>
        <div className="flex gap-3 print-hide">
          <Button variant="outline" className="gap-2 bg-white hover:bg-slate-50 transition-colors shadow-sm" onClick={() => window.print()}>
            <Printer className="h-4 w-4" />
            طباعة احترافية
          </Button>
          <Button variant="outline" className="gap-2 bg-white text-primary-700 border-primary-200 hover:bg-primary-50 transition-colors shadow-sm">
            <Download className="h-4 w-4" />
            تصدير PDF
          </Button>
          <Button variant="outline" onClick={handleExportWord} className="gap-2 bg-blue-50 text-blue-700 border-blue-200 hover:bg-blue-100 transition-colors shadow-sm">
            <FileText className="h-4 w-4" />
            تصدير Word
          </Button>
          {isDraft && (
            <Button onClick={handleSaveExam} disabled={isSaving} className="gap-2 shadow-md hover:shadow-lg transition-all bg-gradient-to-l from-primary-600 to-indigo-600 border-0 text-white">
              {isSaving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
              اعتماد التقييم وحفظه
            </Button>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8 items-start">
        <div className="xl:col-span-2 space-y-6">
          <div className="flex items-center justify-between bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
            <div className="flex flex-wrap gap-8 text-sm">
              <div>
                <span className="text-slate-400 font-medium block text-[11px] uppercase tracking-wider mb-1">الصف المستهدف</span>
                <strong className="text-slate-800 font-semibold">{settings?.gradeLevel || 'غير محدد'}</strong>
              </div>
              <div>
                <span className="text-slate-400 font-medium block text-[11px] uppercase tracking-wider mb-1">المادة</span>
                <strong className="text-slate-800 font-semibold">{settings?.subject || 'غير محدد'}</strong>
              </div>
              <div>
                <span className="text-slate-400 font-medium block text-[11px] uppercase tracking-wider mb-1">عدد الأسئلة الحالي</span>
                <strong className="text-slate-800 font-semibold">{questions?.length || 0} أسئلة</strong>
              </div>
            </div>
            <Button variant="ghost" size="sm" className="text-indigo-600 hover:bg-indigo-50 font-medium" onClick={() => router.push("/create")}>
              تعديل الإعدادات الأساسية
            </Button>
          </div>

          <div className="space-y-4">
            {questions?.map((q: any, idx: number) => (
              <div 
                key={q.id}
                draggable
                onDragStart={(e) => handleDragStart(e, idx)}
                onDragOver={(e) => handleDragOver(e, idx)}
                onDrop={(e) => handleDrop(e, idx)}
                className={`transition-all duration-300 ${draggedIndex === idx ? 'opacity-40 scale-95' : 'opacity-100 scale-100'}`}
              >
                <QuestionCard question={q} index={idx} />
              </div>
            ))}
          </div>

          <div className="flex justify-center mt-8 pt-4">
            <Button variant="outline" className="border-dashed border-2 border-slate-300 bg-slate-50 text-slate-600 hover:border-indigo-500 hover:text-indigo-600 hover:bg-indigo-50 w-full py-8 text-lg font-medium transition-all">
              + إضافة سؤال جديد يدوياً
            </Button>
          </div>
        </div>

        <div className="print-hide">
          <CoverageMap />
          <SkillMatrix />
        </div>
      </div>
    </AppLayout>
  );
}
