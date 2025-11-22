'use client';

import { TranscriptData, Semester, Subject } from '@/types/transcript';

interface TranscriptPreviewProps {
  data: TranscriptData;
}

export default function TranscriptPreview({ data }: TranscriptPreviewProps) {
  const handlePrint = () => {
    const printContent = generatePrintHTML(data);
    const printWindow = window.open('', '_blank');
    if (printWindow) {
      printWindow.document.write(printContent);
      printWindow.document.close();
      // Wait for resources to load before printing
      printWindow.onload = () => {
        printWindow.print();
      };
    }
  };

  // Group semesters into rows (2 per row)
  const semesterRows: Array<[Semester, Semester?]> = [];
  for (let i = 0; i < data.semesters.length; i += 2) {
    semesterRows.push([data.semesters[i], data.semesters[i + 1]]);
  }

  return (
    <>
      <div className="w-full max-w-6xl mx-auto mb-4 no-print">
        <button
          onClick={handlePrint}
          className="px-6 py-3 bg-blue-600 text-white rounded hover:bg-blue-700 font-semibold"
        >
          🖨️ Print / Save as PDF
        </button>
      </div>

      <div className="transcript-print-container">
        <style jsx global>{`
          .transcript-print-container {
            margin: 0 auto;
            padding: 10mm;
            font-family: "Times New Roman", Times, serif;
            font-size: 9px;
            box-sizing: border-box;
            width: 210mm;
            height: 297mm;
            background: white;
            color: black;
            border: 1px solid #ccc; /* Visual border for preview */
          }

          .transcript-print-container * {
            box-sizing: border-box;
          }

          .container {
            width: 100%;
            height: 100%;
            display: flex;
            flex-direction: column;
            max-height: calc(297mm - 20mm);
          }

          .header-space {
            height: 35mm;
            width: 100%;
          }

          .transcript-content {
            border: 1px solid black;
            display: flex;
            flex-direction: column;
          }

          .student-info {
            width: 100%;
            border-collapse: collapse;
            margin-bottom: 0;
            font-weight: bold;
            border-bottom: 1px solid black;
          }

          .student-info td {
            border: 1px solid black;
            padding: 2px 4px;
            border-top: none;
            color: black;
          }

          .student-info tr td:first-child {
            border-left: none;
          }

          .student-info tr td:last-child {
            border-right: none;
          }

          .label {
            width: 50px;
          }

          .semester-grid {
            display: flex;
            flex-direction: column;
            width: 100%;
          }

          .semester-row {
            display: flex;
            width: 100%;
            border-bottom: 1px solid black;
          }

          .semester-row:last-child {
            border-bottom: none;
          }

          .semester-box {
            width: 50%;
            display: flex;
            flex-direction: column;
            border-right: 1px solid black;
          }

          .semester-box:last-child {
            border-right: none;
          }

          .semester-table {
            width: 100%;
            border-collapse: collapse;
            font-size: 8px;
            margin-bottom: -1px;
          }

          .semester-table th,
          .semester-table td {
            border: 1px solid black;
            padding: 1px 2px;
            text-align: center;
            border-top: none;
            color: black;
          }

          .semester-table tr:last-child td {
            border-bottom: none;
          }

          .semester-table th:first-child,
          .semester-table td:first-child {
            border-left: none;
          }

          .semester-table th:last-child,
          .semester-table td:last-child {
            border-right: none;
          }

          .semester-table th {
            background-color: #f0f0f0;
            font-weight: bold;
          }

          .semester-table td.subject-name {
            text-align: left;
            white-space: nowrap;
            overflow: hidden;
            text-overflow: ellipsis;
            max-width: 120px;
          }

          .semester-table tr.total-row td {
            font-weight: bold;
            border-top: 1px solid black;
            border-bottom: 1px solid black;
          }

          .semester-result {
            margin-top: auto;
            border-top: 1px solid black;
            background-color: #e0e0e0;
            font-weight: bold;
            font-size: 8px;
            padding: 1px 2px;
            color: black;
          }

          .footer {
            margin-top: 20px;
            display: flex;
            justify-content: space-between;
            align-items: flex-start;
            padding-bottom: 20px;
          }

          .signature-block {
            text-align: center;
            width: 200px;
          }

          .signature-line {
            border-top: 1px solid black;
            margin-top: 40px;
            padding-top: 2px;
            font-weight: bold;
            color: black;
          }

          .text-left {
            text-align: left !important;
          }

          .text-right {
            text-align: right !important;
          }
        `}</style>

        <div className="container">
          {/* Header Space for Letterhead */}
          <div className="header-space">
            {/* Space for letterhead - can be customized */}
          </div>

          {/* Main Content Wrapper */}
          <div className="transcript-content">
            {/* Student Info */}
            <table className="student-info">
              <tbody>
                <tr>
                  <td className="label">Name</td>
                  <td>{data.studentInfo.name.toUpperCase()}</td>
                  <td className="label">Roll No.</td>
                  <td>{data.studentInfo.rollNo}</td>
                </tr>
                <tr>
                  <td className="label">Course</td>
                  <td>{data.studentInfo.course.toUpperCase()}</td>
                  <td className="label">Reg. No.</td>
                  <td>{data.studentInfo.regNo}</td>
                </tr>
              </tbody>
            </table>

            {/* Main Grid */}
            <div className="semester-grid">
              {semesterRows.map((row, rowIndex) => (
                <div key={rowIndex} className="semester-row">
                  {row.map((semester, semIndex) => {
                    if (!semester) return <div key={semIndex} className="semester-box" />;

                    return (
                      <div key={semIndex} className="semester-box">
                        <table className="semester-table">
                          <thead>
                            <tr>
                              <th style={{ width: '30px' }}>Subject Code</th>
                              <th>Subject Offered</th>
                              <th style={{ width: '15px' }}>Grade</th>
                              <th style={{ width: '15px' }}>(P)oints</th>
                              <th style={{ width: '15px' }}>(C)redits</th>
                              <th style={{ width: '25px' }}>Credit Points (P*C)</th>
                            </tr>
                          </thead>
                          <tbody>
                            {semester.subjects.map((subject: Subject, subIndex: number) => (
                              <tr key={subIndex}>
                                <td>{subject.code}</td>
                                <td className="subject-name">{subject.name.toUpperCase()}</td>
                                <td>{subject.grade}</td>
                                <td>{subject.points}</td>
                                <td>{subject.credits.toFixed(1)}</td>
                                <td>{subject.creditPoints.toFixed(1)}</td>
                              </tr>
                            ))}
                            <tr className="total-row">
                              <td colSpan={4} className="text-right">
                                Total
                              </td>
                              <td>{semester.totalCredits.toFixed(1)}</td>
                              <td>{semester.totalCreditPoints.toFixed(1)}</td>
                            </tr>
                          </tbody>
                        </table>
                        <div className="semester-result">
                          {semester.result}: {semester.year} &nbsp;&nbsp; SGPA{semester.semesterNumber}: {semester.sgpa.toFixed(2)}
                          {semester.ygpa && (
                            <>
                              &nbsp;&nbsp; YGPA{Math.floor(semester.semesterNumber / 2)}: {semester.ygpa}
                            </>
                          )}
                          {semester.semesterNumber === 8 && semester.dgpa && (
                            <>
                              &nbsp;&nbsp; DGPA: {semester.dgpa}
                            </>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              ))}
            </div>
          </div>

          {/* Footer */}
          <div className="footer">
            <div className="signature-block">
              <div className="signature-line">Controller of Examinations, GNIT</div>
            </div>
            <div className="signature-block">
              <div className="signature-line">Principal, GNIT</div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

function generatePrintHTML(data: TranscriptData): string {
  // Group semesters into rows (2 per row)
  const semesterRows: Array<[Semester, Semester?]> = [];
  for (let i = 0; i < data.semesters.length; i += 2) {
    semesterRows.push([data.semesters[i], data.semesters[i + 1]]);
  }

  const rowsHTML = semesterRows.map(row => {
    const colsHTML = row.map(semester => {
      if (!semester) return '<div class="semester-box"></div>';

      const subjectsHTML = semester.subjects.map(subject => `
        <tr>
          <td>${subject.code}</td>
          <td class="subject-name">${subject.name.toUpperCase()}</td>
          <td>${subject.grade}</td>
          <td>${subject.points}</td>
          <td>${subject.credits.toFixed(1)}</td>
          <td>${subject.creditPoints.toFixed(1)}</td>
        </tr>
      `).join('');

      const ygpaHTML = semester.ygpa ? `&nbsp;&nbsp; YGPA${Math.floor(semester.semesterNumber / 2)}: ${semester.ygpa}` : '';
      const dgpaHTML = (semester.semesterNumber === 8 && semester.dgpa) ? `&nbsp;&nbsp; DGPA: ${semester.dgpa}` : '';

      return `
        <div class="semester-box">
          <table class="semester-table">
            <thead>
              <tr>
                <th style="width: 30px;">Subject Code</th>
                <th>Subject Offered</th>
                <th style="width: 15px;">Grade</th>
                <th style="width: 15px;">(P)oints</th>
                <th style="width: 15px;">(C)redits</th>
                <th style="width: 25px;">Credit Points (P*C)</th>
              </tr>
            </thead>
            <tbody>
              ${subjectsHTML}
              <tr class="total-row">
                <td colspan="4" class="text-right">Total</td>
                <td>${semester.totalCredits.toFixed(1)}</td>
                <td>${semester.totalCreditPoints.toFixed(1)}</td>
              </tr>
            </tbody>
          </table>
          <div class="semester-result">
            ${semester.result}: ${semester.year} &nbsp;&nbsp; SGPA${semester.semesterNumber}: ${semester.sgpa.toFixed(2)}
            ${ygpaHTML}
            ${dgpaHTML}
          </div>
        </div>
      `;
    }).join('');

    return `<div class="semester-row">${colsHTML}</div>`;
  }).join('');

  return `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>GNIT Transcript</title>
    <style>
        @page {
            size: A4;
            margin: 0;
        }
        body {
            margin: 0;
            padding: 10mm;
            font-family: "Times New Roman", Times, serif;
            font-size: 9px;
            box-sizing: border-box;
            width: 210mm;
            height: 297mm;
        }
        
        * {
            box-sizing: border-box;
        }
        
        .container {
            width: 100%;
            height: 100%;
            display: flex;
            flex-direction: column;
        }

        .header-space {
            height: 35mm;
            width: 100%;
        }

        .transcript-content {
            border: 1px solid black;
            display: flex;
            flex-direction: column;
        }

        .student-info {
            width: 100%;
            border-collapse: collapse;
            margin-bottom: 0;
            font-weight: bold;
            border-bottom: 1px solid black;
        }
        .student-info td {
            border: 1px solid black;
            padding: 2px 4px;
            border-top: none;
        }
        .student-info tr td:first-child { border-left: none; }
        .student-info tr td:last-child { border-right: none; }
        
        .label {
            width: 50px;
        }

        .semester-grid {
            display: flex;
            flex-direction: column;
            width: 100%;
        }

        .semester-row {
            display: flex;
            width: 100%;
            border-bottom: 1px solid black;
        }
        .semester-row:last-child {
            border-bottom: none;
        }

        .semester-box {
            width: 50%;
            display: flex;
            flex-direction: column;
            border-right: 1px solid black;
        }
        .semester-box:last-child {
            border-right: none;
        }

        .semester-table {
            width: 100%;
            border-collapse: collapse;
            font-size: 8px;
            margin-bottom: -1px;
        }

        .semester-table th, .semester-table td {
            border: 1px solid black;
            padding: 1px 2px;
            text-align: center;
            border-top: none;
        }
        .semester-table tr:last-child td { border-bottom: none; }
        .semester-table th:first-child, .semester-table td:first-child { border-left: none; }
        .semester-table th:last-child, .semester-table td:last-child { border-right: none; }

        .semester-table th {
            background-color: #f0f0f0;
            font-weight: bold;
        }

        .semester-table td.subject-name {
            text-align: left;
            white-space: nowrap;
            overflow: hidden;
            text-overflow: ellipsis;
            max-width: 120px;
        }

        .semester-table tr.total-row td {
            font-weight: bold;
            border-top: 1px solid black;
            border-bottom: 1px solid black;
        }

        .semester-result {
            margin-top: auto;
            border-top: 1px solid black;
            background-color: #e0e0e0;
            font-weight: bold;
            font-size: 8px;
            padding: 1px 2px;
        }

        .footer {
            margin-top: 20px;
            display: flex;
            justify-content: space-between;
            align-items: flex-start;
            padding-bottom: 20px;
        }

        .signature-block {
            text-align: center;
            width: 200px;
        }
        
        .signature-line {
            border-top: 1px solid black;
            margin-top: 40px;
            padding-top: 2px;
            font-weight: bold;
        }

        .text-left { text-align: left !important; }
        .text-right { text-align: right !important; }
    </style>
</head>
<body>

<div class="container">
    <div class="header-space"></div>

    <div class="transcript-content">
        <table class="student-info">
            <tr>
                <td class="label">Name</td>
                <td>${data.studentInfo.name.toUpperCase()}</td>
                <td class="label">Roll No.</td>
                <td>${data.studentInfo.rollNo}</td>
            </tr>
            <tr>
                <td class="label">Course</td>
                <td>${data.studentInfo.course.toUpperCase()}</td>
                <td class="label">Reg. No.</td>
                <td>${data.studentInfo.regNo}</td>
            </tr>
        </table>

        <div class="semester-grid">
            ${rowsHTML}
        </div>
    </div>

    <div class="footer">
        <div class="signature-block">
            <div class="signature-line">Controller of Examinations, GNIT</div>
        </div>
        <div class="signature-block">
            <div class="signature-line">Principal, GNIT</div>
        </div>
    </div>
</div>

</body>
</html>
  `;
}
