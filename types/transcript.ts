export interface Subject {
  code: string;
  name: string;
  grade: string;
  points: number;
  credits: number;
  creditPoints: number;
}

export interface Semester {
  semesterNumber: number;
  subjects: Subject[];
  totalCredits: number;
  totalCreditPoints: number;
  sgpa: number;
  ygpa?: string;
  dgpa?: string;
  result: string;
  year: string;
}

export interface StudentInfo {
  name: string;
  rollNo: string;
  course: string;
  regNo: string;
}

export interface TranscriptData {
  studentInfo: StudentInfo;
  semesters: Semester[];
}

export const gradePoints: { [key: string]: number } = {
  'O': 10,
  'E': 9,
  'A': 8,
  'B': 7,
  'C': 6,
  'D': 5,
  'F': 0,
  'P': 0
};
