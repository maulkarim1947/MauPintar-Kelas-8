import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Clock,
  ChevronLeft,
  ChevronRight,
  Send,
  ShieldAlert,
  Volume2,
  Maximize2,
  AlertTriangle,
  CheckCircle2,
} from 'lucide-react';
import type { SubjectBank } from '../content/questions';
import type {
  ActiveExamSession,
  ExamSubmission,
  HonestyStatus,
  OptionKey,
  ViolationEvent,
} from '../types';
import { audioEngine } from '../utils/audioEngine';
import { formatMathText, stripMathForSpeech } from '../utils/mathText';
import { RichText } from './RichText';

interface ExamSessionProps {
  session: ActiveExamSession;
  subject: SubjectBank;
  onUpdateSession: (next: ActiveExamSession) => void;
  onFinishExam: (submission: ExamSubmission) => void;
}

const DISPLAY_LETTERS: OptionKey[] = ['A', 'B', 'C', 'D'];

export function computeHonestyStatus(total: number): HonestyStatus {
  if (total === 0) return 'Jujur Penuh';
  if (total <= 2) return 'Perlu Perhatian';
  return 'Pelanggaran Fokus';
}

export function ExamSession({
  session,
  subject,
  onUpdateSession,
  onFinishExam,
}: ExamSessionProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showSubmitModal, setShowSubmitModal] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [warningBanner, setWarningBanner] = useState<string | null>(null);

  const sessionRef = useRef(session);
  sessionRef.current = session;

  const isSubmittingRef = useRef(false);
  const lastViolationAtRef = useRef<number>(0);
  const enteredFullscreenRef = useRef<boolean>(false);
  const baselineViewportRef = useRef<{ w: number; h: number }>({
    w: typeof window !== 'undefined' ? window.innerWidth : 1280,
    h: typeof window !== 'undefined' ? window.innerHeight : 720,
  });

  const questionsMap = useMemo(() => {
    const map = new Map<number, (typeof subject.questions)[number]>();
    for (const q of subject.questions) {
      map.set(q.number, q);
    }
    return map;
  }, [subject.questions]);

  const activeOrigNum = session.questionNumbers[currentIndex];
  const activeQuestion = questionsMap.get(activeOrigNum);
  const optionOrder = session.optionOrderMap[activeOrigNum] || DISPLAY_LETTERS;
  const selectedOriginalKey = session.answers[activeOrigNum];

  const totalQuestions = session.questionNumbers.length;
  const answeredCount = Object.keys(session.answers).length;
  const unansweredIndices = useMemo(() => {
    return session.questionNumbers
      .map((qNum, idx) => (session.answers[qNum] ? null : idx + 1))
      .filter((v): v is number => v !== null);
  }, [session.questionNumbers, session.answers]);

  const totalViolations =
    session.violations.tabBlurCount +
    session.violations.splitFullscreenCount +
    session.violations.copyShortcutCount;
  const honestyStatus = computeHonestyStatus(totalViolations);

  const speakQuestion = useCallback(
    (idx: number) => {
      const origNum = sessionRef.current.questionNumbers[idx];
      const q = questionsMap.get(origNum);
      if (!q) return;
      const order = sessionRef.current.optionOrderMap[origNum] || DISPLAY_LETTERS;
      const prefix = subject.lang === 'en-US' ? `Question ${idx + 1}. ` : `Soal nomor ${idx + 1}. `;
      const optsText = order
        .map((origKey, optIdx) => `${DISPLAY_LETTERS[optIdx]}. ${stripMathForSpeech(q.options[origKey])}`)
        .join('. ');
      audioEngine.speak(
        `${prefix}${stripMathForSpeech(q.question)}. ${optsText}`,
        subject.lang,
        `Soal ${idx + 1}`
      );
    },
    [questionsMap, subject.lang]
  );

  // Auto-dubbing when question changes if enabled
  useEffect(() => {
    if (audioEngine.getState().autoDubbing) {
      speakQuestion(currentIndex);
    }
  }, [currentIndex, speakQuestion]);

  // Enter fullscreen if requested
  useEffect(() => {
    if (session.fullscreenRequested && document.documentElement.requestFullscreen) {
      document.documentElement
        .requestFullscreen()
        .then(() => {
          enteredFullscreenRef.current = true;
          setTimeout(() => {
            baselineViewportRef.current = {
              w: window.innerWidth,
              h: window.innerHeight,
            };
          }, 400);
        })
        .catch(() => {
          // Browser may block fullscreen if not triggered directly; continue safely
        });
    } else {
      baselineViewportRef.current = {
        w: window.innerWidth,
        h: window.innerHeight,
      };
    }
  }, [session.fullscreenRequested]);

  const recordViolation = useCallback(
    (category: ViolationEvent['category'], detail: string) => {
      if (isSubmittingRef.current) return;
      const now = Date.now();
      if (now - lastViolationAtRef.current < 1500) {
        return; // 1.5s debounce prevents double-counting simultaneous blur + visibility events
      }
      lastViolationAtRef.current = now;

      const cur = sessionRef.current;
      const nextViolations = { ...cur.violations };
      if (category === 'tab_blur') nextViolations.tabBlurCount += 1;
      if (category === 'split_fullscreen') nextViolations.splitFullscreenCount += 1;
      if (category === 'copy_shortcut') nextViolations.copyShortcutCount += 1;

      const newLog: ViolationEvent = {
        id: `${now}-${Math.random().toString(36).slice(2, 6)}`,
        timestamp: new Date().toLocaleTimeString('id-ID'),
        category,
        detail,
      };

      const nextSession: ActiveExamSession = {
        ...cur,
        violations: nextViolations,
        violationLogs: [newLog, ...cur.violationLogs].slice(0, 30),
      };
      onUpdateSession(nextSession);

      setWarningBanner(`Peringatan Kejujuran: ${detail} Tercatat otomatis oleh pengawas.`);
      audioEngine.playWarning();
      audioEngine.speak(
        `Peringatan kejujuran! ${detail}. Aktivitas ini dicatat pada laporan ujian.`,
        'id-ID',
        'Peringatan Pengawas'
      );
    },
    [onUpdateSession]
  );

  // Full anti-cheat listeners
  useEffect(() => {
    const onVisibilityChange = () => {
      if (document.hidden) {
        recordViolation('tab_blur', 'Berpindah tab atau meminimalkan jendela ujian.');
      }
    };

    const onWindowBlur = () => {
      recordViolation('tab_blur', 'Kehilangan fokus jendela atau membuka aplikasi lain.');
    };

    const onFullscreenChange = () => {
      if (enteredFullscreenRef.current && !document.fullscreenElement && !isSubmittingRef.current) {
        recordViolation('split_fullscreen', 'Keluar dari Mode Layar Penuh saat ujian berlangsung.');
      }
      setTimeout(() => {
        baselineViewportRef.current = {
          w: window.innerWidth,
          h: window.innerHeight,
        };
      }, 300);
    };

    const onResize = () => {
      const base = baselineViewportRef.current;
      if (base.w <= 0 || base.h <= 0) return;
      const widthDrop = (base.w - window.innerWidth) / base.w;
      const heightDrop = (base.h - window.innerHeight) / base.h;
      if (widthDrop >= 0.22 || heightDrop >= 0.28) {
        recordViolation(
          'split_fullscreen',
          'Perubahan ukuran layar drastis atau mode split-screen terdeteksi.'
        );
      }
    };

    const blockClipboard = (e: Event) => {
      e.preventDefault();
      recordViolation('copy_shortcut', 'Upaya menyalin, memotong, menempel, atau menyeret teks diblokir.');
    };

    const blockContextMenu = (e: MouseEvent) => {
      e.preventDefault();
      recordViolation('copy_shortcut', 'Klik kanan diblokir selama ujian berlangsung.');
    };

    const onKeyDown = (e: KeyboardEvent) => {
      const key = e.key.toLowerCase();
      const ctrlOrMeta = e.ctrlKey || e.metaKey;

      const isDevTools =
        e.key === 'F12' ||
        (ctrlOrMeta && e.shiftKey && ['i', 'j', 'c'].includes(key)) ||
        (e.metaKey && e.altKey && ['i', 'j', 'c'].includes(key));

      const isBlockedShortcut =
        e.key === 'PrintScreen' ||
        (ctrlOrMeta && ['c', 'x', 'v', 'a', 'p', 's', 'u'].includes(key));

      if (isDevTools || isBlockedShortcut) {
        e.preventDefault();
        e.stopPropagation();
        recordViolation(
          'copy_shortcut',
          `Pintasan terlarang (${e.key === 'PrintScreen' ? 'PrintScreen' : e.key.toUpperCase()}) diblokir.`
        );
      }
    };

    document.addEventListener('visibilitychange', onVisibilityChange);
    window.addEventListener('blur', onWindowBlur);
    document.addEventListener('fullscreenchange', onFullscreenChange);
    window.addEventListener('resize', onResize);
    document.addEventListener('copy', blockClipboard);
    document.addEventListener('cut', blockClipboard);
    document.addEventListener('paste', blockClipboard);
    document.addEventListener('dragstart', blockClipboard);
    document.addEventListener('contextmenu', blockContextMenu);
    window.addEventListener('keydown', onKeyDown, true);

    return () => {
      document.removeEventListener('visibilitychange', onVisibilityChange);
      window.removeEventListener('blur', onWindowBlur);
      document.removeEventListener('fullscreenchange', onFullscreenChange);
      window.removeEventListener('resize', onResize);
      document.removeEventListener('copy', blockClipboard);
      document.removeEventListener('cut', blockClipboard);
      document.removeEventListener('paste', blockClipboard);
      document.removeEventListener('dragstart', blockClipboard);
      document.removeEventListener('contextmenu', blockContextMenu);
      window.removeEventListener('keydown', onKeyDown, true);
    };
  }, [recordViolation]);

  // Countdown timer
  const handleFinalSubmit = useCallback(async () => {
    if (isSubmittingRef.current) return;
    isSubmittingRef.current = true;
    setIsSubmitting(true);
    setShowSubmitModal(false);

    const cur = sessionRef.current;
    const correctList: number[] = [];
    const wrongList: number[] = [];

    cur.questionNumbers.forEach((origNum, idx) => {
      const displayNo = idx + 1;
      const q = questionsMap.get(origNum);
      const userAns = cur.answers[origNum];
      if (q && userAns === q.correctKey) {
        correctList.push(displayNo);
      } else {
        wrongList.push(displayNo);
      }
    });

    const totalQ = cur.questionNumbers.length;
    const score = Math.round((correctList.length / totalQ) * 100);
    const totalV =
      cur.violations.tabBlurCount +
      cur.violations.splitFullscreenCount +
      cur.violations.copyShortcutCount;
    const status = computeHonestyStatus(totalV);

    const violationSummary =
      totalV === 0
        ? 'Tidak ada pelanggaran (0)'
        : `Keluar Tab/Aplikasi: ${cur.violations.tabBlurCount}, Split-Screen/Keluar Fullscreen: ${cur.violations.splitFullscreenCount}, Salin/Tempel/Pintasan: ${cur.violations.copyShortcutCount}`;

    const isReady = score >= 75 && totalV === 0;
    const readinessStatus = isReady
      ? 'Siap Ujian Besok! (Pertahankan prestasi gemilangmu)'
      : 'Perlu Belajar Lagi & Lebih Teliti (Ayo pelajari Materi Inti)';

    let attemptNumber = 1;
    const historyKey = 'maupintar_sas8_submissions_history';
    try {
      const rawHist = localStorage.getItem(historyKey);
      if (rawHist) {
        const hist = JSON.parse(rawHist) as ExamSubmission[];
        const sameStudentSubject = hist.filter(
          (h) =>
            h.studentName.trim().toLowerCase() === cur.studentName.trim().toLowerCase() &&
            h.studentClass.trim().toLowerCase() === cur.studentClass.trim().toLowerCase() &&
            h.subjectId === cur.subjectId
        );
        attemptNumber = sameStudentSubject.length + 1;
      }
    } catch {
      // Ignore
    }

    const payload: ExamSubmission = {
      sessionId: cur.sessionId,
      submittedAt: new Date().toISOString(),
      studentName: cur.studentName,
      studentClass: cur.studentClass,
      subjectId: cur.subjectId,
      subjectName: cur.subjectName,
      mode: cur.mode,
      modeLabel: cur.mode === 'quick' ? 'Latihan Cepat (10 Soal)' : 'Simulasi Penuh (30 Soal)',
      totalQuestions: totalQ,
      correctCount: correctList.length,
      wrongCount: wrongList.length,
      score,
      kkmPassed: score >= 75,
      kkmStatus: score >= 75 ? 'Tuntas (KKM >= 75)' : 'Belum Tuntas (< 75)',
      correctNumbers: correctList.length > 0 ? correctList.join(', ') : '-',
      wrongNumbers: wrongList.length > 0 ? wrongList.join(', ') : '-',
      totalViolations: totalV,
      violations: cur.violations,
      violationSummary,
      honestyStatus: status,
      durationUsedSeconds: Math.max(1, cur.durationSeconds - cur.remainingSeconds),
      attemptNumber,
      readinessStatus,
      syncedToSheet: false,
    };

    try {
      const rawHist = localStorage.getItem(historyKey);
      const hist = rawHist ? (JSON.parse(rawHist) as ExamSubmission[]) : [];
      hist.unshift(payload);
      localStorage.setItem(historyKey, JSON.stringify(hist.slice(0, 50)));
    } catch {
      // Ignore
    }

    try {
      if (document.fullscreenElement && document.exitFullscreen) {
        await document.exitFullscreen().catch(() => {});
      }
      const res = await fetch('/api/exam/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      if (res.ok) {
        const data = (await res.json()) as { submission?: ExamSubmission };
        audioEngine.playXpOrb();
        onFinishExam(data.submission || payload);
        return;
      }
    } catch {
      // Fallback to local result display if offline
    }
    audioEngine.playXpOrb();
    onFinishExam(payload);
  }, [questionsMap, onFinishExam]);

  useEffect(() => {
    const timer = setInterval(() => {
      const cur = sessionRef.current;
      if (isSubmittingRef.current) return;
      if (cur.remainingSeconds <= 1) {
        clearInterval(timer);
        handleFinalSubmit();
        return;
      }
      onUpdateSession({
        ...cur,
        remainingSeconds: cur.remainingSeconds - 1,
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [onUpdateSession, handleFinalSubmit]);

  const handleSelectOption = (originalOptionKey: OptionKey) => {
    if (isSubmitting) return;
    audioEngine.playBlockPlace();
    const nextSession: ActiveExamSession = {
      ...session,
      answers: {
        ...session.answers,
        [activeOrigNum]: originalOptionKey,
      },
    };
    onUpdateSession(nextSession);

    // Auto-save to server immediately on every answer click
    fetch('/api/exam/progress', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(nextSession),
    }).catch(() => {});
  };

  const mins = Math.floor(session.remainingSeconds / 60);
  const secs = session.remainingSeconds % 60;
  const timeLow = session.remainingSeconds <= 180;

  if (!activeQuestion) return null;

  return (
    <div className="max-w-6xl mx-auto px-4 py-5 space-y-5 select-none">
      {/* Warning banner from proctor */}
      {warningBanner && (
        <div className="mc-card bg-[#FEE2E2] border-[#DC2626] p-3.5 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 text-xs sm:text-sm font-semibold text-[#991B1B]">
            <ShieldAlert className="w-5 h-5 shrink-0" />
            <span>{warningBanner}</span>
          </div>
          <button
            type="button"
            onClick={() => setWarningBanner(null)}
            className="text-xs font-bold text-[#991B1B] underline shrink-0"
          >
            Tutup
          </button>
        </div>
      )}

      {/* Top Exam Status Bar */}
      <div className="mc-card p-4 bg-[#FAF7F0] flex flex-wrap items-center justify-between gap-4">
        <div className="space-y-0.5">
          <p className="text-xs font-semibold text-[#15803D]">
            {subject.name} · {session.mode === 'quick' ? 'Latihan Cepat' : 'Simulasi Penuh'}
          </p>
          <p className="text-sm font-bold text-[#1C1917]">
            {session.studentName} · Kelas {session.studentClass}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {!document.fullscreenElement && session.fullscreenRequested && (
            <button
              type="button"
              onClick={() => {
                document.documentElement.requestFullscreen?.().catch(() => {});
              }}
              className="mc-btn mc-btn-stone px-3 py-1.5 text-xs font-semibold flex items-center gap-1.5"
            >
              <Maximize2 className="w-3.5 h-3.5" />
              <span>Masuk Layar Penuh</span>
            </button>
          )}

          <div
            className={`px-3.5 py-2 border-2 font-mono-num text-sm font-bold flex items-center gap-2 ${
              timeLow
                ? 'bg-[#FEE2E2] border-[#DC2626] text-[#991B1B]'
                : 'bg-white border-[#2A241E] text-[#1C1917]'
            }`}
          >
            <Clock className="w-4 h-4" />
            <span>
              {String(mins).padStart(2, '0')}:{String(secs).padStart(2, '0')}
            </span>
          </div>

          <button
            type="button"
            disabled={isSubmitting}
            onClick={() => {
              audioEngine.playClick();
              if (unansweredIndices.length > 0) {
                setShowSubmitModal(true);
              } else {
                handleFinalSubmit();
              }
            }}
            className="mc-btn mc-btn-emerald px-4 py-2 text-xs sm:text-sm font-bold flex items-center gap-1.5"
          >
            <Send className="w-4 h-4" />
            <span>{isSubmitting ? 'Menyimpan...' : 'Kumpulkan'}</span>
          </button>
        </div>
      </div>

      {/* Main 2-column exam layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Question Card */}
        <div className="lg:col-span-8 mc-card p-5 sm:p-7 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b-2 border-[#2A241E]/15">
            <span className="font-pixel text-sm sm:text-base text-[#1C1917]">
              Soal {currentIndex + 1} dari {totalQuestions}
            </span>
            <button
              type="button"
              onClick={() => {
                audioEngine.playClick();
                speakQuestion(currentIndex);
              }}
              className="mc-btn mc-btn-diamond px-3 py-1.5 text-xs font-bold flex items-center gap-1.5"
            >
              <Volume2 className="w-3.5 h-3.5" />
              <span>Bacakan Soal</span>
            </button>
          </div>

          <RichText
            text={activeQuestion.question}
            className="text-base sm:text-lg text-[#1C1917] font-medium leading-relaxed"
          />

          {/* Shuffled Options A, B, C, D */}
          <div className="space-y-3">
            {optionOrder.map((origKey, optIdx) => {
              const displayLetter = DISPLAY_LETTERS[optIdx];
              const isSelected = selectedOriginalKey === origKey;
              return (
                <button
                  key={origKey}
                  type="button"
                  onClick={() => handleSelectOption(origKey)}
                  className={`w-full text-left p-4 border-2 flex items-start gap-3.5 transition-colors ${
                    isSelected
                      ? 'bg-[#DCFCE7] border-[#16A34A] shadow-[0_3px_0_#166534]'
                      : 'bg-[#FAF7F0] border-[#2A241E] hover:bg-white'
                  }`}
                >
                  <span
                    className={`w-8 h-8 flex items-center justify-center font-mono-num text-sm font-bold border-2 shrink-0 ${
                      isSelected
                        ? 'bg-[#16A34A] text-white border-[#14532D]'
                        : 'bg-white text-[#1C1917] border-[#2A241E]'
                    }`}
                  >
                    {displayLetter}
                  </span>
                  <span className="text-sm sm:text-base text-[#1C1917] leading-relaxed pt-0.5">
                    {formatMathText(activeQuestion.options[origKey])}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Prev / Next Navigation */}
          <div className="pt-4 border-t-2 border-[#2A241E]/15 flex items-center justify-between gap-3">
            <button
              type="button"
              disabled={currentIndex === 0}
              onClick={() => {
                audioEngine.playClick();
                setCurrentIndex((i) => Math.max(0, i - 1));
              }}
              className="mc-btn mc-btn-stone px-4 py-2.5 text-xs sm:text-sm font-bold flex items-center gap-1.5 disabled:opacity-40"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>Sebelumnya</span>
            </button>

            <span className="text-xs font-mono-num text-[#57534E]">
              Terjawab {answeredCount}/{totalQuestions}
            </span>

            {currentIndex < totalQuestions - 1 ? (
              <button
                type="button"
                onClick={() => {
                  audioEngine.playClick();
                  setCurrentIndex((i) => Math.min(totalQuestions - 1, i + 1));
                }}
                className="mc-btn mc-btn-emerald px-4 py-2.5 text-xs sm:text-sm font-bold flex items-center gap-1.5"
              >
                <span>Berikutnya</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                type="button"
                disabled={isSubmitting}
                onClick={() => {
                  audioEngine.playClick();
                  if (unansweredIndices.length > 0) {
                    setShowSubmitModal(true);
                  } else {
                    handleFinalSubmit();
                  }
                }}
                className="mc-btn mc-btn-oak px-4 py-2.5 text-xs sm:text-sm font-bold flex items-center gap-1.5"
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>Selesai & Kumpulkan</span>
              </button>
            )}
          </div>
        </div>

        {/* Sidebar: Question Grid & Live Honesty Proctor */}
        <aside className="lg:col-span-4 space-y-4">
          <div className="mc-card p-4 space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="font-pixel text-xs text-[#1C1917]">Navigasi Nomor Soal</h2>
              <span className="text-xs font-mono-num text-[#57534E]">
                {answeredCount}/{totalQuestions}
              </span>
            </div>

            <div className="grid grid-cols-5 gap-2">
              {session.questionNumbers.map((origNum, idx) => {
                const isAnswered = Boolean(session.answers[origNum]);
                const isCurrent = idx === currentIndex;
                return (
                  <button
                    key={origNum}
                    type="button"
                    onClick={() => {
                      audioEngine.playClick();
                      setCurrentIndex(idx);
                    }}
                    className={`h-9 font-mono-num text-xs font-bold border-2 transition-colors ${
                      isCurrent
                        ? 'bg-[#0284C7] text-white border-[#1C1917]'
                        : isAnswered
                          ? 'bg-[#16A34A] text-white border-[#14532D]'
                          : 'bg-[#FAF7F0] text-[#44403C] border-[#2A241E]/40 hover:border-[#1C1917]'
                    }`}
                  >
                    {idx + 1}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Honesty Proctor Card */}
          <div className="mc-card-stone p-4 space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="font-pixel text-xs text-[#1C1917]">Pengawas Kejujuran</h2>
              <span
                className={`text-xs font-bold ${
                  honestyStatus === 'Jujur Penuh'
                    ? 'text-[#15803D]'
                    : honestyStatus === 'Perlu Perhatian'
                      ? 'text-[#B45309]'
                      : 'text-[#DC2626]'
                }`}
              >
                {honestyStatus}
              </span>
            </div>

            <div className="space-y-1.5 text-xs text-[#292524] font-mono-num">
              <div className="flex justify-between">
                <span>Keluar Tab / Aplikasi</span>
                <span className="font-bold">{session.violations.tabBlurCount}</span>
              </div>
              <div className="flex justify-between">
                <span>Split-Screen / Fullscreen</span>
                <span className="font-bold">{session.violations.splitFullscreenCount}</span>
              </div>
              <div className="flex justify-between">
                <span>Salin / Tempel / Pintasan</span>
                <span className="font-bold">{session.violations.copyShortcutCount}</span>
              </div>
              <div className="flex justify-between pt-1.5 border-t border-[#2A241E]/20 font-bold">
                <span>Total Kecurangan</span>
                <span>{totalViolations}</span>
              </div>
            </div>

            <p className="text-[11px] text-[#57534E] leading-snug">
              Jawaban tersimpan otomatis ke server & perangkat setiap kali memilih opsi.
            </p>
          </div>
        </aside>
      </div>

      {/* Confirmation Modal if unanswered questions remain */}
      {showSubmitModal && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4">
          <div className="mc-card max-w-md w-full p-6 space-y-4">
            <div className="flex items-start gap-3">
              <AlertTriangle className="w-6 h-6 text-[#D97706] shrink-0 mt-0.5" />
              <div>
                <h3 className="font-pixel text-base text-[#1C1917]">
                  Masih Ada Soal Kosong!
                </h3>
                <p className="text-sm text-[#44403C] mt-1 leading-relaxed">
                  Terdapat <strong>{unansweredIndices.length} soal</strong> yang belum dijawab, yaitu nomor:{' '}
                  <span className="font-mono-num font-bold text-[#9A3412]">
                    {unansweredIndices.join(', ')}
                  </span>
                  . Yakin ingin mengumpulkan sekarang?
                </p>
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => {
                  audioEngine.playClick();
                  setShowSubmitModal(false);
                }}
                className="mc-btn mc-btn-stone px-4 py-2 text-xs sm:text-sm font-bold"
              >
                Periksa Kembali
              </button>
              <button
                type="button"
                onClick={() => {
                  audioEngine.playClick();
                  handleFinalSubmit();
                }}
                className="mc-btn mc-btn-emerald px-4 py-2 text-xs sm:text-sm font-bold"
              >
                Ya, Kumpulkan Sekarang
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
