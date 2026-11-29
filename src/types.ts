export type OptionKey = 'A' | 'B' | 'C' | 'D';

export type ExamMode = 'full' | 'quick';

export type HonestyStatus = 'Jujur Penuh' | 'Perlu Perhatian' | 'Pelanggaran Fokus';

export interface ViolationBreakdown {
  tabBlurCount: number;
  splitFullscreenCount: number;
  copyShortcutCount: number;
}

export interface ViolationEvent {
  id: string;
  timestamp: string;
  category: 'tab_blur' | 'split_fullscreen' | 'copy_shortcut';
  detail: string;
}

export interface ActiveExamSession {
  sessionId: string;
  studentName: string;
  studentClass: string;
  subjectId: string;
  subjectName: string;
  mode: ExamMode;
  fullscreenRequested: boolean;
  questionNumbers: number[]; // Original question numbers in this session order
  optionOrderMap: Record<number, OptionKey[]>; // original questionNumber -> array of 4 original OptionKeys mapped to display A,B,C,D
  answers: Record<number, OptionKey>; // original questionNumber -> original OptionKey selected
  startedAt: string;
  durationSeconds: number;
  remainingSeconds: number;
  violations: ViolationBreakdown;
  violationLogs: ViolationEvent[];
}

export interface ExamSubmission {
  sessionId: string;
  submittedAt: string;
  studentName: string;
  studentClass: string;
  subjectId: string;
  subjectName: string;
  mode: ExamMode;
  modeLabel: string;
  totalQuestions: number;
  correctCount: number;
  wrongCount: number;
  score: number; // 0 - 100
  kkmPassed: boolean;
  kkmStatus: string;
  correctNumbers: string; // e.g. "1, 2, 4"
  wrongNumbers: string; // e.g. "3, 5"
  totalViolations: number;
  violations: ViolationBreakdown;
  violationSummary: string;
  honestyStatus: HonestyStatus;
  durationUsedSeconds: number;
  attemptNumber: number;
  readinessStatus: string;
  syncedToSheet: boolean;
  syncError?: string;
}

export interface StudySourceLink {
  title: string;
  publisher: string;
  url: string;
}

export interface StudyMaterialSection {
  id: string;
  chapterTitle: string;
  summaryPoints: string[];
  formulasOrRules: string[];
  keyExamples?: string[];
  thinkingPattern: string;
  speechText: string;
}

export interface SubjectStudyMaterial {
  subjectId: string;
  curriculumTag: string;
  overview: string;
  sources: StudySourceLink[];
  sections: StudyMaterialSection[];
}
