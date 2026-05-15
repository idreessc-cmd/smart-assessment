"use client"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useExamStore } from "@/store/examStore";
import { Target, Layers, ArrowUpRight, BarChart3, AlertCircle } from "lucide-react";

export function SkillMatrix() {
  const currentExam = useExamStore((state) => state.currentExam);

  if (!currentExam || !currentExam.metadata || !currentExam.metadata.skillMatrix) return null;

  const { skillMatrix, missingSkills, actionableRecommendations } = currentExam.metadata;

  return (
    <div className="space-y-6 mt-6">
      <Card className="border-slate-200 shadow-sm">
        <CardHeader className="border-b border-slate-100 bg-slate-50/50 p-4">
          <CardTitle className="text-base flex items-center gap-2">
            <BarChart3 className="h-5 w-5 text-indigo-600" />
            مصفوفة المهارات (Skill Matrix)
          </CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-right">
              <thead className="bg-slate-50 text-xs text-slate-500 uppercase border-b border-slate-200">
                <tr>
                  <th className="px-4 py-3 font-semibold">المهارة المستهدفة</th>
                  <th className="px-4 py-3 font-semibold">نسبة القياس</th>
                  <th className="px-4 py-3 font-semibold">عدد الأسئلة</th>
                  <th className="px-4 py-3 font-semibold">العمق المعرفي</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {skillMatrix.map((skill, idx) => (
                  <tr key={idx} className="hover:bg-slate-50/50 transition-colors">
                    <td className="px-4 py-3 font-medium text-slate-800">{skill.skill}</td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <div className="h-1.5 w-16 bg-slate-100 rounded-full overflow-hidden">
                          <div className="h-full bg-indigo-500 rounded-full" style={{ width: `${skill.measurementPercentage}%` }}></div>
                        </div>
                        <span className="text-xs text-slate-500">{skill.measurementPercentage}%</span>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-slate-600">{skill.questionCount}</td>
                    <td className="px-4 py-3">
                      <span className="px-2 py-1 bg-slate-100 text-slate-600 rounded text-xs border border-slate-200">
                        {skill.cognitiveDepth}
                      </span>
                    </td>
                  </tr>
                ))}
                {missingSkills?.map((skill, idx) => (
                  <tr key={`missing-${idx}`} className="bg-rose-50/30">
                    <td className="px-4 py-3 font-medium text-rose-700">{skill}</td>
                    <td className="px-4 py-3">
                      <span className="text-xs text-rose-500">غير مقاسة (0%)</span>
                    </td>
                    <td className="px-4 py-3 text-rose-600">0</td>
                    <td className="px-4 py-3">
                      <span className="text-xs text-rose-500">مفقودة</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Actionable Recommendations */}
      {actionableRecommendations && actionableRecommendations.length > 0 && (
        <Card className="border-indigo-200 shadow-sm bg-gradient-to-br from-indigo-50/50 to-white">
          <CardHeader className="p-4 pb-0">
            <CardTitle className="text-sm font-bold text-indigo-900 flex items-center gap-2">
              <LightbulbIcon className="h-4 w-4 text-indigo-600" />
              توصيات استشارية ذكية (Actionable Recommendations)
            </CardTitle>
          </CardHeader>
          <CardContent className="p-4">
            <div className="space-y-3">
              {actionableRecommendations.map((rec, idx) => (
                <div key={idx} className="flex gap-3 items-start bg-white p-3 rounded-lg border border-indigo-100 shadow-sm">
                  <div className={`mt-0.5 p-1 rounded-md shrink-0 ${
                    rec.type === 'add' ? 'bg-emerald-100 text-emerald-700' :
                    rec.type === 'remove' ? 'bg-rose-100 text-rose-700' :
                    rec.type === 'modify' ? 'bg-amber-100 text-amber-700' :
                    'bg-blue-100 text-blue-700'
                  }`}>
                    {rec.type === 'add' ? <ArrowUpRight className="h-3 w-3" /> :
                     rec.type === 'alert' ? <AlertCircle className="h-3 w-3" /> :
                     <Target className="h-3 w-3" />}
                  </div>
                  <div>
                    <p className="text-sm font-medium text-slate-800">{rec.message}</p>
                    {rec.targetSkill && (
                      <span className="inline-block mt-1 text-[10px] uppercase tracking-wider font-bold text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded border border-indigo-100">
                        مستهدف: {rec.targetSkill}
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}

function LightbulbIcon(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1.3.5 2.6 1.5 3.5.8.8 1.3 1.5 1.5 2.5" />
      <path d="M9 18h6" />
      <path d="M10 22h4" />
    </svg>
  )
}
