"use client"
import { useState } from "react";
import { useRouter } from "next/navigation";
import AppLayout from "@/components/layout/AppLayout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select } from "@/components/ui/select";
import { Sparkles, FileText, Settings2, UploadCloud, AlertCircle, Loader2, CheckCircle2, BrainCircuit } from "lucide-react";
import { useExamStore } from "@/store/examStore";

export default function CreateExam() {
  const router = useRouter();
  const setCurrentExam = useExamStore((state) => state.setCurrentExam);
  
  const [isGenerating, setIsGenerating] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const [content, setContent] = useState("");
  const [examTitle, setExamTitle] = useState("");
  const [gradeLevel, setGradeLevel] = useState("الصف الرابع الابتدائي");
  const [subject, setSubject] = useState("");
  const [examType, setExamType] = useState("كويز قصير");
  const [difficulty, setDifficulty] = useState("متوازن (ينصح به)");
  const [questionCount, setQuestionCount] = useState(10);
  const [selectedTypes, setSelectedTypes] = useState<string[]>(['اختيار من متعدد', 'صح / خطأ']);

  const handleTypeToggle = (type: string) => {
    setSelectedTypes(prev => 
      prev.includes(type) ? prev.filter(t => t !== type) : [...prev, type]
    );
  };

  const handleGenerate = async () => {
    if (!content.trim() || !subject.trim() || selectedTypes.length === 0) {
      setErrorMsg("الرجاء إدخال المحتوى التعليمي، المادة، واختيار نوع واحد على الأقل من الأسئلة.");
      return;
    }

    setIsGenerating(true);
    setErrorMsg("");

    try {
      const response = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          content,
          settings: {
            title: examTitle || "اختبار بدون عنوان",
            gradeLevel,
            subject,
            examType,
            difficulty,
            questionCount,
            questionTypes: selectedTypes
          }
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "حدث خطأ أثناء توليد الاختبار");
      }

      // Save to Zustand store
      setCurrentExam({
        ...data,
        title: examTitle || "اختبار بدون عنوان"
      });

      // Redirect to drafted exam
      router.push("/exam/draft");
      
    } catch (err: any) {
      console.error(err);
      setErrorMsg(err.message);
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <AppLayout>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900">هندسة تقييم جديد</h1>
        <p className="mt-1 text-slate-500 font-medium">أدخل المحتوى التعليمي ليقوم المحرك الذكي بتحليله تربوياً وبناء تقييم متوازن وموثوق</p>
      </div>

      {errorMsg && (
        <div className="mb-6 p-4 rounded-xl bg-red-50 text-red-700 flex items-center gap-3 border border-red-200">
          <AlertCircle className="h-5 w-5" />
          {errorMsg}
        </div>
      )}

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        {/* Content Section */}
        <div className="xl:col-span-2 space-y-6">
          <Card className="border-slate-100 shadow-sm">
            <CardHeader className="border-b border-slate-50 bg-slate-50/50">
              <CardTitle className="flex items-center gap-2 text-lg">
                <FileText className="h-5 w-5 text-primary-600" />
                المحتوى التعليمي
              </CardTitle>
              <CardDescription>
                أدخل نص الدرس أو قم برفع ملف ليتم استخراج الأسئلة منه
              </CardDescription>
            </CardHeader>
            <CardContent className="p-6">
              <div className="mb-4">
                <label className="mb-2 block text-sm font-medium text-slate-700">عنوان الاختبار</label>
                <Input 
                  value={examTitle}
                  onChange={(e) => setExamTitle(e.target.value)}
                  placeholder="مثال: اختبار الوحدة الثالثة - دورة الماء في الطبيعة" 
                />
              </div>
              
              <div className="mb-4">
                <label className="mb-2 block text-sm font-medium text-slate-700">نص الدرس</label>
                <Textarea 
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  placeholder="الصق محتوى الدرس هنا..." 
                  className="min-h-[300px] resize-y text-base leading-relaxed"
                />
              </div>

              <div className="rounded-xl border-2 border-dashed border-slate-200 bg-slate-50 p-6 text-center transition hover:bg-slate-100 cursor-pointer">
                <UploadCloud className="mx-auto mb-2 h-8 w-8 text-slate-400" />
                <p className="text-sm font-medium text-slate-700">رفع ملف PDF أو Word</p>
                <p className="text-xs text-slate-500 mt-1">الحد الأقصى 5 ميجابايت (سيتوفر قريباً)</p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Settings Section */}
        <div className="space-y-6">
          <Card className="border-slate-100 shadow-sm">
            <CardHeader className="border-b border-slate-50 bg-slate-50/50">
              <CardTitle className="flex items-center gap-2 text-lg">
                <Settings2 className="h-5 w-5 text-primary-600" />
                إعدادات التقييم
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6 space-y-4">
              <div>
                <label className="mb-1 block text-sm font-medium text-slate-700">الصف الدراسي</label>
                <Select value={gradeLevel} onChange={(e) => setGradeLevel(e.target.value)}>
                  <option>الصف الرابع الابتدائي</option>
                  <option>الصف الخامس الابتدائي</option>
                  <option>الصف الأول المتوسط</option>
                  <option>الصف الأول الثانوي</option>
                </Select>
              </div>

              <div>
                <label className="mb-1 block text-sm font-medium text-slate-700">المادة</label>
                <Input 
                  value={subject} 
                  onChange={(e) => setSubject(e.target.value)} 
                  placeholder="مثال: العلوم، الرياضيات، اللغة العربية" 
                />
              </div>

              <div>
                <label className="mb-1 block text-sm font-medium text-slate-700">نوع الاختبار</label>
                <Select value={examType} onChange={(e) => setExamType(e.target.value)}>
                  <option>كويز قصير</option>
                  <option>ورقة عمل</option>
                  <option>اختبار شهري</option>
                  <option>اختبار نهائي</option>
                  <option>اختبار تشخيصي</option>
                </Select>
              </div>

              <div>
                <label className="mb-1 block text-sm font-medium text-slate-700">مستوى الصعوبة</label>
                <Select value={difficulty} onChange={(e) => setDifficulty(e.target.value)}>
                  <option>متوازن (ينصح به)</option>
                  <option>سهل</option>
                  <option>متوسط</option>
                  <option>صعب</option>
                </Select>
              </div>

              <div>
                <label className="mb-1 block text-sm font-medium text-slate-700">عدد الأسئلة الإجمالي</label>
                <Input 
                  type="number" 
                  value={questionCount} 
                  onChange={(e) => setQuestionCount(parseInt(e.target.value) || 10)} 
                  min={1} 
                  max={50} 
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">أنواع الأسئلة المطلوبة</label>
                <div className="space-y-2">
                  {['اختيار من متعدد', 'صح / خطأ', 'أكمل الفراغ', 'أسئلة مقالية قصيرة'].map(type => (
                    <label key={type} className="flex items-center gap-2">
                      <input 
                        type="checkbox" 
                        checked={selectedTypes.includes(type)}
                        onChange={() => handleTypeToggle(type)}
                        className="rounded border-slate-300 text-primary-600 focus:ring-primary-500" 
                      />
                      <span className="text-sm text-slate-700">{type}</span>
                    </label>
                  ))}
                </div>
              </div>

            </CardContent>
          </Card>

          <Button 
            size="lg" 
            className="w-full h-14 text-lg font-bold gap-2 shadow-lg shadow-indigo-500/30 bg-indigo-600 hover:bg-indigo-700 text-white transition-all"
            onClick={handleGenerate}
            disabled={isGenerating}
          >
            <Sparkles className="h-5 w-5" />
            هندسة وبناء التقييم الذكي
          </Button>
        </div>
      </div>

      {/* Loading Overlay */}
      {isGenerating && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 backdrop-blur-sm transition-all duration-300">
          <div className="w-full max-w-md bg-white rounded-3xl p-8 shadow-2xl animate-in zoom-in-95 fade-in duration-300">
            <div className="flex flex-col items-center justify-center text-center">
              <div className="mb-6 relative flex h-20 w-20 items-center justify-center rounded-2xl bg-indigo-50">
                <div className="absolute inset-0 rounded-2xl border-4 border-indigo-200 border-t-indigo-600 animate-spin"></div>
                <BrainCircuit className="h-8 w-8 text-indigo-600 animate-pulse" />
              </div>
              <h3 className="text-2xl font-bold text-slate-800 mb-2 tracking-tight">الذكاء الاصطناعي يعمل الآن</h3>
              <p className="text-sm text-slate-500 font-medium mb-8">يتم بناء المخطط وتحليل المفاهيم التعليمية بدقة</p>
              
              <div className="w-full space-y-4">
                <div className="flex items-center gap-3 text-sm font-semibold text-emerald-600">
                  <CheckCircle2 className="h-5 w-5" />
                  <span>تحليل الدرس واستخراج الأهداف... (اكتمل)</span>
                </div>
                <div className="flex items-center gap-3 text-sm font-semibold text-indigo-600">
                  <Loader2 className="h-5 w-5 animate-spin" />
                  <span>بناء مصفوفة المهارات ونسب بلوم...</span>
                </div>
                <div className="flex items-center gap-3 text-sm font-semibold text-slate-400">
                  <span className="h-5 w-5 border-2 border-slate-200 rounded-full flex-shrink-0"></span>
                  <span>هندسة الأسئلة التعليمية وتجنب التكرار...</span>
                </div>
                <div className="flex items-center gap-3 text-sm font-semibold text-slate-400">
                  <span className="h-5 w-5 border-2 border-slate-200 rounded-full flex-shrink-0"></span>
                  <span>مراجعة جودة القياس (AI Validation)...</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </AppLayout>
  );
}
