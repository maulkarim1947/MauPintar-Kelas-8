import { useEffect, useState } from 'react';
import {
  CheckCircle2,
  XCircle,
  RotateCcw,
  BookOpen,
  ShieldCheck,
  CloudCheck,
  CloudAlert,
  Download,
  Award,
} from 'lucide-react';
import type { SubjectBank } from '../content/questions';
import type { ExamSubmission, OptionKey } from '../types';
import { audioEngine } from '../utils/audioEngine';
import { formatMathText } from '../utils/mathText';
import { RichText } from './RichText';

interface ExamResultProps {
  submission: ExamSubmission;
  subject: SubjectBank;
  questionNumbers: number[];
  answers: Record<number, OptionKey>;
  onBackHome: () => void;
  onOpenMaterials: () => void;
}

function generateCertificateImage(sub: ExamSubmission): Promise<string> {
  return new Promise((resolve) => {
    const canvas = document.createElement('canvas');
    canvas.width = 1200;
    canvas.height = 820;
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      resolve('');
      return;
    }

    const drawCertificate = (logoImg?: HTMLImageElement) => {
      // Minecraft Parchment background
      ctx.fillStyle = '#FAF7F0';
      ctx.fillRect(0, 0, 1200, 820);

      // Outer Proctors Border
      ctx.strokeStyle = '#2A241E';
      ctx.lineWidth = 12;
      ctx.strokeRect(12, 12, 1176, 796);

      ctx.strokeStyle = '#16A34A';
      ctx.lineWidth = 4;
      ctx.strokeRect(20, 20, 1160, 780);

      // Header banner
      ctx.fillStyle = '#1C1917';
      ctx.fillRect(36, 36, 1128, 90);

      if (logoImg) {
        ctx.drawImage(logoImg, 50, 48, 66, 66);
      }

      ctx.fillStyle = '#FAF7F0';
      ctx.font = 'bold 30px monospace';
      ctx.textAlign = 'center';
      ctx.fillText('MAUPINTAR · SERTIFIKAT HASIL UJIAN SAS KELAS 8', 640, 92);

      // Student Info Card
      ctx.fillStyle = '#FFFFFF';
      ctx.strokeStyle = '#2A241E';
      ctx.lineWidth = 3;
      ctx.fillRect(50, 145, 1100, 130);
      ctx.strokeRect(50, 145, 1100, 130);

      ctx.fillStyle = '#1C1917';
      ctx.font = 'bold 22px sans-serif';
      ctx.textAlign = 'left';
      ctx.fillText(`Nama Siswa: ${sub.studentName}`, 80, 190);
      ctx.fillText(`Kelas: ${sub.studentClass}`, 750, 190);
      ctx.fillText(`Mata Pelajaran: ${sub.subjectName}`, 80, 235);
      ctx.fillText(`Mode: ${sub.modeLabel}`, 750, 235);

      // Score & Stats Card
      ctx.fillStyle = '#F5F5F4';
      ctx.fillRect(50, 290, 1100, 230);
      ctx.strokeRect(50, 290, 1100, 230);

      ctx.fillStyle = '#15803D';
      ctx.font = 'bold 54px monospace';
      ctx.textAlign = 'center';
      ctx.fillText(`NILAI: ${sub.score} / 100`, 600, 355);

      ctx.fillStyle = '#44403C';
      ctx.font = 'bold 19px sans-serif';
      ctx.fillText(`Status KKM 75: ${sub.kkmStatus}`, 600, 400);
      ctx.fillText(`Total Pelanggaran / Kecurangan: ${sub.totalViolations} (${sub.honestyStatus})`, 600, 440);
      ctx.fillText(`Percobaan Mengerjakan: Ke-${sub.attemptNumber || 1}`, 600, 480);

      // Readiness Footer Box
      const isReady = sub.score >= 75 && sub.totalViolations === 0;
      ctx.fillStyle = isReady ? '#DCFCE7' : '#FEE2E2';
      ctx.fillRect(50, 535, 1100, 150);
      ctx.strokeStyle = isReady ? '#16A34A' : '#DC2626';
      ctx.strokeRect(50, 535, 1100, 150);

      ctx.fillStyle = isReady ? '#14532D' : '#991B1B';
      ctx.font = 'bold 22px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(
        isReady
          ? '🚀 KETERANGAN: SIAP UJIAN BESOK! (Pertahankan prestasi gemilangmu)'
          : '📚 KETERANGAN: HARUS BELAJAR LAGI & LEBIH TELITI! (Ayo pelajari kembali Materi Inti)',
        600,
        595
      );

      // ==========================================
      // OFFICIAL MAUPINTAR SECURITY STAMP / SEAL
      // ==========================================
      ctx.save();
      ctx.translate(970, 610);

      // Outer gold/green stamp circle
      ctx.beginPath();
      ctx.arc(0, 0, 62, 0, Math.PI * 2);
      ctx.fillStyle = '#FEF3C7';
      ctx.fill();
      ctx.lineWidth = 4;
      ctx.strokeStyle = '#15803D';
      ctx.stroke();

      // Inner dashed security ring
      ctx.beginPath();
      ctx.arc(0, 0, 53, 0, Math.PI * 2);
      ctx.lineWidth = 1.5;
      ctx.setLineDash([3, 3]);
      ctx.strokeStyle = '#B45309';
      ctx.stroke();
      ctx.setLineDash([]);

      ctx.fillStyle = '#14532D';
      ctx.font = 'bold 10px monospace';
      ctx.textAlign = 'center';
      ctx.fillText('MAUPINTAR OFFICIAL', 0, -22);
      ctx.font = 'bold 12px monospace';
      ctx.fillStyle = '#B45309';
      ctx.fillText('★ VERIFIED ★', 0, -4);
      ctx.font = 'bold 9px monospace';
      ctx.fillStyle = '#1C1917';
      ctx.fillText('SECURE SEAL', 0, 13);
      ctx.font = '8px monospace';
      ctx.fillText(`ID:${sub.sessionId.slice(0, 6).toUpperCase()}`, 0, 28);

      ctx.restore();

      // Footer metadata & anti-tamper notice
      ctx.fillStyle = '#57534E';
      ctx.font = '13px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(
        `Dokumen Resmi Otomatis · Waktu Submit: ${new Date(sub.submittedAt).toLocaleString('id-ID')} · Terproteksi Stempel MauPintar (Anti AI-Tamper)`,
        600,
        720
      );

      resolve(canvas.toDataURL('image/png'));
    };

    const logo = new Image();
    logo.crossOrigin = 'anonymous';
    logo.src = '/assets/logo-maupintar.png';
    logo.onload = () => drawCertificate(logo);
    logo.onerror = () => drawCertificate();
  });
}

