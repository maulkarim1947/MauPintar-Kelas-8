import {
  BookOpen,
  ShieldCheck,
  ShieldAlert,
  Maximize2,
  Play,
  RotateCcw,
  AlertTriangle,
  Check,
  ArrowRight,
  UserCheck,
  Printer,
} from 'lucide-react';
import type { SubjectBank } from '../content/questions';
import type { ActiveExamSession, ExamMode } from '../types';
import { audioEngine } from '../utils/audioEngine';

interface WelcomeAndSetupProps {
  subjects: SubjectBank[];
  selectedSubjectId: string;
  onSelectSubject: (id: string) => void;
  studentName: string;
  studentClass: string;
  onChangeIdentityRequest: () => void;
  examMode: ExamMode;
  onChangeExamMode: (mode: ExamMode) => void;
  pledges: [boolean, boolean, boolean];
  onTogglePledge: (index: 0 | 1 | 2) => void;
  useFullscreen: boolean;
  onToggleFullscreen: () => void;
  onOpenMaterials: () => void;
  onOpenPrintModal?: () => void;
  onStartExam: () => void;
  savedSession: ActiveExamSession | null;
  onResumeSavedSession: () => void;
  onDiscardSavedSession: () => void;
}

const BLOCK_STYLES: Record<SubjectBank['blockColor'], { bg: string; text: string }> = {
  emerald: { bg: 'bg-[#DCFCE7]', text: 'text-[#166534]' },
  diamond: { bg: 'bg-[#E0F2FE]', text: 'text-[#075985]' },
  oak: { bg: 'bg-[#FEF3C7]', text: 'text-[#92400E]' },
  gold: { bg: 'bg-[#FEF9C3]', text: 'text-[#854D0E]' },
  lapis: { bg: 'bg-[#DBEAFE]', text: 'text-[#1E40AF]' },
  redstone: { bg: 'bg-[#FEE2E2]', text: 'text-[#991B1B]' },
  iron: { bg: 'bg-[#F5F5F4]', text: 'text-[#292524]' },
};

const PLEDGE_TEXTS = [
  'Saya mengerjakan soal sendiri dengan jujur tanpa membuka catatan, buku, atau AI.',
  'Saya tidak akan pindah tab, membuka aplikasi lain, atau memakai split-screen.',
  'Saya setuju aktivitas keluar layar atau salin-tempel tercatat otomatis di laporan guru.',
];

