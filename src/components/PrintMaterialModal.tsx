import { useState } from 'react';
import {
  Printer,
  Download,
  FileText,
  CheckCircle2,
  X,
  ExternalLink,
  BookOpen,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import type { SubjectBank } from '../content/questions';
import {
  downloadPrintableBooklet,
  openPrintableBooklet,
} from '../utils/printMaterialsGenerator';
import { audioEngine } from '../utils/audioEngine';

interface PrintMaterialModalProps {
  isOpen: boolean;
  onClose: () => void;
  subjects: SubjectBank[];
  currentSubjectId?: string;
}

export function PrintMaterialModal({
  isOpen,
  onClose,
  subjects,
  currentSubjectId,
}: PrintMaterialModalProps) {
  const [downloadSuccess, setDownloadSuccess] = useState<string | null>(null);
  const [selectedSubId, setSelectedSubId] = useState<string>(
    currentSubjectId || subjects[0]?.id || ''
  );

  if (!isOpen) return null;

  const currentSubject = subjects.find((s) => s.id === selectedSubId) || subjects[0];

  const handleDownloadAll = () => {
    audioEngine.playClick();
    const result = downloadPrintableBooklet(subjects);
    if (result.success) {
      audioEngine.playXpOrb();
      setDownloadSuccess(result.filename);
    }
  };

  const handleDownloadSingle = () => {
    audioEngine.playClick();
    const result = downloadPrintableBooklet(subjects, selectedSubId);
    if (result.success) {
      audioEngine.playXpOrb();
      setDownloadSuccess(result.filename);
    }
  };

  const handleOpenPrintPreviewAll = () => {
    audioEngine.playClick();
    openPrintableBooklet(subjects);
  };

  const handleOpenPrintPreviewSingle = () => {
    audioEngine.playClick();
    openPrintableBooklet(subjects, selectedSubId);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
      <div className="relative w-full max-w-2xl bg-[#FAF7F0] border-3 border-[#2A241E] shadow-[0_8px_0_#2A241E] p-5 sm:p-7 space-y-5 animate-in fade-in zoom-in-95 duration-150 max-h-[90vh] overflow-y-auto">
        {/* Close Button */}
        <button
          type="button"
          onClick={() => {
            audioEngine.playClick();
            onClose();
          }}
          className="absolute top-4 right-4 p-1.5 text-[#57534E] hover:text-[#1C1917] hover:bg-[#E7E5E4] rounded transition-colors"
          aria-label="Tutup Modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="flex items-start gap-3.5 pr-8">
          <div className="p-3 bg-[#DCFCE7] border-2 border-[#16A34A] text-[#15803D] shrink-0">
            <Printer className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[11px] font-bold text-[#15803D] uppercase tracking-wider">
                Dokumen Resmi Cetak A4 · SAS Kelas 8
              </span>
              <span className="bg-[#FEF3C7] text-[#B45309] text-[10px] font-extrabold px-2 py-0.5 border border-[#B45309] rounded">
                Maks. 2 Hal / Mapel
              </span>
            </div>
            <h2 className="font-pixel text-lg sm:text-xl text-[#1C1917] mt-1">
              Print Out Materi Inti & Panduan SAS
            </h2>
            <p className="text-xs text-[#57534E] mt-0.5">
              Rujukan resmi Buku Paket Kemendikbudristek & Modul Guru MGMP Sidoarjo. Terintegrasi penuh dengan 30 Soal Ujian SAS MauPintar.
            </p>
          </div>
        </div>

        {/* Success Alert */}
        {downloadSuccess && (
          <div className="p-3.5 bg-[#DCFCE7] border-2 border-[#16A34A] text-[#14532D] text-xs font-semibold flex items-center gap-2.5 animate-in fade-in">
            <CheckCircle2 className="w-5 h-5 shrink-0 text-[#16A34A]" />
            <div>
              <p className="font-bold">File Berhasil Terunduh ke Perangkatmu!</p>
              <p className="text-[11px] font-mono text-[#15803D] mt-0.5 break-all">
                {downloadSuccess}
              </p>
              <p className="text-[10px] text-[#44403C] mt-1">
                Buka file tersebut di browser HP/Laptop untuk langsung membaca atau klik tombol "Cetak / Simpan PDF" di bagian atas halaman untuk mencetak A4 bolak-balik.
              </p>
            </div>
          </div>
        )}

        {/* Main Option 1: Complete 1-File All Subjects Download */}
        <div className="p-4 bg-white border-2 border-[#15803D] shadow-[0_3px_0_#15803D] space-y-3">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <div className="flex items-center gap-2">
                <span className="font-pixel text-sm text-[#14532D]">
                  🌟 UNDUH 1 FILE LENGKAP ({subjects.length} MATA PELAJARAN)
                </span>
                <span className="bg-[#15803D] text-white text-[9px] font-bold px-1.5 py-0.5 rounded">
                  Rekomendasi
                </span>
              </div>
              <p className="text-xs text-[#57534E] mt-1 leading-relaxed">
                Tepat 1 file berisi seluruh {subjects.length} mata pelajaran ({subjects.length * 2} halaman A4). Setiap mata pelajaran disusun pas 2 halaman bolak-balik (duplex), mencakup definisi resmi, tabel komparasi, rumus penting, strategi lolos 30 soal SAS, dan stempel pengaman anti-AI tamper.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-2.5 pt-1">
            <button
              type="button"
              onClick={handleDownloadAll}
              className="mc-btn mc-btn-emerald px-4 py-2.5 text-xs sm:text-sm font-bold flex items-center gap-2"
            >
              <Download className="w-4 h-4" />
              <span>Unduh 1 File Lengkap ({subjects.length} Mapel)</span>
            </button>
            <button
              type="button"
              onClick={handleOpenPrintPreviewAll}
              className="mc-btn mc-btn-stone px-3.5 py-2 text-xs font-bold flex items-center gap-1.5"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span>Buka Print Preview PDF</span>
            </button>
          </div>
        </div>

        {/* Main Option 2: Single Subject Download */}
        <div className="p-4 bg-white border-2 border-[#2A241E] space-y-3">
          <div>
            <span className="font-pixel text-xs sm:text-sm text-[#1C1917]">
              📄 UNDUH PRINT OUT PER MATA PELAJARAN (PAS 2 HALAMAN)
            </span>
            <p className="text-xs text-[#57534E] mt-1">
              Ingin mencetak mapel tertentu saja? Pilih mata pelajaran di bawah (menghasilkan pas 1 lembar A4 bolak-balik / 2 halaman).
            </p>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-3">
            <select
              value={selectedSubId}
              onChange={(e) => setSelectedSubId(e.target.value)}
              className="mc-input px-3 py-2 text-xs font-semibold flex-1"
            >
              {subjects.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.name} ({s.shortName})
                </option>
              ))}
            </select>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={handleDownloadSingle}
                className="mc-btn mc-btn-diamond px-3.5 py-2 text-xs font-bold flex items-center gap-1.5"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Unduh ({currentSubject.shortName})</span>
              </button>
              <button
                type="button"
                onClick={handleOpenPrintPreviewSingle}
                className="mc-btn mc-btn-stone px-3 py-2 text-xs font-bold flex items-center gap-1"
                title="Buka Print Preview"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>Cetak</span>
              </button>
            </div>
          </div>
        </div>

        {/* Feature Highlights Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-1 text-xs">
          <div className="p-2.5 bg-white border border-[#2A241E]/20 space-y-1">
            <span className="font-bold text-[#15803D] flex items-center gap-1.5 text-[11px]">
              <BookOpen className="w-3.5 h-3.5" />
              <span>Standar Kemendikbud</span>
            </span>
            <p className="text-[10px] text-[#57534E] leading-relaxed">
              Disusun dari Buku Siswa Resmi Kemendikbudristek & Modul MGMP Sidoarjo.
            </p>
          </div>

          <div className="p-2.5 bg-white border border-[#2A241E]/20 space-y-1">
            <span className="font-bold text-[#1D4ED8] flex items-center gap-1.5 text-[11px]">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Tembus 30 Soal SAS</span>
            </span>
            <p className="text-[10px] text-[#57534E] leading-relaxed">
              Memuat panduan indikator, kunci konsep, dan jebakan pada bank 30 soal SAS.
            </p>
          </div>

          <div className="p-2.5 bg-white border border-[#2A241E]/20 space-y-1">
            <span className="font-bold text-[#B45309] flex items-center gap-1.5 text-[11px]">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Pengaman Stempel</span>
            </span>
            <p className="text-[10px] text-[#57534E] leading-relaxed">
              Dilengkapi stempel resmi MauPintar dan cap verifikasi anti AI-tamper.
            </p>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="flex justify-end pt-2 border-t border-[#2A241E]/15">
          <button
            type="button"
            onClick={() => {
              audioEngine.playClick();
              onClose();
            }}
            className="mc-btn mc-btn-stone px-4 py-2 text-xs font-bold"
          >
            Tutup Jendela
          </button>
        </div>
      </div>
    </div>
  );
}