async function downloadCanvasPng(sub: ExamSubmission, filename: string): Promise<void> {
  const dataUrl = await generateCertificateImage(sub);
  if (!dataUrl) return;

  try {
    const res = await fetch(dataUrl);
    const blob = await res.blob();
    const blobUrl = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = blobUrl;
    a.download = filename;
    a.rel = 'noopener';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(blobUrl), 3000);
    return;
  } catch {
    const a = document.createElement('a');
    a.href = dataUrl;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  }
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
  const [downloadingCert, setDownloadingCert] = useState(false);

  const questionsMap = new Map(subject.questions.map((q) => [q.number, q]));

  const handleDownloadCertificate = async () => {
    setDownloadingCert(true);
    audioEngine.playClick();
    try {
      const cleanName = submission.studentName.replace(/[^a-zA-Z0-9]/g, '_');
      const cleanSubject = submission.subjectName.replace(/[^a-zA-Z0-9]/g, '_');
      const filename = `Sertifikat_Nilai_SAS_${cleanName}_${cleanSubject}_Percobaan_${submission.attemptNumber || 1}.png`;
      await downloadCanvasPng(submission, filename);
      audioEngine.playXpOrb();
    } catch {
      // Ignore
    } finally {
      setDownloadingCert(false);
    }
  };

  // Auto-download certificate image on mount once
  useEffect(() => {
    const timer = setTimeout(() => {
      handleDownloadCertificate();
    }, 600);
    return () => clearTimeout(timer);
  }, []);

  const isReady = submission.score >= 75 && submission.totalViolations === 0;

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
              Ujian Selesai · {submission.subjectName} · {submission.modeLabel} · Percobaan ke-{submission.attemptNumber || 1}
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

          {/* Readiness Banner */}
          <div
            className={`p-3.5 border-2 text-xs sm:text-sm font-bold flex items-center gap-2.5 ${
              isReady
                ? 'bg-[#DCFCE7] border-[#16A34A] text-[#14532D]'
                : 'bg-[#FEE2E2] border-[#DC2626] text-[#991B1B]'
            }`}
          >
            <Award className="w-5 h-5 shrink-0" />
            <span>
              {isReady
                ? 'Keterangan: SIAP UJIAN BESOK! 🚀 (Pertahankan prestasi gemilangmu)'
                : 'Keterangan: HARUS BELAJAR LAGI & LEBIH TELITI 📚 (Ayo pelajari kembali Materi Inti)'}
            </span>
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
                ? 'Nilai otomatis terkirim ke Google Spreadsheet guru & file gambar sertifikat ter-download otomatis.'
                : 'Nilai sudah tersimpan aman di server MauPintar & file gambar sertifikat ter-download otomatis sebagai cadangan.'}
            </span>
          </div>

          <div className="flex flex-wrap gap-3 pt-1">
            <button
              type="button"
              disabled={downloadingCert}
              onClick={handleDownloadCertificate}
              className="mc-btn mc-btn-diamond px-4 py-2.5 text-xs sm:text-sm font-bold flex items-center gap-1.5 disabled:opacity-50"
            >
              <Download className="w-4 h-4" />
              <span>{downloadingCert ? 'Menyiapkan Gambar...' : '⬇️ Download Ulang Sertifikat (.PNG)'}</span>
            </button>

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
          <p className="font-bold text-[#1C1917]">Catatan Pengawas Kejujuran & Kesiapan</p>
          <p className="text-xs text-[#57534E] mt-2">
            {submission.violationSummary} · Percobaan ke-{submission.attemptNumber || 1} · {submission.readinessStatus || '-'}
          </p>
        </div>
      </section>

      {/* Question-by-question review */}
      {showReview && (
        <section className="space-y-4">
          <h2 className="font-pixel text-base sm:text-lg text-[#1C1917]">
            Kunci Jawaban & Pembahasan Lengkap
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

                <RichText
                  text={q.question}
                  className="text-sm sm:text-base font-medium text-[#1C1917] leading-relaxed"
                />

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

                <div className="text-xs sm:text-sm text-[#44403C] bg-[#F5F5F4] p-3 border border-[#2A241E]/15 space-y-1.5">
                  <strong className="block text-[#1C1917]">Pembahasan:</strong>
                  <RichText text={q.explanation} />
                </div>
              </div>
            );
          })}
        </section>
      )}
    </div>
  );
}
