import { useCallback, useEffect, useState } from 'react';
import { SUBJECT_BANKS } from './content/questions';
import type { ActiveExamSession, ExamMode, ExamSubmission, OptionKey } from './types';
import { Header, type AppView } from './components/Header';
import { AudioControlBar } from './components/AudioControlBar';
import { StudentEntranceGate } from './components/StudentEntranceGate';
import { WelcomeAndSetup } from './components/WelcomeAndSetup';
import { StudyMaterialView } from './components/StudyMaterialView';
import { ExamSession } from './components/ExamSession';
import { ExamResult } from './components/ExamResult';
import { TeacherPanel } from './components/TeacherPanel';
import { PrintMaterialModal } from './components/PrintMaterialModal';
import { audioEngine } from './utils/audioEngine';

const STORAGE_KEY = 'maupintar_sas8_active_session';
const PROFILE_STORAGE_KEY = 'maupintar_sas8_student_profile';

function shuffleArray<T>(items: T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export default function App() {
  const [view, setView] = useState<AppView>('home');
  const [selectedSubjectId, setSelectedSubjectId] = useState<string>(SUBJECT_BANKS[0].id);
  const [studentName, setStudentName] = useState('');
  const [studentClass, setStudentClass] = useState('');
  const [studentEntered, setStudentEntered] = useState(false);

  const [examMode, setExamMode] = useState<ExamMode>('full');
  const [pledges, setPledges] = useState<[boolean, boolean, boolean]>([false, false, false]);
  const [useFullscreen, setUseFullscreen] = useState(true);

  const [activeSession, setActiveSession] = useState<ActiveExamSession | null>(null);
  const [savedSession, setSavedSession] = useState<ActiveExamSession | null>(null);
  const [lastResult, setLastResult] = useState<{
    submission: ExamSubmission;
    questionNumbers: number[];
    answers: Record<number, OptionKey>;
    subjectId: string;
  } | null>(null);
  const [isPrintModalOpen, setIsPrintModalOpen] = useState(false);

  // Restore student identity + saved exam session on mount & trigger welcome guide
  useEffect(() => {
    let restoredProfile = false;
    try {
      const profileRaw = localStorage.getItem(PROFILE_STORAGE_KEY);
      if (profileRaw) {
        const profile = JSON.parse(profileRaw) as { name?: string; studentClass?: string };
        if (profile.name && profile.name.trim().length >= 2 && profile.studentClass) {
          setStudentName(profile.name.trim());
          setStudentClass(profile.studentClass.trim().toUpperCase());
          setStudentEntered(true);
          restoredProfile = true;
        }
      }
    } catch {
      // Ignore corrupt profile storage
    }

    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as ActiveExamSession;
        if (parsed && parsed.sessionId && Array.isArray(parsed.questionNumbers)) {
          setSavedSession(parsed);
          if (!restoredProfile && parsed.studentName && parsed.studentClass) {
            setStudentName(parsed.studentName);
            setStudentClass(parsed.studentClass);
            setStudentEntered(true);
          }
        }
      }
    } catch {
      // Ignore corrupt session storage
    }

    audioEngine.scheduleInitialWelcome(
      restoredProfile
        ? 'Selamat datang kembali di MauPintar SAS Kelas 8. Pilih mata pelajaran, pelajari Materi Inti, lalu mulai ujian dengan jujur. Ingat, AI Detector dan pengawas layar mencatat seluruh aktivitas kecurangan.'
        : 'Selamat datang di portal persiapan SAS Kelas 8 MauPintar. Silakan isi nama lengkap dan pilih kelasmu terlebih dahulu. Ingat, dilarang curang karena sistem dilengkapi AI Detector dan seluruh kecurangan dicatat otomatis.'
    );
  }, []);

  const selectedSubject =
    SUBJECT_BANKS.find((s) => s.id === selectedSubjectId) || SUBJECT_BANKS[0];

  const handleEnterStudentPortal = (name: string, cls: string) => {
    setStudentName(name);
    setStudentClass(cls);
    setStudentEntered(true);
    setView('home');
    try {
      localStorage.setItem(
        PROFILE_STORAGE_KEY,
        JSON.stringify({ name, studentClass: cls })
      );
    } catch {
      // Ignore storage error
    }
    audioEngine.speak(
      `Halo ${name} dari kelas ${cls}. Sekarang silakan pilih mata pelajaran yang ingin dikerjakan. Jangan lupa pelajari Materi Inti terlebih dahulu dan kerjakan dengan jujur.`,
      'id-ID',
      'Sambutan Siswa'
    );
  };

  const handleResetStudentIdentity = () => {
    setStudentEntered(false);
    setPledges([false, false, false]);
    setView('home');
    try {
      localStorage.removeItem(PROFILE_STORAGE_KEY);
    } catch {
      // Ignore
    }
  };

  // Reset all 3 honesty pledges whenever switching subjects
  const handleSelectSubject = (id: string) => {
    setSelectedSubjectId(id);
    setPledges([false, false, false]);
  };

  const handleTogglePledge = (index: 0 | 1 | 2) => {
    setPledges((prev) => {
      const next: [boolean, boolean, boolean] = [...prev] as [boolean, boolean, boolean];
      next[index] = !next[index];
      return next;
    });
  };

  const handleStartExam = () => {
    const subj = selectedSubject;
    const pool = subj.questions.map((q) => q.number);
    const questionNumbers =
      examMode === 'quick' ? shuffleArray(pool).slice(0, 10) : pool;

    const optionOrderMap: Record<number, OptionKey[]> = {};
    for (const qNum of questionNumbers) {
      optionOrderMap[qNum] = shuffleArray<OptionKey>(['A', 'B', 'C', 'D']);
    }

    const durationSeconds = examMode === 'quick' ? 15 * 60 : 45 * 60;
    const session: ActiveExamSession = {
      sessionId: `MP-${Date.now()}-${Math.random().toString(36).slice(2, 7).toUpperCase()}`,
      studentName: studentName.trim(),
      studentClass: studentClass.trim().toUpperCase(),
      subjectId: subj.id,
      subjectName: subj.name,
      mode: examMode,
      fullscreenRequested: useFullscreen,
      questionNumbers,
      optionOrderMap,
      answers: {},
      startedAt: new Date().toISOString(),
      durationSeconds,
      remainingSeconds: durationSeconds,
      violations: {
        tabBlurCount: 0,
        splitFullscreenCount: 0,
        copyShortcutCount: 0,
      },
      violationLogs: [],
    };

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(session));
    } catch {
      // Ignore storage quota errors
    }

    fetch('/api/exam/progress', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(session),
    }).catch(() => {});

    setSavedSession(null);
    setActiveSession(session);
    setView('exam');
  };

  const handleUpdateSession = useCallback((next: ActiveExamSession) => {
    setActiveSession(next);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore
    }
  }, []);

  const handleFinishExam = useCallback((submission: ExamSubmission) => {
    setActiveSession((cur) => {
      if (cur) {
        setLastResult({
          submission,
          questionNumbers: cur.questionNumbers,
          answers: cur.answers,
          subjectId: cur.subjectId,
        });
      }
      return null;
    });
    setSavedSession(null);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore
    }
    setView('result');
  }, []);

  const handleResumeSavedSession = () => {
    if (!savedSession) return;
    setSelectedSubjectId(savedSession.subjectId);
    setStudentName(savedSession.studentName);
    setStudentClass(savedSession.studentClass);
    setStudentEntered(true);
    setActiveSession(savedSession);
    setView('exam');
  };

  const handleDiscardSavedSession = () => {
    setSavedSession(null);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore
    }
  };

  const handlePlayCurrentGuide = () => {
    if (!studentEntered && view !== 'teacher') {
      audioEngine.speak(
        'Silakan masukkan nama lengkap dan pilih kelas kamu terlebih dahulu. Dilarang berbuat curang karena sistem dilengkapi AI Detector dan seluruh aktivitas kecurangan akan dicatat otomatis ke laporan guru.',
        'id-ID',
        'Pintu Masuk Siswa'
      );
      return;
    }

    if (view === 'home') {
      audioEngine.speak(
        `Halo ${studentName} kelas ${studentClass}. Mata pelajaran yang dipilih saat ini adalah ${selectedSubject.name}. Kamu bisa membuka Materi Inti terlebih dahulu atau langsung mencentang tiga ikrar kejujuran untuk memulai ujian.`,
        'id-ID',
        'Panduan Pilih Mapel'
      );
    } else if (view === 'materials') {
      audioEngine.speak(
        `Anda sedang membuka Materi Inti Wajib Paham untuk mata pelajaran ${selectedSubject.name}. Tekan tombol Bacakan Materi pada setiap bab untuk mendengarkan rangkuman konsep kunci.`,
        selectedSubject.lang,
        `Panduan Materi ${selectedSubject.shortName}`
      );
    } else if (view === 'exam' && activeSession) {
      audioEngine.speak(
        `Ujian ${activeSession.subjectName} sedang berlangsung untuk ${activeSession.studentName}. Tetap fokus di layar ujian dan jangan berpindah tab atau menyalin teks.`,
        activeSession.subjectId === 'bahasa-inggris' ? 'en-US' : 'id-ID',
        'Panduan Ujian'
      );
    } else if (view === 'result' && lastResult) {
      audioEngine.speak(
        `Ujian selesai! Nilai akhir ${lastResult.submission.studentName} adalah ${lastResult.submission.score} dengan status ${lastResult.submission.kkmStatus} dan status kejujuran ${lastResult.submission.honestyStatus}.`,
        'id-ID',
        'Hasil Ujian'
      );
    } else if (view === 'teacher') {
      audioEngine.speak(
        'Anda berada di Panel Guru untuk sinkronisasi Google Drive dan memantau analitik nilai serta kejujuran siswa.',
        'id-ID',
        'Panduan Panel Guru'
      );
    }
  };

  const currentLang: 'id-ID' | 'en-US' =
    studentEntered && (view === 'materials' || view === 'exam') && selectedSubject.lang === 'en-US'
      ? 'en-US'
      : 'id-ID';

  const currentLabel = !studentEntered && view !== 'teacher'
    ? 'Isi Nama & Kelas'
    : view === 'home'
      ? 'Pilih Mapel'
      : view === 'materials'
        ? `Materi ${selectedSubject.shortName}`
        : view === 'exam'
          ? `Ujian ${selectedSubject.shortName}`
          : view === 'result'
            ? 'Hasil Ujian'
            : 'Panel Guru';

  const examActive = Boolean(activeSession && view === 'exam');

  const resultSubject =
    (lastResult && SUBJECT_BANKS.find((s) => s.id === lastResult.subjectId)) || selectedSubject;

  return (
    <div className="min-h-screen flex flex-col">
      <Header
        currentView={view}
        examActive={examActive}
        studentEntered={studentEntered}
        onNavigate={(nextView) => {
          if (nextView === 'exam' && !activeSession) {
            setView('home');
            return;
          }
          if (!studentEntered && nextView !== 'teacher') {
            setView('home');
            return;
          }
          setView(nextView);
        }}
        onPrimaryAction={() => {
          if (examActive) return;
          if (!studentEntered) {
            setView(view === 'teacher' ? 'home' : 'teacher');
            return;
          }
          setView('home');
          setTimeout(() => {
            const card = document.getElementById('exam-setup-card');
            card?.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }, 90);
        }}
        onOpenPrintModal={() => setIsPrintModalOpen(true)}
      />

      <AudioControlBar
        onPlayCurrent={handlePlayCurrentGuide}
        currentLang={currentLang}
        currentLabel={currentLabel}
      />

      <main className="flex-1 pb-12">
        {view === 'teacher' && <TeacherPanel subjects={SUBJECT_BANKS} />}

        {view !== 'teacher' && !studentEntered && (
          <StudentEntranceGate
            initialName={studentName}
            initialClass={studentClass}
            onEnterStudentPortal={handleEnterStudentPortal}
            onOpenTeacherPanel={() => setView('teacher')}
          />
        )}

        {view === 'home' && studentEntered && (
          <WelcomeAndSetup
            subjects={SUBJECT_BANKS}
            selectedSubjectId={selectedSubjectId}
            onSelectSubject={handleSelectSubject}
            studentName={studentName}
            studentClass={studentClass}
            onChangeIdentityRequest={handleResetStudentIdentity}
            examMode={examMode}
            onChangeExamMode={setExamMode}
            pledges={pledges}
            onTogglePledge={handleTogglePledge}
            useFullscreen={useFullscreen}
            onToggleFullscreen={() => setUseFullscreen((v) => !v)}
            onOpenMaterials={() => setView('materials')}
            onOpenPrintModal={() => setIsPrintModalOpen(true)}
            onStartExam={handleStartExam}
            savedSession={savedSession}
            onResumeSavedSession={handleResumeSavedSession}
            onDiscardSavedSession={handleDiscardSavedSession}
          />
        )}

        {view === 'materials' && studentEntered && (
          <StudyMaterialView
            subjects={SUBJECT_BANKS}
            selectedSubjectId={selectedSubjectId}
            onSelectSubject={handleSelectSubject}
            onProceedToExamSetup={() => {
              setView('home');
              setTimeout(() => {
                const card = document.getElementById('exam-setup-card');
                card?.scrollIntoView({ behavior: 'smooth', block: 'start' });
              }, 90);
            }}
            onOpenPrintModal={() => setIsPrintModalOpen(true)}
          />
        )}

        {view === 'exam' && activeSession && (
          <ExamSession
            session={activeSession}
            subject={
              SUBJECT_BANKS.find((s) => s.id === activeSession.subjectId) || selectedSubject
            }
            onUpdateSession={handleUpdateSession}
            onFinishExam={handleFinishExam}
          />
        )}

        {view === 'result' && lastResult && (
          <ExamResult
            submission={lastResult.submission}
            subject={resultSubject}
            questionNumbers={lastResult.questionNumbers}
            answers={lastResult.answers}
            onBackHome={() => {
              setPledges([false, false, false]);
              setView('home');
            }}
            onOpenMaterials={() => {
              setSelectedSubjectId(resultSubject.id);
              setView('materials');
            }}
          />
        )}
      </main>

      <footer className="border-t-2 border-[#2A241E]/20 bg-[#FAF7F0] py-4 px-4 text-center text-xs text-[#57534E]">
        MauPintar Bimbingan Belajar · Persiapan SAS Ganjil Kelas 8 Kabupaten Sidoarjo · Kurikulum Merdeka
      </footer>

      <PrintMaterialModal
        isOpen={isPrintModalOpen}
        onClose={() => setIsPrintModalOpen(false)}
        subjects={SUBJECT_BANKS}
        currentSubjectId={selectedSubjectId}
      />
    </div>
  );
}
