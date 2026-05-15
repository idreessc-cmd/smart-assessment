"use client"
import { useState, useEffect } from "react";
import { Edit2, RefreshCw, Trash2, Save, CheckCircle2, GripVertical, Copy, ChevronDown, ChevronUp, BrainCircuit, ShieldAlert, Target, Lightbulb, AlertTriangle, Activity } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useExamStore, Question } from "@/store/examStore";

interface QuestionCardProps {
  question: Question;
  index: number;
}

const getConfidenceColor = (score: number) => {
  if (score >= 90) return "bg-emerald-100 text-emerald-800 border-emerald-200";
  if (score >= 75) return "bg-amber-100 text-amber-800 border-amber-200";
  return "bg-rose-100 text-rose-800 border-rose-200";
};

export function QuestionCard({ question, index }: QuestionCardProps) {
  const { updateQuestion, deleteQuestion, duplicateQuestion } = useExamStore();
  const [isEditing, setIsEditing] = useState(false);
  const [showAnalysis, setShowAnalysis] = useState(false);
  const [localText, setLocalText] = useState(question.text);

  useEffect(() => {
    setLocalText(question.text);
  }, [question.text]);

  const handleSave = () => {
    updateQuestion(index, { text: localText });
    setIsEditing(false);
  };

  const analysis = question.analysis;
  const conf = analysis?.confidence;

  return (
    <Card className="border-slate-200 overflow-hidden transition-all hover:border-slate-300 relative group bg-white shadow-sm hover:shadow-md print:border-none print:shadow-none print:mb-4">
      
      {/* Header Panel */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 bg-slate-50/80 px-4 py-3 print:bg-transparent print:border-none print:p-0 print:mb-2">
        <div className="flex items-center gap-3">
          <div className="cursor-grab text-slate-400 hover:text-slate-600 active:cursor-grabbing hidden sm:block">
            <GripVertical className="h-5 w-5" />
          </div>
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-slate-200 text-sm font-bold text-slate-700">
            {index + 1}
          </span>
          <div className="flex flex-wrap items-center gap-2 text-xs print:hidden">
            <span className="rounded-md bg-slate-100 px-2 py-1 font-semibold text-slate-700 border border-slate-200">
              {question.type}
            </span>
            <span className={cn(
              "rounded-md px-2 py-1 font-semibold border flex items-center gap-1",
              analysis?.difficultyLevel === "سهل" ? "bg-emerald-50 text-emerald-700 border-emerald-200" :
              analysis?.difficultyLevel === "متوسط" ? "bg-amber-50 text-amber-700 border-amber-200" :
              "bg-rose-50 text-rose-700 border-rose-200"
            )}>
              <Activity className="h-3 w-3" />
              {analysis?.difficultyLevel || "متوسط"}
            </span>
            <span className="rounded-md bg-indigo-50 px-2 py-1 font-semibold text-indigo-700 border border-indigo-200 flex items-center gap-1">
              <BrainCircuit className="h-3 w-3" />
              {analysis?.bloomLevel || "غير محدد"}
            </span>
            
            {conf?.quality && (
              <span className={cn("flex items-center gap-1 rounded-md px-2 py-1 font-semibold border", getConfidenceColor(conf.quality))}>
                <Target className="h-3 w-3" />
                جودة: {conf.quality}%
              </span>
            )}
          </div>
        </div>

        <div className="flex items-center gap-1 opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity print:hidden">
          {isEditing ? (
            <Button variant="ghost" size="sm" className="h-8 text-emerald-600 hover:text-emerald-700 hover:bg-emerald-50" onClick={handleSave}>
              <Save className="mr-1 h-4 w-4" /> حفظ
            </Button>
          ) : (
            <Button variant="ghost" size="icon" className="h-8 w-8 text-slate-500 hover:text-slate-900 hover:bg-slate-100" onClick={() => setIsEditing(true)}>
              <Edit2 className="h-4 w-4" />
            </Button>
          )}
          
          <Button variant="ghost" size="icon" className="h-8 w-8 text-slate-500 hover:text-indigo-600 hover:bg-indigo-50" onClick={() => duplicateQuestion(index)}>
            <Copy className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="icon" className="h-8 w-8 text-slate-500 hover:text-amber-600 hover:bg-amber-50">
            <RefreshCw className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="icon" className="h-8 w-8 text-slate-500 hover:text-rose-600 hover:bg-rose-50" onClick={() => deleteQuestion(index)}>
            <Trash2 className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Content Panel */}
      <div className="p-5">
        {isEditing ? (
          <textarea 
            className="w-full rounded-lg border border-slate-300 bg-white p-3 text-lg font-semibold focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 resize-y min-h-[100px]"
            value={localText}
            onChange={(e) => setLocalText(e.target.value)}
          />
        ) : (
          <p className="mb-5 text-lg font-semibold text-slate-800 leading-relaxed font-serif">
            {question.text}
          </p>
        )}

        {/* Options for MCQ */}
        {question.type.includes("اختيار") && question.options && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-2">
            {question.options.map((opt: string, idx: number) => (
              <div 
                key={idx} 
                className={cn(
                  "flex items-center gap-3 rounded-xl border p-3 transition-colors",
                  opt === question.correctAnswer ? "border-emerald-300 bg-emerald-50/50 shadow-sm" : "border-slate-200 bg-white hover:border-slate-300"
                )}
              >
                <div className={cn(
                  "flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border text-sm font-bold shadow-sm",
                  opt === question.correctAnswer ? "border-emerald-500 bg-emerald-500 text-white" : "border-slate-200 bg-slate-50 text-slate-600"
                )}>
                  {String.fromCharCode(65 + idx)}
                </div>
                <span className={cn("text-sm font-medium", opt === question.correctAnswer ? "text-emerald-900" : "text-slate-700")}>
                  {opt}
                </span>
                {opt === question.correctAnswer && (
                  <CheckCircle2 className="mr-auto h-5 w-5 text-emerald-500" />
                )}
              </div>
            ))}
          </div>
        )}

        {/* True/False Options */}
        {question.type.includes("صح") && (
          <div className="flex gap-4 mb-2">
            <div className={cn("flex-1 rounded-xl border p-3 text-center font-bold text-lg shadow-sm transition-colors", question.correctAnswer === "صح" ? "border-emerald-300 bg-emerald-50 text-emerald-800" : "border-slate-200 bg-white text-slate-500")}>
              صح
            </div>
            <div className={cn("flex-1 rounded-xl border p-3 text-center font-bold text-lg shadow-sm transition-colors", question.correctAnswer === "خطأ" ? "border-emerald-300 bg-emerald-50 text-emerald-800" : "border-slate-200 bg-white text-slate-500")}>
              خطأ
            </div>
          </div>
        )}

        {/* Essay Rubric */}
        {question.essayRubric && question.essayRubric.length > 0 && (
          <div className="mt-4 rounded-xl border border-indigo-100 bg-indigo-50/30 p-4 print:hidden">
            <h5 className="mb-3 text-sm font-bold text-indigo-900 flex items-center gap-2">
              <ShieldAlert className="h-4 w-4 text-indigo-600" />
              دليل التصحيح (Rubric)
            </h5>
            <div className="space-y-2">
              {question.essayRubric.map((r, i) => (
                <div key={i} className="flex justify-between items-start text-sm border-b border-indigo-100/50 pb-2 last:border-0 last:pb-0">
                  <div className="flex flex-col gap-1">
                    <span className="font-semibold text-indigo-800">{r.criterion}</span>
                    <span className="text-indigo-600/80 text-xs">{r.description}</span>
                  </div>
                  <span className="font-bold text-indigo-700 bg-indigo-100 px-2 py-1 rounded-md">{r.points} نقاط</span>
                </div>
              ))}
            </div>
            {question.essayExpectedElements && (
              <div className="mt-3 pt-3 border-t border-indigo-100/50 text-xs text-indigo-800">
                <strong>عناصر متوقعة: </strong> {question.essayExpectedElements.join("، ")}
              </div>
            )}
          </div>
        )}

        {/* Essay Print Blank Space (Only visible during print) */}
        {question.type.includes("مقال") && (
          <div className="hidden print:block w-full h-32 mt-4 border border-dashed border-slate-300 rounded-lg"></div>
        )}

        {/* Analysis Toggle Button */}
        {analysis && (
          <div className="mt-5 pt-3 print:hidden">
            <button 
              onClick={() => setShowAnalysis(!showAnalysis)}
              className="flex items-center gap-2 text-xs font-semibold text-slate-500 hover:text-indigo-600 transition-colors w-full justify-center py-2 bg-slate-50 rounded-lg border border-slate-200 border-dashed hover:border-indigo-300"
            >
              <Lightbulb className="h-4 w-4" />
              {showAnalysis ? "إخفاء التحليل التربوي المعمق" : "التحليل التربوي الاستشاري للسؤال"}
              {showAnalysis ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
            </button>
            
            {/* Analysis Expanded Content */}
            {showAnalysis && (
              <div className="mt-3 rounded-xl bg-slate-50 border border-slate-200 p-5 text-sm animate-in fade-in slide-in-from-top-2">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {/* Column 1: Core Pedagogy */}
                  <div className="space-y-4">
                    <div>
                      <span className="flex items-center gap-1.5 text-xs font-bold text-slate-500 mb-1.5 uppercase tracking-wider"><Target className="h-3 w-3"/> الهدف والمهارة</span>
                      <p className="text-slate-800 font-medium">{analysis.objective}</p>
                      <p className="text-slate-600 text-xs mt-1 bg-white inline-block px-2 py-1 rounded border border-slate-100">مهارة: {analysis.measuredSkill}</p>
                    </div>
                    <div>
                      <span className="block text-xs font-bold text-slate-500 mb-1.5 uppercase tracking-wider">المبرر الهندسي للسؤال</span>
                      <p className="text-slate-700 bg-white p-3 rounded-lg border border-slate-100 leading-relaxed text-xs">{analysis.rationale}</p>
                    </div>
                    {analysis.optionsRationale && (
                      <div>
                        <span className="block text-xs font-bold text-slate-500 mb-1.5 uppercase tracking-wider">منطقية المشتتات (الخيارات الخاطئة)</span>
                        <p className="text-slate-700 bg-white p-3 rounded-lg border border-slate-100 text-xs italic">{analysis.optionsRationale}</p>
                      </div>
                    )}
                  </div>
                  
                  {/* Column 2: Metrics & Validation */}
                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-3">
                      <div className="bg-white p-3 rounded-lg border border-slate-100">
                        <span className="block text-xs font-bold text-slate-400 mb-1">تعليل مستوى بلوم</span>
                        <p className="text-slate-700 text-xs font-medium">{analysis.bloomRationale}</p>
                      </div>
                      <div className="bg-white p-3 rounded-lg border border-slate-100">
                        <span className="block text-xs font-bold text-slate-400 mb-1">تعليل الصعوبة الحقيقية</span>
                        <p className="text-slate-700 text-xs font-medium">{analysis.difficultyRationale}</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center justify-between bg-white p-3 rounded-lg border border-slate-100">
                       <span className="text-xs font-bold text-slate-500">احتمالية الغموض / اللبس:</span>
                       <span className={cn("text-xs font-bold px-2 py-1 rounded", 
                         analysis.ambiguityProbability.includes("ضعيف") ? "bg-emerald-50 text-emerald-700" : 
                         analysis.ambiguityProbability.includes("عالي") ? "bg-rose-50 text-rose-700" : "bg-amber-50 text-amber-700"
                       )}>{analysis.ambiguityProbability}</span>
                    </div>

                    <div className="grid grid-cols-2 gap-3 text-xs">
                       <div className="bg-emerald-50 border border-emerald-100 p-2 rounded text-emerald-800">
                         <strong>نقاط القوة:</strong> {analysis.strengths}
                       </div>
                       <div className="bg-amber-50 border border-amber-100 p-2 rounded text-amber-800">
                         <strong>تحتاج انتباه:</strong> {analysis.weaknesses}
                       </div>
                    </div>

                    {/* Confidence Scores Panel */}
                    {conf && (
                      <div className="pt-2 border-t border-slate-200">
                        <span className="block text-[10px] font-bold text-slate-400 mb-2 uppercase tracking-wider">مؤشرات الثقة للذكاء الاصطناعي (AI Confidence)</span>
                        <div className="flex gap-2 justify-between">
                          <div className={cn("flex-1 text-center py-1 rounded border text-[10px] font-bold", getConfidenceColor(conf.bloom))}>
                            بلوم: {conf.bloom}%
                          </div>
                          <div className={cn("flex-1 text-center py-1 rounded border text-[10px] font-bold", getConfidenceColor(conf.difficulty))}>
                            الصعوبة: {conf.difficulty}%
                          </div>
                          <div className={cn("flex-1 text-center py-1 rounded border text-[10px] font-bold", getConfidenceColor(conf.unambiguity))}>
                            الوضوح: {conf.unambiguity}%
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </Card>
  );
}
