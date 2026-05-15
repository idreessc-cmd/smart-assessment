import { collection, addDoc, getDocs, query, where, doc, getDoc, updateDoc, deleteDoc, orderBy } from "firebase/firestore";
import { db } from "./firebase";
import { Exam } from "@/store/examStore";

const EXAMS_COLLECTION = "exams";

export const saveExam = async (userId: string, exam: Omit<Exam, 'id'>) => {
  try {
    // Firebase throws errors if any field is strictly 'undefined'. 
    // JSON parse/stringify is a quick way to strip all undefined fields.
    const sanitizedExam = JSON.parse(JSON.stringify(exam));
    
    const docRef = await addDoc(collection(db, EXAMS_COLLECTION), {
      ...sanitizedExam,
      userId,
      createdAt: new Date().toISOString()
    });
    return docRef.id;
  } catch (error) {
    console.error("Error saving exam: ", error);
    throw error;
  }
};

// Get all exams for a user
export const getUserExams = async (userId: string) => {
  try {
    const q = query(
      collection(db, EXAMS_COLLECTION), 
      where("userId", "==", userId),
      orderBy("createdAt", "desc")
    );
    const querySnapshot = await getDocs(q);
    const exams: Exam[] = [];
    querySnapshot.forEach((doc) => {
      exams.push({ id: doc.id, ...doc.data() } as Exam);
    });
    return exams;
  } catch (error) {
    console.error("Error fetching exams: ", error);
    throw error;
  }
};

// Get a single exam
export const getExamById = async (examId: string) => {
  try {
    const docRef = doc(db, EXAMS_COLLECTION, examId);
    const docSnap = await getDoc(docRef);
    if (docSnap.exists()) {
      return { id: docSnap.id, ...docSnap.data() } as Exam;
    }
    return null;
  } catch (error) {
    console.error("Error fetching exam: ", error);
    throw error;
  }
};

// Update an exam
export const updateExamInDb = async (examId: string, updates: Partial<Exam>) => {
  try {
    const docRef = doc(db, EXAMS_COLLECTION, examId);
    await updateDoc(docRef, updates as any);
  } catch (error) {
    console.error("Error updating exam: ", error);
    throw error;
  }
};
