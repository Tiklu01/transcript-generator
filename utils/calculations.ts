import { Subject, Semester, gradePoints } from '@/types/transcript';

export const calculateCreditPoints = (credits: number, points: number): number => {
  return credits * points;
};

export const calculateSGPA = (totalCreditPoints: number, totalCredits: number): number => {
  if (totalCredits === 0) return 0;
  return parseFloat((totalCreditPoints / totalCredits).toFixed(2));
};

export const calculateYGPA = (semesters: Semester[], yearEndSemester: number): number => {
  const startSemester = yearEndSemester === 2 ? 1 : yearEndSemester === 4 ? 3 : yearEndSemester === 6 ? 5 : 7;
  const relevantSemesters = semesters.filter(
    s => s.semesterNumber >= startSemester && s.semesterNumber <= yearEndSemester
  );
  
  const totalCredits = relevantSemesters.reduce((sum, sem) => sum + sem.totalCredits, 0);
  const totalCreditPoints = relevantSemesters.reduce((sum, sem) => sum + sem.totalCreditPoints, 0);
  
  return calculateSGPA(totalCreditPoints, totalCredits);
};

export const getPointsFromGrade = (grade: string): number => {
  return gradePoints[grade.toUpperCase()] || 0;
};

export const createEmptySubject = (): Subject => ({
  code: '',
  name: '',
  grade: 'A',
  points: 8,
  credits: 3.0,
  creditPoints: 24.0
});

export const createEmptySemester = (semesterNumber: number): Semester => ({
  semesterNumber,
  subjects: [createEmptySubject()],
  totalCredits: 0,
  totalCreditPoints: 0,
  sgpa: 0,
  result: '',
  year: new Date().getFullYear().toString()
});

export const calculateSemesterTotals = (subjects: Subject[]): { totalCredits: number; totalCreditPoints: number } => {
  const totalCredits = subjects.reduce((sum, subject) => sum + subject.credits, 0);
  const totalCreditPoints = subjects.reduce((sum, subject) => sum + subject.creditPoints, 0);
  return { totalCredits, totalCreditPoints };
};
