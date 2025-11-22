'use client';

import { Subject, Semester, StudentInfo } from '@/types/transcript';
import { createEmptySubject } from '@/utils/calculations';

interface TranscriptFormProps {
  studentInfo: StudentInfo;
  semesters: Semester[];
  onStudentInfoChange: (info: StudentInfo) => void;
  onSemestersChange: (semesters: Semester[]) => void;
}

export default function TranscriptForm({ 
  studentInfo, 
  semesters, 
  onStudentInfoChange, 
  onSemestersChange 
}: TranscriptFormProps) {
  
  const handleStudentInfoChange = (field: keyof StudentInfo, value: string) => {
    onStudentInfoChange({ ...studentInfo, [field]: value });
  };

  const handleSubjectChange = (semIndex: number, subIndex: number, field: keyof Subject, value: string | number) => {
    const newSemesters = [...semesters];
    const subject = { ...newSemesters[semIndex].subjects[subIndex] };
    
    if (field === 'grade') {
      subject.grade = value as string;
    } else if (field === 'credits') {
      subject.credits = parseFloat(value as string) || 0;
    } else if (field === 'points') {
      subject.points = parseFloat(value as string) || 0;
    } else if (field === 'creditPoints') {
      subject.creditPoints = parseFloat(value as string) || 0;
    } else if (field === 'code' || field === 'name') {
      subject[field] = value as string;
    }
    
    newSemesters[semIndex].subjects[subIndex] = subject;
    onSemestersChange(newSemesters);
  };

  const handleSemesterInfoChange = (semIndex: number, field: 'result' | 'year' | 'totalCredits' | 'totalCreditPoints' | 'sgpa' | 'ygpa' | 'dgpa', value: string) => {
    const newSemesters = [...semesters];
    if (field === 'totalCredits' || field === 'totalCreditPoints' || field === 'sgpa') {
      newSemesters[semIndex][field] = parseFloat(value) || 0;
    } else {
      newSemesters[semIndex][field] = value;
    }
    onSemestersChange(newSemesters);
  };

  const addSubject = (semIndex: number) => {
    const newSemesters = [...semesters];
    newSemesters[semIndex].subjects.push(createEmptySubject());
    onSemestersChange(newSemesters);
  };

  const removeSubject = (semIndex: number, subIndex: number) => {
    const newSemesters = [...semesters];
    if (newSemesters[semIndex].subjects.length > 1) {
      newSemesters[semIndex].subjects.splice(subIndex, 1);
      onSemestersChange(newSemesters);
    }
  };

  const addSemester = () => {
    const newSemesterNumber = semesters.length + 1;
    const newSemesters = [...semesters, {
      semesterNumber: newSemesterNumber,
      subjects: [createEmptySubject()],
      totalCredits: 0,
      totalCreditPoints: 0,
      sgpa: 0,
      result: '',
      year: new Date().getFullYear().toString()
    }];
    onSemestersChange(newSemesters);
  };

  const removeSemester = (semIndex: number) => {
    if (semesters.length > 1) {
      const newSemesters = semesters.filter((_, i) => i !== semIndex);
      // Renumber semesters
      newSemesters.forEach((sem, idx) => {
        sem.semesterNumber = idx + 1;
      });
      onSemestersChange(newSemesters);
    }
  };

  return (
    <div className="w-full max-w-6xl mx-auto p-6 bg-white rounded-lg shadow-lg">
      <h2 className="text-2xl font-bold mb-6 text-gray-900">Transcript Generator</h2>
      
      {/* Student Information */}
      <div className="mb-8 p-4 border border-gray-300 rounded bg-white">
        <h3 className="text-xl font-semibold mb-4 text-gray-900">Student Information</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-1 text-gray-900">Name</label>
            <input
              type="text"
              value={studentInfo.name}
              onChange={(e) => handleStudentInfoChange('name', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900 bg-white"
              placeholder="Student Name"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1 text-gray-900">Roll No.</label>
            <input
              type="text"
              value={studentInfo.rollNo}
              onChange={(e) => handleStudentInfoChange('rollNo', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900 bg-white"
              placeholder="Roll Number"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1 text-gray-900">Course</label>
            <input
              type="text"
              value={studentInfo.course}
              onChange={(e) => handleStudentInfoChange('course', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900 bg-white"
              placeholder="B.Tech - INFORMATION TECHNOLOGY"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1 text-gray-900">Registration No.</label>
            <input
              type="text"
              value={studentInfo.regNo}
              onChange={(e) => handleStudentInfoChange('regNo', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900 bg-white"
              placeholder="Registration Number"
            />
          </div>
        </div>
      </div>

      {/* Semesters */}
      <div className="space-y-6">
        {semesters.map((semester, semIndex) => (
          <div key={semIndex} className="p-4 border border-gray-300 rounded bg-white">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-semibold text-gray-900">Semester {semester.semesterNumber}</h3>
              <button
                onClick={() => removeSemester(semIndex)}
                className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600 text-sm"
                disabled={semesters.length === 1}
              >
                Remove Semester
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <label className="block text-sm font-medium mb-1 text-gray-900">Year Passed</label>
                <input
                  type="text"
                  value={semester.year}
                  onChange={(e) => handleSemesterInfoChange(semIndex, 'year', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900 bg-white"
                  placeholder="2022"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1 text-gray-900">Result</label>
                <input
                  type="text"
                  value={semester.result}
                  onChange={(e) => handleSemesterInfoChange(semIndex, 'result', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900 bg-white"
                  placeholder="PASSED"
                />
              </div>
            </div>

            {/* Subjects Table */}
            <div className="overflow-x-auto mb-4">
              <table className="w-full text-sm">
                <thead className="bg-gray-200">
                  <tr>
                    <th className="px-2 py-2 text-left text-gray-900">Subject Code</th>
                    <th className="px-2 py-2 text-left text-gray-900">Subject Name</th>
                    <th className="px-2 py-2 text-left text-gray-900">Grade</th>
                    <th className="px-2 py-2 text-left text-gray-900">Points</th>
                    <th className="px-2 py-2 text-left text-gray-900">Credits</th>
                    <th className="px-2 py-2 text-left text-gray-900">Credit Pts</th>
                    <th className="px-2 py-2"></th>
                  </tr>
                </thead>
                <tbody>
                  {semester.subjects.map((subject, subIndex) => (
                    <tr key={subIndex} className="border-b">
                      <td className="px-2 py-2">
                        <input
                          type="text"
                          value={subject.code}
                          onChange={(e) => handleSubjectChange(semIndex, subIndex, 'code', e.target.value)}
                          className="w-full px-2 py-1 border border-gray-300 rounded text-sm text-gray-900 bg-white"
                          placeholder="IT101"
                        />
                      </td>
                      <td className="px-2 py-2">
                        <input
                          type="text"
                          value={subject.name}
                          onChange={(e) => handleSubjectChange(semIndex, subIndex, 'name', e.target.value)}
                          className="w-full px-2 py-1 border border-gray-300 rounded text-sm text-gray-900 bg-white"
                          placeholder="Subject Name"
                        />
                      </td>
                      <td className="px-2 py-2">
                        <input
                          type="text"
                          value={subject.grade}
                          onChange={(e) => handleSubjectChange(semIndex, subIndex, 'grade', e.target.value)}
                          className="w-full px-2 py-1 border border-gray-300 rounded text-sm text-gray-900 bg-white"
                          placeholder="A"
                        />
                      </td>
                      <td className="px-2 py-2">
                        <input
                          type="number"
                          value={subject.points}
                          onChange={(e) => handleSubjectChange(semIndex, subIndex, 'points', e.target.value)}
                          className="w-full px-2 py-1 border border-gray-300 rounded text-sm text-gray-900 bg-white"
                        />
                      </td>
                      <td className="px-2 py-2">
                        <input
                          type="number"
                          step="0.5"
                          value={subject.credits}
                          onChange={(e) => handleSubjectChange(semIndex, subIndex, 'credits', e.target.value)}
                          className="w-full px-2 py-1 border border-gray-300 rounded text-sm text-gray-900 bg-white"
                        />
                      </td>
                      <td className="px-2 py-2">
                        <input
                          type="number"
                          step="0.1"
                          value={subject.creditPoints}
                          onChange={(e) => handleSubjectChange(semIndex, subIndex, 'creditPoints', e.target.value)}
                          className="w-full px-2 py-1 border border-gray-300 rounded text-sm text-gray-900 bg-white"
                        />
                      </td>
                      <td className="px-2 py-2">
                        <button
                          onClick={() => removeSubject(semIndex, subIndex)}
                          className="px-2 py-1 bg-red-500 text-white rounded hover:bg-red-600 text-xs"
                          disabled={semester.subjects.length === 1}
                        >
                          ✕
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
                <tfoot className="bg-gray-100 font-semibold">
                  <tr>
                    <td colSpan={4} className="px-2 py-2 text-right text-gray-900">Total:</td>
                    <td className="px-2 py-2">
                      <input
                        type="number"
                        step="0.1"
                        value={semester.totalCredits}
                        onChange={(e) => handleSemesterInfoChange(semIndex, 'totalCredits', e.target.value)}
                        className="w-full px-2 py-1 border border-gray-300 rounded text-sm text-gray-900 bg-white font-semibold"
                      />
                    </td>
                    <td className="px-2 py-2">
                      <input
                        type="number"
                        step="0.1"
                        value={semester.totalCreditPoints}
                        onChange={(e) => handleSemesterInfoChange(semIndex, 'totalCreditPoints', e.target.value)}
                        className="w-full px-2 py-1 border border-gray-300 rounded text-sm text-gray-900 bg-white font-semibold"
                      />
                    </td>
                    <td></td>
                  </tr>
                  <tr>
                    <td colSpan={2} className="px-2 py-2 text-right text-gray-900">SGPA:</td>
                    <td colSpan={2} className="px-2 py-2">
                      <input
                        type="number"
                        step="0.01"
                        value={semester.sgpa}
                        onChange={(e) => handleSemesterInfoChange(semIndex, 'sgpa', e.target.value)}
                        className="w-full px-2 py-1 border border-gray-300 rounded text-sm text-gray-900 bg-white font-semibold"
                      />
                    </td>
                    <td className="px-2 py-2 text-right text-gray-900">YGPA:</td>
                    <td className="px-2 py-2">
                      <input
                        type="text"
                        value={semester.ygpa || ''}
                        onChange={(e) => handleSemesterInfoChange(semIndex, 'ygpa', e.target.value)}
                        className="w-full px-2 py-1 border border-gray-300 rounded text-sm text-gray-900 bg-white font-semibold"
                        placeholder="Optional"
                      />
                    </td>
                    <td></td>
                  </tr>
                  {semester.semesterNumber === 8 && (
                    <tr>
                      <td colSpan={5} className="px-2 py-2 text-right text-gray-900">DGPA:</td>
                      <td className="px-2 py-2">
                        <input
                          type="text"
                          value={semester.dgpa || ''}
                          onChange={(e) => handleSemesterInfoChange(semIndex, 'dgpa', e.target.value)}
                          className="w-full px-2 py-1 border border-gray-300 rounded text-sm text-gray-900 bg-white font-semibold"
                          placeholder="Enter DGPA"
                        />
                      </td>
                      <td></td>
                    </tr>
                  )}
                </tfoot>
              </table>
            </div>

            <button
              onClick={() => addSubject(semIndex)}
              className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
            >
              + Add Subject
            </button>
          </div>
        ))}
      </div>

      <button
        onClick={addSemester}
        className="mt-6 px-6 py-3 bg-green-500 text-white rounded hover:bg-green-600 font-semibold disabled:bg-gray-400 disabled:cursor-not-allowed"
        disabled={semesters.length >= 8}
      >
        + Add Semester {semesters.length >= 8 && '(Max 8 reached)'}
      </button>
    </div>
  );
}
