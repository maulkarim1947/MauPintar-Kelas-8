import { audioEngine } from '../utils/audioEngine';

export type AppView = 'home' | 'materials' | 'exam' | 'result' | 'teacher';

interface HeaderProps {
  currentView: AppView;
  examActive: boolean;
  studentEntered: boolean;
  onNavigate: (view: AppView) => void;
  onPrimaryAction: () => void;
}

export function Header({
  currentView,
  examActive,
  studentEntered,
  onNavigate,
  onPrimaryAction,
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
          <nav className="hidden md:flex items-center gap-7 text-sm font-semibold">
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
        <div className="flex md:hidden border-t border-[#2A241E]/15 px-4 py-2 gap-6 overflow-x-auto">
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
        </div>
      )}
    </header>
  );
}
