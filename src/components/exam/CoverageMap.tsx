"use client"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, Tooltip, YAxis } from 'recharts';
import { useExamStore } from "@/store/examStore";
import { AlertTriangle, CheckCircle, Info } from "lucide-react";
import { cn } from "@/lib/utils";

export function CoverageMap() {
  const currentExam = useExamStore((state) => state.currentExam);

  if (!currentExam) return null;

  const questions = currentExam.questions || [];
  const metadata = currentExam.metadata;
  
  // Bloom Taxonomy
  const bloomCount: Record<string, number> = {};
  questions.forEach((q) => {
    const bloom = q.analysis?.bloomLevel || 'غير محدد';
    bloomCount[bloom] = (bloomCount[bloom] || 0) + 1;
  });

  const bloomColors: Record<string, string> = {
    'تذكر': '#94a3b8',
    'فهم': '#3b82f6',
    'تطبيق': '#10b981',
    'تحليل': '#f59e0b',
    'تقييم': '#8b5cf6',
    'ابتكار': '#ec4899',
    'غير محدد': '#cbd5e1'
  };

  const bloomData = Object.entries(bloomCount).map(([name, value]) => ({
    name,
    value,
    color: bloomColors[name] || '#64748b'
  }));

  // Cognitive Complexity (Difficulty)
  const difficultyCount: Record<string, number> = {};
  questions.forEach((q) => {
    const diff = q.analysis?.difficultyLevel || 'متوسط';
    difficultyCount[diff] = (difficultyCount[diff] || 0) + 1;
  });

  const difficultyData = [
    { name: 'سهل', value: difficultyCount['سهل'] || 0, fill: '#4ade80' },
    { name: 'متوسط', value: difficultyCount['متوسط'] || 0, fill: '#facc15' },
    { name: 'صعب', value: difficultyCount['صعب'] || 0, fill: '#f87171' },
  ].filter(d => d.value > 0);

  const mainConcepts = metadata?.mainConcepts || [];
  const coveredConcepts = metadata?.coveredConcepts || [];
  const missingConcepts = metadata?.missingConcepts || [];
  
  const measurementDensity = metadata?.measurementDensity ? Math.min(100, Math.max(0, metadata.measurementDensity)) : 0;

  return (
    <div className="space-y-6 sticky top-24">
      {/* Warnings & Alerts */}
      {metadata?.warnings && metadata.warnings.length > 0 && (
        <Card className="border-orange-200 bg-orange-50/50 shadow-sm">
          <CardHeader className="p-4 pb-2">
            <CardTitle className="text-sm font-bold text-orange-800 flex items-center gap-2">
              <AlertTriangle className="h-4 w-4" />
              ملاحظات تربوية
            </CardTitle>
          </CardHeader>
          <CardContent className="p-4 pt-0">
            <ul className="space-y-2">
              {metadata.warnings.map((w, i) => (
                <li key={i} className="text-xs text-orange-700 flex items-start gap-1.5">
                  <span className="block mt-0.5 h-1.5 w-1.5 rounded-full bg-orange-400 shrink-0" />
                  {w}
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      )}

      <Card className="border-slate-200 shadow-sm">
        <CardHeader className="border-b border-slate-100 bg-slate-50/50 p-4">
          <CardTitle className="text-base flex items-center gap-2">
            خريطة التغطية التعليمية
          </CardTitle>
        </CardHeader>
        <CardContent className="p-5 space-y-6">
          
          {/* Content Coverage Heatmap approach */}
          <div>
            <div className="flex justify-between items-end mb-2">
              <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider">كثافة القياس التربوي ({measurementDensity}%)</h4>
            </div>
            <div className="h-3 w-full rounded-full bg-slate-100 overflow-hidden flex">
              <div className="h-full bg-indigo-500 transition-all duration-1000" style={{ width: `${measurementDensity}%` }}></div>
            </div>
            <p className="text-[10px] text-slate-400 mt-1">مؤشر يعكس التركيز المفاهيمي للأسئلة وعدم وجود حشو أو تكرار زائد.</p>
            <div className="mt-3 flex flex-col gap-1">
              {missingConcepts.length > 0 ? (
                <p className="text-xs text-slate-500">
                  <strong className="text-rose-600 font-semibold">مفاهيم مفقودة:</strong> {missingConcepts.join("، ")}
                </p>
              ) : (
                <p className="text-xs text-emerald-600 font-medium flex items-center gap-1">
                  <CheckCircle className="h-3 w-3" /> تم تغطية جميع المفاهيم الأساسية المستخرجة
                </p>
              )}
            </div>
          </div>

          <div className="h-px bg-slate-100 w-full" />

          {/* Bloom Taxonomy */}
          <div>
            <h4 className="mb-3 text-xs font-bold text-slate-500 uppercase tracking-wider">العمق المعرفي (Bloom)</h4>
            <div className="h-40">
              {bloomData.length > 0 ? (
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={bloomData}
                      cx="50%"
                      cy="50%"
                      innerRadius={45}
                      outerRadius={65}
                      paddingAngle={4}
                      dataKey="value"
                    >
                      {bloomData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                  </PieChart>
                </ResponsiveContainer>
              ) : (
                <div className="flex h-full items-center justify-center text-slate-400">لا توجد بيانات</div>
              )}
            </div>
            <div className="flex flex-wrap justify-center gap-2 mt-1">
              {bloomData.map(item => (
                <div key={item.name} className="flex items-center gap-1 text-[10px] font-medium text-slate-600 bg-slate-50 px-1.5 py-0.5 rounded border border-slate-100">
                  <span className="h-2 w-2 rounded-full" style={{ backgroundColor: item.color }}></span>
                  {item.name} ({item.value})
                </div>
              ))}
            </div>
          </div>

          <div className="h-px bg-slate-100 w-full" />

          {/* Difficulty Distribution */}
          <div>
            <h4 className="mb-3 text-xs font-bold text-slate-500 uppercase tracking-wider">التعقيد الذهني (الصعوبة)</h4>
            <div className="h-32">
               {difficultyData.length > 0 ? (
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={difficultyData} layout="vertical" margin={{ top: 0, right: 0, left: 0, bottom: 0 }}>
                      <XAxis type="number" hide />
                      <YAxis dataKey="name" type="category" width={45} tick={{ fontSize: 11, fill: '#64748b' }} axisLine={false} tickLine={false} />
                      <Tooltip cursor={{ fill: '#f8fafc' }} contentStyle={{ borderRadius: '8px', fontSize: '12px' }} />
                      <Bar dataKey="value" radius={[0, 4, 4, 0]} barSize={16}>
                        {difficultyData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.fill} />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
               ) : (
                 <div className="flex h-full items-center justify-center text-slate-400">لا توجد بيانات</div>
               )}
            </div>
          </div>

        </CardContent>
      </Card>
    </div>
  );
}