export function WelcomeAndSetup({
  subjects,
  selectedSubjectId,
  onSelectSubject,
  studentName,
  studentClass,
  onChangeIdentityRequest,
  examMode,
  onChangeExamMode,
  pledges,
  onTogglePledge,
  useFullscreen,
  onToggleFullscreen,
  onOpenMaterials,
  onOpenPrintModal,
  onStartExam,
  savedSession,
  onResumeSavedSession,
  onDiscardSavedSession,
}: WelcomeAndSetupProps) {
  const selectedSubject = subjects.find((s) => s.id === selectedSubjectId) || subjects[0];
  const checkedPledgeCount = pledges.filter(Boolean).length;
  const allPledgesChecked = checkedPledgeCount === 3;
  const canStart = studentName.trim().length >= 2 && studentClass.trim().length >= 1 && allPledgesChecked;

  return (
    <div className="max-w-5xl mx-auto px-4 py-6 space-y-6">
      {/* Resume banner if interrupted session exists */}
      {savedSession && (
        <div className="mc-card bg-[#FEF3C7] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <AlertTriangle className="w-5 h-5 text-[#B45309] shrink-0 mt-0.5" />
            <div>
              <h2 className="font-pixel text-sm text-[#78350F]">
                Lanjutkan Ujian Sebelumnya?
              </h2>
              <p className="text-sm text-[#451A03] mt-0.5">
                {savedSession.studentName} · Kelas {savedSession.studentClass} ·{' '}
                {savedSession.subjectName} ({Object.keys(savedSession.answers).length}/
                {savedSession.questionNumbers.length} terjawab)
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => {
                audioEngine.playChestOpen();
                onResumeSavedSession();
              }}
              className="mc-btn mc-btn-emerald px-4 py-2 text-xs font-bold flex items-center gap-1.5 whitespace-nowrap"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Lanjutkan</span>
            </button>
            <button
              type="button"
              onClick={() => {
                audioEngine.playClick();
                onDiscardSavedSession();
              }}
              className="mc-btn mc-btn-stone px-3 py-2 text-xs font-semibold whitespace-nowrap"
            >
              Hapus
            </button>
          </div>
        </div>
      )}

      {/* Active Student Profile + AI Detector Warning Strip */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
        <div className="lg:col-span-6 mc-card p-4 bg-[#FAF7F0] flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <img
              src="/src/assets/images/minecraft_teacher_avatar_1795915850930.jpg"
              alt="Avatar Siswa MauPintar"
              className="w-12 h-12 object-cover border-2 border-[#2A241E] shrink-0"
              referrerPolicy="no-referrer"
            />
            <div className="min-w-0">
              <div className="flex items-center gap-1.5 text-xs font-bold text-[#15803D]">
                <UserCheck className="w-3.5 h-3.5 shrink-0" />
                <span>Peserta Ujian Aktif</span>
              </div>
              <p className="font-bold text-sm sm:text-base text-[#1C1917] truncate">
                {studentName} · Kelas {studentClass}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              audioEngine.playClick();
              onChangeIdentityRequest();
            }}
            className="mc-btn mc-btn-stone px-3 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0"
          >
            Ganti Nama/Kelas
          </button>
        </div>

        <div className="lg:col-span-6 mc-card p-4 bg-[#FEF2F2] border-[#DC2626] flex items-start gap-3">
          <ShieldAlert className="w-5 h-5 text-[#DC2626] shrink-0 mt-0.5" />
          <div className="text-xs text-[#7F1D1D] leading-relaxed">
            <p className="font-bold text-[#991B1B]">
              Peringatan: AI Detector & Pengawas Kejujuran Aktif
            </p>
            <p className="mt-0.5">
              Jangan berbuat curang! Berpindah tab, split-screen, keluar fullscreen, atau menyalin teks otomatis dicatat ke laporan guru.
            </p>
          </div>
        </div>
      </section>

      {/* Langkah 1: Pilih Mata Pelajaran */}
      <section className="space-y-3">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h1 className="font-pixel text-base sm:text-lg text-[#1C1917]">
            1. Pilih Mata Pelajaran
          </h1>
          <span className="text-xs font-semibold text-[#15803D]">
            Dipilih: {selectedSubject.name}
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5">
          {subjects.map((subj) => {
            const isSelected = subj.id === selectedSubjectId;
            const style = BLOCK_STYLES[subj.blockColor];
            return (
              <button
                key={subj.id}
                type="button"
                onClick={() => {
                  audioEngine.playBlockPlace();
                  onSelectSubject(subj.id);
                }}
                className={`text-left p-3 border-2 transition-transform ${
                  isSelected
                    ? `${style.bg} border-[#1C1917] shadow-[0_3px_0_#1C1917] -translate-y-0.5`
                    : 'bg-white border-[#2A241E] shadow-[0_2px_0_#2A241E] hover:-translate-y-0.5'
                }`}
              >
                <div className="flex items-start justify-between gap-1.5">
                  <h2 className="font-bold text-sm text-[#1C1917] leading-snug">
                    {subj.shortName}
                  </h2>
                  {isSelected && <Check className={`w-4 h-4 shrink-0 ${style.text}`} />}
                </div>
                <p className="text-xs text-[#57534E] mt-1">
                  {subj.questions.length} Soal{subj.lang === 'en-US' ? ' · English' : ''}
                </p>
              </button>
            );
          })}
        </div>
      </section>

      {/* Langkah 2: Baca Materi Inti (Disarankan) */}
      <section className="mc-card p-4 sm:p-5 bg-[#FAF7F0] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-start gap-3">
          <BookOpen className="w-5 h-5 text-[#92400E] shrink-0 mt-0.5" />
          <div>
            <h2 className="font-pixel text-sm sm:text-base text-[#1C1917]">
              2. Pelajari Materi Inti {selectedSubject.shortName} Dulu (Disarankan)
            </h2>
            <p className="text-xs sm:text-sm text-[#57534E] mt-0.5">
              Ringkasan konsep lengkap + contoh kunci & link sumber asli Kurikulum Merdeka.
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2 flex-wrap sm:flex-nowrap shrink-0">
          {onOpenPrintModal && (
            <button
              type="button"
              onClick={() => {
                audioEngine.playClick();
                onOpenPrintModal();
              }}
              className="mc-btn mc-btn-emerald px-3.5 py-2.5 text-xs sm:text-sm font-bold flex items-center justify-center gap-1.5 whitespace-nowrap"
              title={`Unduh 1 file cetak ${subjects.length} mapel (maks 2 hal/mapel)`}
            >
              <Printer className="w-4 h-4" />
              <span>Print Out Materi</span>
              <span className="text-[10px] bg-[#14532D] text-white px-1 py-0.5 font-mono">2 Hal</span>
            </button>
          )}
          <button
            type="button"
            onClick={() => {
              audioEngine.playChestOpen();
              onOpenMaterials();
            }}
            className="mc-btn mc-btn-oak px-4 py-2.5 text-xs sm:text-sm font-bold flex items-center justify-center gap-2 whitespace-nowrap"
          >
            <span>Buka Materi {selectedSubject.shortName}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>

      {/* Langkah 3: Pilih Mode, Ikrar & Mulai Ujian */}
      <section id="exam-setup-card" className="mc-card p-5 sm:p-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b-2 border-[#2A241E]/15">
          <h2 className="font-pixel text-base text-[#1C1917]">
            3. Mulai Ujian · {selectedSubject.shortName}
          </h2>
          <span className="text-xs text-[#57534E]">
            Jawaban tersimpan otomatis setiap klik
          </span>
        </div>

        {/* Mode Ujian */}
        <div>
          <p className="text-xs font-bold text-[#1C1917] mb-2">Pilih Mode Latihan</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => {
                audioEngine.playClick();
                onChangeExamMode('full');
              }}
              className={`p-3.5 text-left border-2 transition-colors ${
                examMode === 'full'
                  ? 'bg-[#DCFCE7] border-[#16A34A]'
                  : 'bg-[#FAF7F0] border-[#2A241E]/30 hover:border-[#2A241E]'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="font-bold text-sm text-[#1C1917]">Simulasi Penuh</span>
                <span className="font-mono-num text-xs font-bold text-[#166534]">
                  30 Soal · 45 Menit
                </span>
              </div>
              <p className="text-xs text-[#57534E] mt-1">
                Latihan lengkap semua soal bab ganjil
              </p>
            </button>

            <button
              type="button"
              onClick={() => {
                audioEngine.playClick();
                onChangeExamMode('quick');
              }}
              className={`p-3.5 text-left border-2 transition-colors ${
                examMode === 'quick'
                  ? 'bg-[#E0F2FE] border-[#0284C7]'
                  : 'bg-[#FAF7F0] border-[#2A241E]/30 hover:border-[#2A241E]'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="font-bold text-sm text-[#1C1917]">Latihan Cepat</span>
                <span className="font-mono-num text-xs font-bold text-[#075985]">
                  10 Soal · 15 Menit
                </span>
              </div>
              <p className="text-xs text-[#57534E] mt-1">
                10 soal acak untuk pemanasan cepat
              </p>
            </button>
          </div>
        </div>

        {/* Layar Penuh + 3 Ikrar Kejujuran */}
        <div className="space-y-3 pt-2 border-t border-[#2A241E]/15">
          <label className="flex items-center gap-2.5 p-3 bg-[#FAF7F0] border border-[#2A241E]/25 cursor-pointer">
            <input
              type="checkbox"
              checked={useFullscreen}
              onChange={() => {
                audioEngine.playClick();
                onToggleFullscreen();
              }}
              className="w-4 h-4 accent-[#16A34A]"
            />
            <Maximize2 className="w-4 h-4 text-[#44403C] shrink-0" />
            <span className="text-xs sm:text-sm text-[#1C1917] font-medium">
              Gunakan Mode Layar Penuh saat ujian (disarankan)
            </span>
          </label>

          <div className="space-y-2">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-[#16A34A]" />
                <p className="text-xs font-bold text-[#1C1917]">
                  Centang 3 Ikrar Kejujuran ({selectedSubject.shortName})
                </p>
              </div>
              <span className="font-mono-num text-xs font-bold text-[#15803D]">
                {checkedPledgeCount}/3
              </span>
            </div>

            {PLEDGE_TEXTS.map((text, idx) => (
              <label
                key={idx}
                className={`flex items-start gap-2.5 p-2.5 border cursor-pointer transition-colors ${
                  pledges[idx]
                    ? 'bg-[#DCFCE7]/50 border-[#16A34A]'
                    : 'bg-white border-[#2A241E]/25 hover:bg-[#FAF7F0]'
                }`}
              >
                <input
                  type="checkbox"
                  checked={pledges[idx]}
                  onChange={() => {
                    audioEngine.playClick();
                    onTogglePledge(idx as 0 | 1 | 2);
                  }}
                  className="w-4 h-4 mt-0.5 accent-[#16A34A] shrink-0"
                />
                <span className="text-xs sm:text-sm text-[#292524] leading-snug">{text}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Submit CTA */}
        <div className="space-y-2">
          <button
            type="button"
            disabled={!canStart}
            onClick={() => {
              audioEngine.playChestOpen();
              onStartExam();
            }}
            className="mc-btn mc-btn-emerald w-full py-3.5 px-5 text-sm sm:text-base font-bold flex items-center justify-center gap-2 disabled:opacity-45 disabled:cursor-not-allowed"
          >
            <Play className="w-4 h-4" />
            <span>
              Mulai {examMode === 'full' ? 'Simulasi Penuh (30 Soal)' : 'Latihan Cepat (10 Soal)'}
            </span>
          </button>

          {!canStart && (
            <p className="text-xs text-[#9A3412] text-center">
              Centang ketiga Ikrar Kejujuran di atas untuk memulai ujian {selectedSubject.shortName}.
            </p>
          )}
        </div>
      </section>
    </div>
  );
}
