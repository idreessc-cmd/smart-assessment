import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface ConfidenceScores {
  bloom: number;
  difficulty: number;
  quality: number;
  unambiguity: number;
}

export interface EducationalAnalysis {
  objective: string;
  measuredSkill: string;
  rationale: string;
  bloomLevel: string;
  bloomRationale: string;
  difficultyLevel: string;
  difficultyRationale: string;
  sourceReference: string;
  optionsRationale?: string;
  ambiguityProbability: string;
  strengths: string;
  weaknesses: string;
  confidence: ConfidenceScores;
}

export interface RubricItem {
  criterion: string;
  points: number;
  description: string;
}

export interface Question {
  id: string;
  type: string;
  bloomLevel?: string;
  text: string;
  options?: string[];
  correctAnswer?: string;
  essayExpectedElements?: string[];
  essayRubric?: RubricItem[];
  analysis: EducationalAnalysis;
}

export interface ActionableRecommendation {
  type: 'add' | 'remove' | 'modify' | 'alert';
  message: string;
  targetSkill?: string;
}

export interface SkillMatrixItem {
  skill: string;
  measurementPercentage: number;
  questionCount: number;
  cognitiveDepth: string;
}

export interface AssessmentBlueprint {
  targetObjectives: string[];
  coreConcepts: string[];
  targetedSkills: string[];
  bloomDistributionTarget: Record<string, number>;
  difficultyDistributionTarget: Record<string, number>;
}

export interface ExamMetadata {
  blueprint: AssessmentBlueprint;
  mainConcepts: string[];
  coveredConcepts: string[];
  missingConcepts: string[];
  skillMatrix: SkillMatrixItem[];
  missingSkills: string[];
  actionableRecommendations: ActionableRecommendation[];
  measurementDensity: number; // Replaces 138% coverage bug
  warnings?: string[]; // Kept for backward compatibility
}

export interface ExamSettings {
  title: string;
  gradeLevel: string;
  subject: string;
  examType: string;
  difficulty: string;
  questionCount: number;
  questionTypes: string[];
  curriculumStandard?: string; // Future curriculum mapping
}

export interface Exam {
  id: string;
  title: string;
  settings: ExamSettings;
  metadata: ExamMetadata;
  questions: Question[];
  createdAt: string;
}

interface ExamState {
  currentExam: Exam | null;
  setCurrentExam: (exam: Exam) => void;
  updateQuestion: (index: number, newQuestion: Partial<Question>) => void;
  deleteQuestion: (index: number) => void;
  duplicateQuestion: (index: number) => void;
  reorderQuestions: (startIndex: number, endIndex: number) => void;
}

export const useExamStore = create<ExamState>()(
  persist(
    (set) => ({
      currentExam: null,
      setCurrentExam: (exam) => set({ currentExam: exam }),
      
      updateQuestion: (index, newQuestion) => set((state) => {
        if (!state.currentExam) return state;
        const newQuestions = [...state.currentExam.questions];
        newQuestions[index] = { ...newQuestions[index], ...newQuestion };
        return { currentExam: { ...state.currentExam, questions: newQuestions } };
      }),
      
      deleteQuestion: (index) => set((state) => {
        if (!state.currentExam) return state;
        const newQuestions = state.currentExam.questions.filter((_, i) => i !== index);
        return { currentExam: { ...state.currentExam, questions: newQuestions } };
      }),

      duplicateQuestion: (index) => set((state) => {
        if (!state.currentExam) return state;
        const questionToDuplicate = state.currentExam.questions[index];
        const newQuestions = [...state.currentExam.questions];
        newQuestions.splice(index + 1, 0, { 
          ...questionToDuplicate, 
          id: Date.now().toString(), 
          text: questionToDuplicate.text + " (نسخة)" 
        });
        return { currentExam: { ...state.currentExam, questions: newQuestions } };
      }),

      reorderQuestions: (startIndex, endIndex) => set((state) => {
        if (!state.currentExam) return state;
        const newQuestions = Array.from(state.currentExam.questions);
        const [removed] = newQuestions.splice(startIndex, 1);
        newQuestions.splice(endIndex, 0, removed);
        return { currentExam: { ...state.currentExam, questions: newQuestions } };
      })
    }),
    {
      name: 'assessment-intelligence-storage',
    }
  )
);
