import { useState } from 'react';
import { ShieldAlert, UserCheck, LockKeyhole, ArrowRight } from 'lucide-react';
import { audioEngine } from '../utils/audioEngine';

interface StudentEntranceGateProps {
  initialName: string;
  initialClass: string;
  onEnterStudentPortal: (name: string, studentClass: string) => void;
  onOpenTeacherPanel: () => void;
}

const CLASS_OPTIONS = ['8A', '8B', '8C', '8D', '8E', '8F', '8G', '8H', '8I'];

export function StudentEntranceGate({
  initialName,
  initialClass,
  onEnterStudentPortal,
  onOpenTeacherPanel,
}: StudentEntranceGateProps) {
  const [name, setName] = useState(initialName);
  const [studentClass, setStudentClass] = useState(initialClass);
  const [customClass, setCustomClass] = useState(
    initialClass && !CLASS_OPTIONS.includes(initialClass.toUpperCase()) ? initialClass : ''
  );
  const [error, setError] = useState('');

  const effectiveClass = (customClass.trim() || studentClass).trim().toUpperCase();
  const canProceed = name.trim().length >= 2 && effectiveClass.length >= 1;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim().length < 2) {
      setError('Tuliskan Nama Lengkapmu minimal 2 huruf terlebih dahulu.');
      audioEngine.playWarning();
      return;
    }
    if (!effectiveClass) {
      setError('Pilih salah satu kelas (8A, 8B, 8C, dst.) terlebih dahulu.');
      audioEngine.playWarning();
      return;
    }
    setError('');
    audioEngine.playChestOpen();
    onEnterStudentPortal(name.trim(), effectiveClass);
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-8 space-y-6">
      {/* Header Welcome Card */}
      <section className="mc-card overflow-hidden grid grid-cols-1 md:grid-cols-12 items-stretch">
        <div className="md:col-span-7 p-6 flex flex-col justify-between gap-4 bg-[#FAF7F0]">
          <div className="flex items-center gap-3.5">
            <img
              src="/assets/logo-maupintar.png"
              alt="Logo MauPintar Bimbingan Belajar"
              className="w-16 h-16 object-contain shrink-0"
              referrerPolicy="no-referrer"
            />
            <div>
              <p className="text-xs font-semibold text-[#15803D]">
                MauPintar Bimbingan Belajar · Sidoarjo
              </p>
              <h1 className="font-pixel text-lg sm:text-xl text-[#1C1917] leading-snug mt-0.5">
                Portal Ujian SAS Kelas 8
              </h1>
            </div>
          </div>

          <p className="text-sm text-[#44403C] leading-relaxed">
            Sebelum memilih mata pelajaran, isi <strong>Nama Lengkap</strong> dan pilih{' '}
            <strong>Kelas</strong> terlebih dahulu. Setelah masuk, kamu tinggal memilih mapel yang ingin dipelajari atau diujikan.
          </p>
        </div>

        <div className="md:col-span-5 relative min-h-[160px] bg-[#1E3A2F] border-t-2 md:border-t-0 md:border-l-2 border-[#2A241E]">
          <img
            src="/src/assets/images/minecraft_hero_banner_1795915851744.jpg"
            alt="Ilustrasi Belajar Minecraft MauPintar"
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-3 text-white">
            <p className="font-pixel text-[11px]">TANPA LOGIN GOOGLE · AUTO SIMPAN</p>
          </div>
        </div>
      </section>

      {/* AI Detector & Anti-Cheat Warning Banner */}
      <section className="mc-card bg-[#FEF2F2] border-[#DC2626] p-5 space-y-2.5">
        <div className="flex items-center gap-2.5 text-[#991B1B]">
          <ShieldAlert className="w-6 h-6 shrink-0" />
          <h2 className="font-pixel text-sm sm:text-base">
            PERINGATAN: AI DETECTOR & PENGAWAS KEJUJURAN AKTIF
          </h2>
        </div>
        <p className="text-xs sm:text-sm text-[#7F1D1D] leading-relaxed">
          <strong>Dilarang keras berbuat curang!</strong> Sistem ujian ini dilengkapi{' '}
          <strong>AI Detector & Pengawas Layar Otomatis</strong>. Semua aktivitas mencurigakan —
          termasuk berpindah tab/aplikasi, membuka asisten AI, melakukan split-screen, keluar dari mode layar penuh, serta salin/tempel (<em>copy-paste</em>) atau pintasan keyboard — akan{' '}
          <strong>langsung diblokir dan dicatat otomatis</strong> ke laporan guru beserta status kejujuranmu.
        </p>
      </section>

      {/* Mandatory Student Identity Gate Form */}
      <form onSubmit={handleSubmit} className="mc-card p-6 sm:p-7 space-y-6 bg-white">
        <div className="flex items-center gap-2.5 pb-3 border-b-2 border-[#2A241E]/15">
          <UserCheck className="w-5 h-5 text-[#15803D]" />
          <h2 className="font-pixel text-base text-[#1C1917]">
            Identitas Siswa (Wajib Diisi Sebelum Masuk)
          </h2>
        </div>

        <div>
          <label htmlFor="gate-student-name" className="block text-sm font-bold text-[#1C1917] mb-1.5">
            1. Nama Lengkap Siswa
          </label>
          <input
            id="gate-student-name"
            type="text"
            autoFocus
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              if (error) setError('');
            }}
            placeholder="Contoh: Nadia Putri Rahmawati"
            className="mc-input w-full px-3.5 py-3 text-sm sm:text-base"
          />
        </div>

        <div className="space-y-2.5">
          <label htmlFor="gate-custom-class" className="block text-sm font-bold text-[#1C1917]">
            2. Pilih Kelas (A, B, C, atau seterusnya)
          </label>

          <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
            {CLASS_OPTIONS.map((cls) => {
              const selected = !customClass.trim() && studentClass.toUpperCase() === cls;
              return (
                <button
                  key={cls}
                  type="button"
                  onClick={() => {
                    audioEngine.playBlockPlace();
                    setCustomClass('');
                    setStudentClass(cls);
                    if (error) setError('');
                  }}
                  className={`py-2.5 px-3 text-sm font-mono-num font-bold border-2 transition-transform ${
                    selected
                      ? 'bg-[#16A34A] text-white border-[#1C1917] shadow-[0_3px_0_#1C1917] -translate-y-0.5'
                      : 'bg-[#FAF7F0] text-[#1C1917] border-[#2A241E]/40 hover:border-[#1C1917]'
                  }`}
                >
                  Kelas {cls}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2 pt-1">
            <span className="text-xs font-semibold text-[#57534E] whitespace-nowrap">
              Kelas lain (mis. 8J / 8K):
            </span>
            <input
              id="gate-custom-class"
              type="text"
              value={customClass}
              onChange={(e) => {
                setCustomClass(e.target.value.toUpperCase());
                if (error) setError('');
              }}
              placeholder="Ketik kelas..."
              className="mc-input w-36 px-3 py-1.5 text-xs sm:text-sm"
            />
          </div>
        </div>

        {error && (
          <div className="p-3 bg-[#FEE2E2] border-2 border-[#DC2626] text-xs font-semibold text-[#991B1B]">
            {error}
          </div>
        )}

        <button
          type="submit"
          disabled={!canProceed}
          className="mc-btn mc-btn-emerald w-full py-3.5 px-5 text-sm sm:text-base font-bold flex items-center justify-center gap-2 disabled:opacity-45 disabled:cursor-not-allowed"
        >
          <span>Masuk & Pilih Mata Pelajaran</span>
          <ArrowRight className="w-4 h-4" />
        </button>

        <div className="pt-3 border-t border-[#2A241E]/15 flex items-center justify-between gap-3 text-xs text-[#57534E]">
          <span>Tidak perlu login Google atau password siswa.</span>
          <button
            type="button"
            onClick={() => {
              audioEngine.playClick();
              onOpenTeacherPanel();
            }}
            className="font-semibold text-[#15803D] hover:underline flex items-center gap-1 whitespace-nowrap shrink-0"
          >
            <LockKeyhole className="w-3.5 h-3.5" />
            <span>Masuk Panel Guru</span>
          </button>
        </div>
      </form>
    </div>
  );
}
