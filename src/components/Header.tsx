import { Printer } from 'lucide-react';
import { audioEngine } from '../utils/audioEngine';

export type AppView = 'home' | 'materials' | 'exam' | 'result' | 'teacher';

interface HeaderProps {
  currentView: AppView;
  examActive: boolean;
  studentEntered: boolean;
  onNavigate: (view: AppView) => void;
  onPrimaryAction: () => void;
  onOpenPrintModal?: () => void;
}

export function Header({
  currentView,
  examActive,
  studentEntered,
  onNavigate,
  onPrimaryAction,
  onOpenPrintModal,
}: HeaderProps) {
  const navItems: { id: AppView; label: string }[] = studentEntered
    ? [
        { id: 'home', label: 'Pilih Mapel' },
        { id: 'materials', label: 'Materi Inti' },
        { id: 'teacher', label: 'Panel Guru' },
      ]
    : [
        { id: 'home', label: 'Masuk Siswa' },
        { id: 'teacher', label: 'Panel Guru' },
      ];

  const primaryLabel = examActive
    ? 'Ujian Berlangsung'
    : !studentEntered
      ? currentView === 'teacher'
        ? 'Masuk Siswa'
        : 'Panel Guru'
      : currentView === 'materials'
        ? 'Lanjut Ujian'
        : 'Mulai Ujian';

  return (
    <header className="bg-[#FAF7F0] border-b-2 border-[#2A241E]">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between gap-8">
        {/* Zone 1: Logo + Wordmark */}
        <button
          type="button"
          disabled={examActive}
          onClick={() => {
            audioEngine.playClick();
            onNavigate('home');
          }}
          className="flex items-center gap-3 text-left whitespace-nowrap shrink-0 disabled:cursor-not-allowed"
        >
          <img
            src="/assets/logo-maupintar.png"
            alt="Logo MauPintar Bimbingan Belajar"
            className="w-9 h-9 sm:w-10 sm:h-10 object-contain shrink-0"
            referrerPolicy="no-referrer"
          />
          <span className="font-pixel text-base sm:text-lg text-[#1C1917] tracking-tight">
            MauPintar SAS 8
          </span>
        </button>

        {/* Zone 2: Clean navigation links */}
        {!examActive ? (
          <nav className="hidden md:flex items-center gap-6 text-sm font-semibold">
            {navItems.map((item) => {
              const isActive =
                currentView === item.id || (currentView === 'result' && item.id === 'home');
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    audioEngine.playClick();
                    onNavigate(item.id);
                  }}
                  className={`whitespace-nowrap shrink-0 pb-0.5 transition-colors border-b-2 ${
                    isActive
                      ? 'text-[#15803D] border-[#15803D]'
                      : 'text-[#44403C] border-transparent hover:text-[#1C1917] hover:border-[#A8A29E]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}

            {onOpenPrintModal && (
              <button
                type="button"
                onClick={() => {
                  audioEngine.playClick();
                  onOpenPrintModal();
                }}
                className="flex items-center gap-1.5 text-[#15803D] hover:text-[#166534] bg-[#DCFCE7] border border-[#16A34A] px-2.5 py-1 text-xs font-bold transition-all shadow-[0_1px_0_#16A34A] hover:shadow-none hover:translate-y-px"
                title="Cetak & Unduh Rangkuman Materi Lengkap (Maksimal 2 Halaman per Mapel)"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>Print Out Materi</span>
                <span className="text-[10px] bg-[#15803D] text-white px-1 py-0.5 font-mono">2 Hal</span>
              </button>
            )}
          </nav>
        ) : (
          <div className="hidden md:block text-xs font-semibold text-[#9A3412] whitespace-nowrap">
            Mode Ujian Aktif · AI Detector & Pengawas Layar Berjalan
          </div>
        )}

        {/* Zone 3: Single primary action */}
        <div className="shrink-0">
          <button
            type="button"
            disabled={examActive}
            onClick={() => {
              audioEngine.playClick();
              onPrimaryAction();
            }}
            className="mc-btn mc-btn-emerald px-4 py-2 text-xs sm:text-sm font-bold whitespace-nowrap shrink-0 disabled:opacity-70 disabled:cursor-not-allowed"
          >
            {primaryLabel}
          </button>
        </div>
      </div>

      {/* Mobile compact navigation */}
      {!examActive && (
        <div className="flex md:hidden border-t border-[#2A241E]/15 px-4 py-2 gap-4 overflow-x-auto items-center">
          {navItems.map((item) => {
            const isActive =
              currentView === item.id || (currentView === 'result' && item.id === 'home');
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  audioEngine.playClick();
                  onNavigate(item.id);
                }}
                className={`text-xs font-semibold whitespace-nowrap shrink-0 pb-0.5 border-b-2 ${
                  isActive ? 'text-[#15803D] border-[#15803D]' : 'text-[#57534E] border-transparent'
                }`}
              >
                {item.label}
              </button>
            );
          })}

          {onOpenPrintModal && (
            <button
              type="button"
              onClick={() => {
                audioEngine.playClick();
                onOpenPrintModal();
              }}
              className="flex items-center gap-1 text-[#15803D] bg-[#DCFCE7] border border-[#16A34A] px-2 py-1 text-[11px] font-bold shrink-0 whitespace-nowrap"
            >
              <Printer className="w-3 h-3" />
              <span>Print Out Materi</span>
            </button>
          )}
        </div>
      )}
    </header>
  );
}
