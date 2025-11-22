'use client';

import { useState } from 'react';
import TranscriptForm from '@/components/TranscriptForm';
import TranscriptPreview from '@/components/TranscriptPreview';
import { StudentInfo, Semester, TranscriptData } from '@/types/transcript';
import { createEmptySemester } from '@/utils/calculations';

export default function Home() {
  const [studentInfo, setStudentInfo] = useState<StudentInfo>({
    name: '',
    rollNo: '',
    course: '',
    regNo: ''
  });

  const [semesters, setSemesters] = useState<Semester[]>([
    createEmptySemester(1),
    createEmptySemester(2)
  ]);

  const [showPreview, setShowPreview] = useState(false);

  const transcriptData: TranscriptData = {
    studentInfo,
    semesters
  };

  return (
    <div className="min-h-screen bg-gray-100 py-8">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2 font-serif">
            Guru Nanak Institute of Technology
          </h1>
          <h2 className="text-2xl font-semibold text-gray-700 mb-2 font-serif">
            Transcript Generator
          </h2>
          <p className="text-gray-600">
            Generate professional academic transcripts 
          </p>
        </div>

        {/* Toggle View Buttons */}
        <div className="flex justify-center gap-4 mb-8">
          <button
            onClick={() => setShowPreview(false)}
            className={`px-6 py-3 rounded font-semibold transition-colors ${
              !showPreview
                ? 'bg-blue-600 text-white'
                : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
            }`}
          >
            📝 Edit Form
          </button>
          <button
            onClick={() => setShowPreview(true)}
            className={`px-6 py-3 rounded font-semibold transition-colors ${
              showPreview
                ? 'bg-blue-600 text-white'
                : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
            }`}
          >
            👁️ Preview Transcript
          </button>
        </div>

        {/* Content */}
        {!showPreview ? (
          <TranscriptForm
            studentInfo={studentInfo}
            semesters={semesters}
            onStudentInfoChange={setStudentInfo}
            onSemestersChange={setSemesters}
          />
        ) : (
          <TranscriptPreview data={transcriptData} />
        )}

        {/* Quick Info */}
        {!showPreview && (
          <div className="mt-8 p-6 bg-blue-50 border border-blue-200 rounded-lg">
            <h3 className="text-lg font-semibold text-blue-900 mb-2">
              💡 Quick Guide
            </h3>
            <ul className="list-disc list-inside text-blue-800 space-y-1">
              <li>Fill in all student information and semester details manually</li>
              <li>Enter grades, points, credits, and credit points for each subject</li>
              <li>Manually enter total credits, total credit points, SGPA, and YGPA for each semester</li>
              <li>Use the &quot;Preview Transcript&quot; button to see the formatted output</li>
              <li>Click &quot;Print / Save as PDF&quot; in preview mode to save or print the transcript</li>
            </ul>
          </div>
        )}

        <div className="mt-12 text-center text-gray-500 text-sm pb-4">
          Made by{' '}
          <a
            href="https://nanda-pfp.vercel.app"
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-600 hover:underline font-medium"
          >
            Nanda Lal Das
          </a>
        </div>
      </div>
    </div>
  );
}
