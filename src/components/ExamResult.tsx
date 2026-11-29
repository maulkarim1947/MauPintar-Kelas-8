import { useState } from 'react';
import { CheckCircle2, XCircle, RotateCcw, BookOpen, ShieldCheck, CloudCheck, CloudAlert } from 'lucide-react';
import type { SubjectBank } from '../content/questions';
import type { ExamSubmission, OptionKey } from '../types';
import { audioEngine } from '../utils/audioEngine';
import { formatMathText } from '../utils/mathText';

interface ExamResultProps {
  submission: ExamSubmission;
  subject: SubjectBank;
  questionNumbers: number[];
  answers: Record<number, OptionKey>;
  onBackHome: () => void;
  onOpenMaterials: () => void;
}

export function ExamResult({
  submission,
  subject,
  questionNumbers,
  answers,
  onBackHome,
  onOpenMaterials,
}: ExamResultProps) {
  const [showReview, setShowReview] = useState(true);

  const questionsMap = new Map(subject.questions.map((q) => [q.number, q]));

  return (
    <div className="max-w-5xl mx-auto px-4 py-6 space-y-6">
      {/* Result Hero Card with Minecraft Trophy */}
      <section className="mc-card p-6 sm:p-8 grid grid-cols-1 md:grid-cols-12 gap-6 items-center bg-[#FAF7F0]">
        <div className="md:col-span-4 flex justify-center">
          <img
            src="/src/assets/images/minecraft_trophy_badge_1795915851588.jpg"
            alt="Trofi Pencapaian Minecraft MauPintar"
            className="w-48 h-48 object-cover border-2 border-[#2A241E] shadow-[0_4px_0_#2A241E]"
            referrerPolicy="no-referrer"
          />
        </div>

        <div className="md:col-span-8 space-y-4">
          <div className="space-y-1">
            <p className="text-xs font-semibold text-[#15803D]">
              Hasil Ujian · {submission.subjectName} · {submission.modeLabel}
            </p>
            <h1 className="font-pixel text-2xl sm:text-3xl text-[#1C1917]">
              Nilai Akhir: <span className="font-mono-num">{submission.score}</span>/100
            </h1>
            <p className="text-sm font-semibold text-[#44403C]">
              {submission.studentName} · Kelas {submission.studentClass} ·{' '}
              <span className={submission.kkmPassed ? 'text-[#15803D]' : 'text-[#DC2626]'}>
                {submission.kkmStatus}
              </span>
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="p-3 bg-white border-2 border-[#2A241E]">
              <p className="text-xs text-[#57534E]">Benar</p>
              <p className="font-mono-num text-lg font-bold text-[#15803D]">
                {submission.correctCount}/{submission.totalQuestions}
              </p>
            </div>
            <div className="p-3 bg-white border-2 border-[#2A241E]">
              <p className="text-xs text-[#57534E]">Salah</p>
              <p className="font-mono-num text-lg font-bold text-[#DC2626]">
                {submission.wrongCount}
              </p>
            </div>
            <div className="p-3 bg-white border-2 border-[#2A241E]">
              <p className="text-xs text-[#57534E]">Kecurangan</p>
              <p className="font-mono-num text-lg font-bold text-[#1C1917]">
                {submission.totalViolations}
              </p>
            </div>
            <div className="p-3 bg-white border-2 border-[#2A241E]">
              <p className="text-xs text-[#57534E]">Kejujuran</p>
              <p className="text-xs font-bold text-[#1C1917] mt-1">
                {submission.honestyStatus}
              </p>
            </div>
          </div>

          {/* Spreadsheet Sync Status */}
          <div
            className={`p-3 border-2 text-xs flex items-center gap-2.5 ${
              submission.syncedToSheet
                ? 'bg-[#DCFCE7] border-[#16A34A] text-[#14532D]'
                : 'bg-[#FEF3C7] border-[#B45309] text-[#78350F]'
            }`}
          >
            {submission.syncedToSheet ? (
              <CloudCheck className="w-4 h-4 shrink-0" />
            ) : (
              <CloudAlert className="w-4 h-4 shrink-0" />
            )}
            <span>
              {submission.syncedToSheet
                ? 'Nilai otomatis terkirim ke Google Spreadsheet guru.'
                : 'Nilai sudah tersimpan aman di server MauPintar untuk direkap guru.'}
            </span>
          </div>

          <div className="flex flex-wrap gap-3 pt-1">
            <button
              type="button"
              onClick={() => {
                audioEngine.playClick();
                onBackHome();
              }}
              className="mc-btn mc-btn-emerald px-4 py-2.5 text-xs sm:text-sm font-bold flex items-center gap-1.5"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Pilih Mapel Lain</span>
            </button>
            <button
              type="button"
              onClick={() => {
                audioEngine.playClick();
                onOpenMaterials();
              }}
              className="mc-btn mc-btn-oak px-4 py-2.5 text-xs sm:text-sm font-bold flex items-center gap-1.5"
            >
              <BookOpen className="w-4 h-4" />
              <span>Review Materi Inti</span>
            </button>
            <button
              type="button"
              onClick={() => {
                audioEngine.playClick();
                setShowReview((v) => !v);
              }}
              className="mc-btn mc-btn-stone px-4 py-2.5 text-xs sm:text-sm font-bold"
            >
              {showReview ? 'Sembunyikan Pembahasan' : 'Tampilkan Pembahasan'}
            </button>
          </div>
        </div>
      </section>

      {/* Honesty Breakdown */}
      <section className="mc-card p-5 grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
        <div>
          <p className="font-bold text-[#1C1917] flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-[#16A34A]" />
            <span>Rincian Nomor Benar & Salah</span>
          </p>
          <p className="text-xs text-[#15803D] mt-2 font-mono-num">
            Nomor Benar: {submission.correctNumbers}
          </p>
          <p className="text-xs text-[#DC2626] mt-1 font-mono-num">
            Nomor Salah: {submission.wrongNumbers}
          </p>
        </div>
        <div>
          <p className="font-bold text-[#1C1917]">Catatan Pengawas Kejujuran</p>
          <p className="text-xs text-[#57534E] mt-2">{submission.violationSummary}</p>
        </div>
      </section>

      {/* Question-by-question review */}
      {showReview && (
        <section className="space-y-4">
          <h2 className="font-pixel text-base sm:text-lg text-[#1C1917]">
            Kunci Jawaban & Pembahasan
          </h2>
          {questionNumbers.map((origNum, idx) => {
            const q = questionsMap.get(origNum);
            if (!q) return null;
            const userKey = answers[origNum];
            const isCorrect = userKey === q.correctKey;

            return (
              <div key={origNum} className="mc-card p-5 space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-pixel text-xs text-[#1C1917]">
                    Soal {idx + 1}
                  </span>
                  <span
                    className={`text-xs font-bold flex items-center gap-1 ${
                      isCorrect ? 'text-[#15803D]' : 'text-[#DC2626]'
                    }`}
                  >
                    {isCorrect ? (
                      <CheckCircle2 className="w-4 h-4" />
                    ) : (
                      <XCircle className="w-4 h-4" />
                    )}
                    <span>{isCorrect ? 'Benar' : userKey ? 'Kurang Tepat' : 'Tidak Dijawab'}</span>
                  </span>
                </div>

                <p className="text-sm sm:text-base font-medium text-[#1C1917] leading-relaxed">
                  {formatMathText(q.question)}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs pt-1">
                  <div className="p-2.5 bg-[#FAF7F0] border border-[#2A241E]/25">
                    <span className="font-bold text-[#57534E]">Jawabanmu: </span>
                    <span className="text-[#1C1917]">
                      {userKey ? formatMathText(q.options[userKey]) : 'Kosong'}
                    </span>
                  </div>
                  <div className="p-2.5 bg-[#DCFCE7] border border-[#16A34A]">
                    <span className="font-bold text-[#14532D]">Kunci Benar: </span>
                    <span className="text-[#14532D]">
                      {formatMathText(q.options[q.correctKey])}
                    </span>
                  </div>
                </div>

                <p className="text-xs sm:text-sm text-[#44403C] bg-[#F5F5F4] p-3 border border-[#2A241E]/15">
                  <strong>Pembahasan:</strong> {formatMathText(q.explanation)}
                </p>
              </div>
            );
          })}
        </section>
      )}
    </div>
  );
}
