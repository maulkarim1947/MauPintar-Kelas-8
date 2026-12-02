import {
  Volume2,
  ArrowRight,
  ArrowLeft,
  BookOpenCheck,
  Lightbulb,
  ExternalLink,
  Link2,
  Sparkles,
  Printer,
  FileText,
} from 'lucide-react';
import type { SubjectBank } from '../content/questions';
import { STUDY_MATERIALS } from '../content/studyMaterials';
import { audioEngine } from '../utils/audioEngine';
import { RichText } from './RichText';

interface StudyMaterialViewProps {
  subjects: SubjectBank[];
  selectedSubjectId: string;
  onSelectSubject: (id: string) => void;
  onProceedToExamSetup: () => void;
  onOpenPrintModal?: () => void;
}

export function StudyMaterialView({
  subjects,
  selectedSubjectId,
  onSelectSubject,
  onProceedToExamSetup,
  onOpenPrintModal,
}: StudyMaterialViewProps) {
  const subject = subjects.find((s) => s.id === selectedSubjectId) || subjects[0];
  const material = STUDY_MATERIALS[subject.id];

  return (
    <div className="max-w-5xl mx-auto px-4 py-6 space-y-5">
      {/* Top bar & simple subject selector */}
      <div className="mc-card p-4 sm:p-5 bg-[#FAF7F0] space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <p className="text-xs font-semibold text-[#15803D]">
              {material?.curriculumTag || 'Kurikulum Merdeka · Kelas VIII'}
            </p>
            <h1 className="font-pixel text-lg sm:text-xl text-[#1C1917] mt-0.5">
              Materi Inti: {subject.name}
            </h1>
          </div>

          <button
            type="button"
            onClick={() => {
              audioEngine.playClick();
              onProceedToExamSetup();
            }}
            className="mc-btn mc-btn-emerald px-4 py-2 text-xs sm:text-sm font-bold flex items-center gap-1.5 whitespace-nowrap shrink-0"
          >
            <span>Lanjut Mulai Ujian</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <p className="text-sm text-[#44403C] leading-relaxed">{material?.overview}</p>

        <div className="flex flex-col sm:flex-row sm:items-center gap-2 pt-3 border-t border-[#2A241E]/15">
          <label
            htmlFor="material-subject-select"
            className="text-xs font-bold text-[#1C1917] whitespace-nowrap"
          >
            Ganti Pelajaran:
          </label>
          <select
            id="material-subject-select"
            value={subject.id}
            onChange={(e) => {
              audioEngine.playBlockPlace();
              onSelectSubject(e.target.value);
            }}
            className="mc-input px-3 py-2 text-xs sm:text-sm font-semibold max-w-xs"
          >
            {subjects.map((s) => (
              <option key={s.id} value={s.id}>
                {s.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Print Out Materi Banner (Max 2 pages per subject / 1 file all 10 subjects) */}
      {onOpenPrintModal && (
        <div className="mc-card p-4 sm:p-5 bg-gradient-to-r from-[#DCFCE7] to-[#FEF3C7] border-2 border-[#16A34A] flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-[0_3px_0_#16A34A]">
          <div className="flex items-start gap-3 min-w-0">
            <div className="p-2.5 bg-white border-2 border-[#16A34A] text-[#15803D] shrink-0 mt-0.5">
              <Printer className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <span className="font-pixel text-xs sm:text-sm text-[#14532D]">
                  Print Out Materi Siap Cetak (A4 Duplex)
                </span>
                <span className="bg-[#15803D] text-white text-[10px] font-bold px-2 py-0.5 rounded">
                  Maks. 2 Hal / Mapel
                </span>
              </div>
              <p className="text-xs text-[#292524] mt-1 leading-relaxed">
                Unduh 1 file lengkap seluruh {subjects.length} mata pelajaran ({subjects.length * 2} hal) atau cetak khusus {subject.shortName} (pas 2 halaman bolak-balik). Memuat rumus resmi Kemendikbud, tabel komparasi, dan strategi tembus 30 soal SAS.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => {
                audioEngine.playClick();
                onOpenPrintModal();
              }}
              className="mc-btn mc-btn-emerald px-4 py-2.5 text-xs sm:text-sm font-bold flex items-center gap-1.5 whitespace-nowrap shadow-[0_2px_0_#14532D]"
            >
              <FileText className="w-4 h-4" />
              <span>Buka Menu Print Out</span>
            </button>
          </div>
        </div>
      )}

      {/* Chapter sections */}
      <div className="space-y-5">
        {material?.sections.map((section) => (
          <article key={section.id} className="mc-card p-5 sm:p-6 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b-2 border-[#2A241E]/15">
              <h2 className="font-pixel text-sm sm:text-base text-[#1C1917]">
                {section.chapterTitle}
              </h2>
              <button
                type="button"
                onClick={() => {
                  audioEngine.playClick();
                  audioEngine.speak(
                    section.speechText,
                    subject.lang,
                    `${subject.shortName} · ${section.chapterTitle}`
                  );
                }}
                className="mc-btn mc-btn-diamond px-3.5 py-2 text-xs font-bold flex items-center gap-1.5 whitespace-nowrap shrink-0"
              >
                <Volume2 className="w-3.5 h-3.5" />
                <span>Bacakan Materi</span>
              </button>
            </div>

            {/* Full-width block: Konsep Inti, Pengertian & Tabel Karakteristik Resmi Kemendikbud */}
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2 border-b border-[#2A241E]/15 pb-2">
                <h3 className="text-xs sm:text-sm font-bold text-[#15803D] flex items-center gap-2">
                  <BookOpenCheck className="w-4 h-4 text-[#15803D]" />
                  <span>Konsep Pokok, Pengertian Resmi & Tabel Karakteristik Kemendikbud</span>
                </h3>
                <span className="text-[11px] font-semibold text-[#57534E] hidden sm:inline">
                  Tabel Komparasi & Indikator SAS
                </span>
              </div>

              <div className="space-y-3">
                {section.summaryPoints.map((pt, i) => (
                  <div
                    key={i}
                    className="bg-white p-3.5 sm:p-4 border-2 border-[#2A241E]/20 rounded-sm shadow-[0_2px_0_rgba(42,36,30,0.06)]"
                  >
                    <RichText text={pt} />
                  </div>
                ))}
              </div>
            </div>

            {/* Bottom 2-column grid for Formulas/Rules & Key Examples/Thinking Pattern */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
              <div className="p-4 bg-[#FAF7F0] border-2 border-[#2A241E]/25 space-y-2.5">
                <h3 className="text-xs font-bold text-[#92400E] flex items-center gap-1.5">
                  <span className="w-2 h-2 bg-[#D97706] inline-block rounded-full"></span>
                  <span>Rumus Pasti, Kaidah Bahasa / Tajwid & Aturan Soal</span>
                </h3>
                <ul className="space-y-2 text-xs sm:text-sm text-[#292524] leading-relaxed">
                  {section.formulasOrRules.map((rule, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="font-mono-num text-xs font-bold text-[#B45309] mt-0.5 shrink-0">
                        •
                      </span>
                      <div className="min-w-0 flex-1">
                        <RichText text={rule} />
                      </div>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-3">
                {section.keyExamples && section.keyExamples.length > 0 && (
                  <div className="p-3.5 bg-[#EFF6FF] border-2 border-[#1D4ED8]/40 space-y-1.5">
                    <p className="text-xs font-bold text-[#1E40AF] flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5 text-[#2563EB]" />
                      <span>Contoh Soal SAS Sidoarjo & Kunci Cepat</span>
                    </p>
                    <ul className="space-y-1.5 text-xs sm:text-sm text-[#1E3A8A] leading-relaxed">
                      {section.keyExamples.map((ex, i) => (
                        <li key={i} className="flex items-start gap-1.5">
                          <span className="shrink-0">•</span>
                          <div className="min-w-0 flex-1">
                            <RichText text={ex} />
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <div className="p-3.5 bg-[#FEF9C3] border-2 border-[#CA8A04] space-y-1">
                  <p className="text-xs font-bold text-[#854D0E] flex items-center gap-1.5">
                    <Lightbulb className="w-4 h-4 text-[#CA8A04]" />
                    <span>Strategi Cepat Menjawab Soal</span>
                  </p>
                  <RichText
                    text={section.thinkingPattern}
                    className="text-xs sm:text-sm text-[#422006] leading-relaxed"
                  />
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Verified Web Sources Box */}
      {material?.sources && material.sources.length > 0 && (
        <section className="mc-card p-5 bg-[#FAF7F0] space-y-3">
          <div className="flex items-center gap-2 text-[#1C1917]">
            <Link2 className="w-4 h-4 text-[#15803D]" />
            <h3 className="font-pixel text-sm">
              Sumber Buku & Artikel Referensi ({subject.shortName})
            </h3>
          </div>
          <p className="text-xs text-[#57534E]">
            Materi disusun sesuai CP Fase D, ATP Kelas VIII, Buku Paket Terbaru Kemendikdasmen (SIBI), Erlangga, Ruangguru, Zenius & Arahan Kab. Sidoarjo TA 2026/2027 serta artikel edukasi terverifikasi berikut:
          </p>
          <ul className="space-y-2">
            {material.sources.map((src, i) => (
              <li
                key={i}
                className="p-3 bg-white border border-[#2A241E]/25 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
              >
                <div className="min-w-0">
                  <p className="text-xs sm:text-sm font-bold text-[#1C1917]">{src.title}</p>
                  <p className="text-xs text-[#57534E]">{src.publisher}</p>
                </div>
                <a
                  href={src.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-semibold text-[#15803D] hover:underline flex items-center gap-1 shrink-0"
                >
                  <span>Buka Artikel</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* Bottom CTA */}
      <div className="mc-card-stone p-5 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <h3 className="font-pixel text-sm text-[#1C1917]">
            Sudah Paham Materi {subject.shortName}?
          </h3>
          <p className="text-xs sm:text-sm text-[#57534E] mt-1">
            Klik tombol di samping untuk memilih mode dan memulai ujian.
          </p>
        </div>
        <div className="flex items-center gap-2.5 flex-wrap sm:flex-nowrap shrink-0">
          {onOpenPrintModal && (
            <button
              type="button"
              onClick={() => {
                audioEngine.playClick();
                onOpenPrintModal();
              }}
              className="mc-btn mc-btn-stone px-4 py-3 text-xs sm:text-sm font-bold flex items-center gap-1.5 whitespace-nowrap"
            >
              <Printer className="w-4 h-4 text-[#15803D]" />
              <span>Print Out Materi</span>
            </button>
          )}
          <button
            type="button"
            onClick={() => {
              audioEngine.playChestOpen();
              onProceedToExamSetup();
            }}
            className="mc-btn mc-btn-emerald px-5 py-3 text-sm font-bold flex items-center gap-2 whitespace-nowrap"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Mulai Ujian {subject.shortName}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
