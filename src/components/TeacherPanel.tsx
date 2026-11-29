import { Fragment, useCallback, useEffect, useMemo, useState } from 'react';
import {
  Lock,
  BarChart3,
  Settings,
  Download,
  RefreshCw,
  CheckCircle2,
  XCircle,
  ChevronDown,
  ChevronRight,
  Copy,
  Check,
  LogOut,
  Wifi,
  ExternalLink,
  FileSpreadsheet,
  AlertTriangle,
  BookOpen,
} from 'lucide-react';
import type { User } from 'firebase/auth';
import type { SubjectBank } from '../content/questions';
import type { ExamSubmission } from '../types';
import { audioEngine } from '../utils/audioEngine';
import { formatMathText } from '../utils/mathText';
import { RichText } from './RichText';
import {
  createSasSpreadsheet,
  findOrCreateSasSpreadsheet,
  initGoogleWorkspaceAuth,
  listAppSpreadsheets,
  readSubmissionsFromGoogleSheet,
  signInGoogleWorkspace,
  signOutGoogleWorkspace,
  syncSubmissionsToGoogleSheet,
} from '../utils/googleWorkspace';

interface TeacherPanelProps {
  subjects: SubjectBank[];
}

interface AuthStatus {
  envConfigured: boolean;
  hasClaimedPasscode: boolean;
  needsSetup: boolean;
  isVercel?: boolean;
  hasSessionSecret?: boolean;
  storageMode?: string;
}

async function safeReadJson<T>(res: Response): Promise<T> {
  const text = await res.text();
  try {
    return JSON.parse(text) as T;
  } catch {
    throw new Error(`Respons server tidak valid (HTTP ${res.status}).`);
  }
}

type TimeFilter = 'all' | 'today' | '7d' | '30d';

const APPS_SCRIPT_SNIPPET = `function doGet(e) {
  return ContentService
    .createTextOutput(JSON.stringify({ ok: true, status: 'Apps Script MauPintar aktif (GET)' }))
    .setMimeType(ContentService.MimeType.JSON);
}

function doPost(e) {
  var lock = LockService.getScriptLock();
  lock.waitLock(15000);
  try {
    var raw = (e && e.postData && e.postData.contents) ? e.postData.contents : '{}';
    var data = JSON.parse(raw);

    if (data.action === 'ping') {
      return ContentService
        .createTextOutput(JSON.stringify({ ok: true, message: 'Apps Script MauPintar aktif!' }))
        .setMimeType(ContentService.MimeType.JSON);
    }

    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var sheet = ss.getSheetByName('Rekap SAS 8') || ss.insertSheet('Rekap SAS 8');

    var headers = [
      'Waktu Kirim',
      'Nama Siswa',
      'Kelas',
      'Mata Pelajaran',
      'Mode',
      'Nilai Akhir (0-100)',
      'Status KKM 75',
      'Daftar Nomor Soal Benar',
      'Daftar Nomor Soal Salah',
      'Total Kecurangan',
      'Rincian: Keluar Tab/Aplikasi',
      'Rincian: Split-Screen/Keluar Fullscreen',
      'Rincian: Salin/Tempel/Pintasan',
      'Status Kejujuran',
      'ID Sesi (Anti-Duplikat)'
    ];

    if (sheet.getLastRow() === 0) {
      sheet.appendRow(headers);
      sheet.getRange(1, 1, 1, headers.length).setFontWeight('bold');
    }

    // Anti-duplikat berdasarkan ID Sesi
    var sessionId = String(data.sessionId || '');
    if (sessionId && sheet.getLastRow() > 1) {
      var idCol = sheet.getRange(2, 15, sheet.getLastRow() - 1, 1).getValues();
      for (var i = 0; i < idCol.length; i++) {
        if (String(idCol[i][0]) === sessionId) {
          return ContentService
            .createTextOutput(JSON.stringify({ ok: true, duplicate: true }))
            .setMimeType(ContentService.MimeType.JSON);
        }
      }
    }

    sheet.appendRow([
      data.waktuKirim || new Date().toISOString(),
      data.namaSiswa || '',
      data.kelas || '',
      data.mataPelajaran || '',
      data.mode || '',
      Number(data.nilaiAkhir || 0),
      data.statusKkm75 || '',
      data.nomorSoalBenar || '-',
      data.nomorSoalSalah || '-',
      Number(data.totalKecurangan || 0),
      Number(data.keluarTabAplikasi || 0),
      Number(data.splitScreenKeluarFullscreen || 0),
      Number(data.salinTempelPintasan || 0),
      data.statusKejujuran || 'Jujur Penuh',
      sessionId
    ]);

    return ContentService
      .createTextOutput(JSON.stringify({ ok: true, saved: true }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ ok: false, error: String(err) }))
      .setMimeType(ContentService.MimeType.JSON);
  } finally {
    lock.releaseLock();
  }
}`;

export function TeacherPanel({ subjects }: TeacherPanelProps) {
  // Token strictly stored in React memory (never localStorage)
  const [token, setToken] = useState<string | null>(null);
  const [authStatus, setAuthStatus] = useState<AuthStatus | null>(null);
  const [passcodeInput, setPasscodeInput] = useState('');
  const [authError, setAuthError] = useState('');
  const [authLoading, setAuthLoading] = useState(false);

  const [activeTab, setActiveTab] = useState<'analytics' | 'questions' | 'settings'>('analytics');
  const [teacherSubjectId, setTeacherSubjectId] = useState(subjects[0].id);
  const [questionSearch, setQuestionSearch] = useState('');
  const [selectedQuestionNum, setSelectedQuestionNum] = useState<number | null>(null);
  const [submissions, setSubmissions] = useState<ExamSubmission[]>([]);
  const [loadingData, setLoadingData] = useState(false);

  // Filters
  const [studentFilter, setStudentFilter] = useState('');
  const [subjectFilter, setSubjectFilter] = useState('all');
  const [timeFilter, setTimeFilter] = useState<TimeFilter>('all');
  const [expandedId, setExpandedId] = useState<string | null>(null);

  // Settings state
  const [appsScriptUrl, setAppsScriptUrl] = useState('');
  const [spreadsheetId, setSpreadsheetId] = useState('');
  const [spreadsheetUrl, setSpreadsheetUrl] = useState('');
  const [envAppsScriptConfigured, setEnvAppsScriptConfigured] = useState(false);
  const [pendingCount, setPendingCount] = useState(0);
  const [settingsMsg, setSettingsMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const [testingConn, setTestingConn] = useState(false);
  const [syncingPending, setSyncingPending] = useState(false);
  const [copiedSnippet, setCopiedSnippet] = useState(false);

  // Google Workspace (Drive & Sheets) teacher auth state (access token in memory only)
  const [googleUser, setGoogleUser] = useState<User | null>(null);
  const [googleToken, setGoogleToken] = useState<string | null>(null);
  const [googleLoading, setGoogleLoading] = useState(false);
  const [driveFiles, setDriveFiles] = useState<Array<{ id: string; name: string; webViewLink?: string }>>([]);
  const [confirmAction, setConfirmAction] = useState<
    | null
    | { type: 'create_sheet' }
    | { type: 'sync_sheets'; targetSpreadsheetId: string }
  >(null);

  useEffect(() => {
    const unsub = initGoogleWorkspaceAuth(
      (user, accessToken) => {
        setGoogleUser(user);
        setGoogleToken(accessToken);
      },
      () => {
        setGoogleUser(null);
        setGoogleToken(null);
      }
    );
    return () => unsub();
  }, []);

  useEffect(() => {
    fetch('/api/teacher/auth-status')
      .then((r) => r.json())
      .then((data: AuthStatus) => setAuthStatus(data))
      .catch(() => setAuthStatus({ envConfigured: false, hasClaimedPasscode: false, needsSetup: false }));
  }, []);

  const loadTeacherData = useCallback(async (authToken: string) => {
    setLoadingData(true);
    try {
      const dashRes = await fetch('/api/teacher/dashboard', {
        headers: { Authorization: `Bearer ${authToken}` },
      });

      if (dashRes.status === 401) {
        setToken(null);
        setAuthError('Sesi berakhir. Silakan masukkan sandi guru kembali.');
        return null;
      }

      if (!dashRes.ok) {
        return null;
      }

      const dData = await safeReadJson<{
        submissions?: ExamSubmission[];
        settings?: {
          appsScriptUrl?: string;
          spreadsheetId?: string;
          spreadsheetUrl?: string;
          envAppsScriptConfigured?: boolean;
          pendingCount?: number;
        };
      }>(dashRes);

      const latestSubs = dData.submissions || [];
      const sData = dData.settings || {};
      const latestSheetId = sData.spreadsheetId || '';
      setSubmissions(latestSubs);
      setAppsScriptUrl(sData.appsScriptUrl || '');
      setSpreadsheetId(latestSheetId);
      setSpreadsheetUrl(sData.spreadsheetUrl || '');
      setEnvAppsScriptConfigured(Boolean(sData.envAppsScriptConfigured));
      setPendingCount(Number(sData.pendingCount) || 0);

      return { submissions: latestSubs, spreadsheetId: latestSheetId };
    } catch {
      return null;
    } finally {
      setLoadingData(false);
    }
  }, []);

  const runTwoWayDriveSync = useCallback(
    async (
      accessToken: string,
      teacherToken: string,
      preferredSheetId?: string,
      currentServerSubs?: ExamSubmission[]
    ) => {
      setGoogleLoading(true);
      setSettingsMsg(null);
      try {
        // 1. Find existing spreadsheet in Drive or create it once
        const target = await findOrCreateSasSpreadsheet(
          accessToken,
          preferredSheetId || spreadsheetId
        );
        setSpreadsheetId(target.spreadsheetId);
        setSpreadsheetUrl(target.spreadsheetUrl);
        setDriveFiles(target.files);

        await fetch('/api/teacher/settings', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${teacherToken}`,
          },
          body: JSON.stringify({
            spreadsheetId: target.spreadsheetId,
            spreadsheetUrl: target.spreadsheetUrl,
          }),
        });

        // 2. PULL existing rows from Google Drive Spreadsheet into server analytics
        const pulled = await readSubmissionsFromGoogleSheet(accessToken, target.spreadsheetId);
        let mergedSubs = currentServerSubs || submissions;
        let pulledAdded = 0;

        if (pulled.submissions.length > 0) {
          const mergeRes = await fetch('/api/teacher/merge-from-sheet', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              Authorization: `Bearer ${teacherToken}`,
            },
            body: JSON.stringify({ submissions: pulled.submissions }),
          });
          if (mergeRes.ok) {
            const mergeData = (await mergeRes.json()) as {
              added?: number;
              submissions?: ExamSubmission[];
            };
            pulledAdded = mergeData.added || 0;
            if (Array.isArray(mergeData.submissions)) {
              mergedSubs = mergeData.submissions;
            }
          }
        }

        // 3. PUSH any offline student submissions not yet in Drive Spreadsheet
        const pushRes = await syncSubmissionsToGoogleSheet(
          accessToken,
          target.spreadsheetId,
          mergedSubs
        );

        if (mergedSubs.length > 0) {
          await fetch('/api/teacher/mark-synced', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              Authorization: `Bearer ${teacherToken}`,
            },
            body: JSON.stringify({
              sessionIds: mergedSubs.map((s) => s.sessionId),
            }),
          });
        }

        await loadTeacherData(teacherToken);
        audioEngine.playXpOrb();
        setSettingsMsg({
          ok: true,
          text: `Sinkronisasi otomatis Google Drive selesai: ${pulledAdded} data lama ditarik dari Drive & ${pushRes.appendedCount} data baru dikirim ke Spreadsheet (${pushRes.skippedDuplicates} duplikat dilewati).`,
        });
      } catch (err) {
        setSettingsMsg({
          ok: false,
          text:
            err instanceof Error
              ? err.message
              : 'Gagal menyinkronkan otomatis dengan Google Drive.',
        });
      } finally {
        setGoogleLoading(false);
      }
    },
    [spreadsheetId, submissions, loadTeacherData]
  );

  const handleConnectGoogleAndAutoSync = useCallback(async () => {
    if (!token) return;
    setGoogleLoading(true);
    setSettingsMsg(null);
    audioEngine.playClick();
    try {
      const { user, accessToken } = await signInGoogleWorkspace();
      setGoogleUser(user);
      setGoogleToken(accessToken);
      const fresh = await loadTeacherData(token);
      await runTwoWayDriveSync(
        accessToken,
        token,
        fresh?.spreadsheetId || spreadsheetId,
        fresh?.submissions || submissions
      );
    } catch (err) {
      setSettingsMsg({
        ok: false,
        text: err instanceof Error ? err.message : 'Gagal masuk dengan Google.',
      });
      setGoogleLoading(false);
    }
  }, [token, spreadsheetId, submissions, loadTeacherData, runTwoWayDriveSync]);

  const handleAuthSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');
    setAuthLoading(true);
    audioEngine.playClick();
    try {
      const endpoint = authStatus?.needsSetup ? '/api/teacher/setup' : '/api/teacher/login';
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ passcode: passcodeInput }),
      });
      const data = await safeReadJson<{ ok?: boolean; token?: string; error?: string }>(res);
      if (!res.ok || !data.token) {
        setAuthError(data.error || 'Gagal masuk ke Panel Guru.');
        return;
      }
      setPasscodeInput('');
      setToken(data.token);
      setAuthStatus((prev) => (prev ? { ...prev, needsSetup: false, hasClaimedPasscode: true } : prev));
      loadTeacherData(data.token);
    } catch (err) {
      setAuthError(err instanceof Error ? err.message : 'Tidak dapat menghubungi server.');
    } finally {
      setAuthLoading(false);
    }
  };

  // Filtered submissions for Analytics
  const filteredSubmissions = useMemo(() => {
    const now = Date.now();
    return submissions.filter((s) => {
      if (studentFilter.trim()) {
        const q = studentFilter.trim().toLowerCase();
        const matchName = s.studentName.toLowerCase().includes(q);
        const matchClass = s.studentClass.toLowerCase().includes(q);
        if (!matchName && !matchClass) return false;
      }
      if (subjectFilter !== 'all' && s.subjectId !== subjectFilter) {
        return false;
      }
      if (timeFilter !== 'all') {
        const ts = new Date(s.submittedAt).getTime();
        if (timeFilter === 'today') {
          const todayStart = new Date();
          todayStart.setHours(0, 0, 0, 0);
          if (ts < todayStart.getTime()) return false;
        } else if (timeFilter === '7d') {
          if (now - ts > 7 * 24 * 60 * 60 * 1000) return false;
        } else if (timeFilter === '30d') {
          if (now - ts > 30 * 24 * 60 * 60 * 1000) return false;
        }
      }
      return true;
    });
  }, [submissions, studentFilter, subjectFilter, timeFilter]);

  const summary = useMemo(() => {
    const total = filteredSubmissions.length;
    if (total === 0) {
      return { total: 0, avgScore: 0, passRate: 0, honestRate: 0 };
    }
    const sumScore = filteredSubmissions.reduce((acc, s) => acc + s.score, 0);
    const passed = filteredSubmissions.filter((s) => s.score >= 75).length;
    const honest = filteredSubmissions.filter((s) => s.honestyStatus === 'Jujur Penuh').length;
    return {
      total,
      avgScore: Math.round(sumScore / total),
      passRate: Math.round((passed / total) * 100),
      honestRate: Math.round((honest / total) * 100),
    };
  }, [filteredSubmissions]);

  const trendPoints = useMemo(() => {
    return [...filteredSubmissions].reverse().slice(-15);
  }, [filteredSubmissions]);

  const subjectBars = useMemo(() => {
    return subjects.map((subj) => {
      const items = filteredSubmissions.filter((s) => s.subjectId === subj.id);
      const avg =
        items.length > 0 ? Math.round(items.reduce((a, b) => a + b.score, 0) / items.length) : 0;
      return {
        id: subj.id,
        label: subj.shortName,
        count: items.length,
        avg,
      };
    });
  }, [subjects, filteredSubmissions]);

  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!token) return;
    setSettingsMsg(null);
    audioEngine.playClick();
    try {
      const res = await fetch('/api/teacher/settings', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ appsScriptUrl }),
      });
      const data = (await res.json()) as { ok?: boolean; error?: string };
      if (!res.ok) {
        setSettingsMsg({ ok: false, text: data.error || 'Gagal menyimpan URL.' });
        return;
      }
      setSettingsMsg({ ok: true, text: 'APPS_SCRIPT_URL berhasil disimpan ke server.' });
    } catch {
      setSettingsMsg({ ok: false, text: 'Gagal menghubungi server.' });
    }
  };

  const handleTestConnection = async () => {
    if (!token) return;
    setTestingConn(true);
    setSettingsMsg(null);
    audioEngine.playClick();
    try {
      const res = await fetch('/api/teacher/test-connection', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ appsScriptUrl }),
      });
      const data = (await res.json()) as { ok?: boolean; message?: string; error?: string };
      setSettingsMsg({
        ok: Boolean(data.ok),
        text: data.ok ? data.message || 'Koneksi berhasil!' : data.error || 'Uji koneksi gagal.',
      });
    } catch {
      setSettingsMsg({ ok: false, text: 'Gagal melakukan uji koneksi.' });
    } finally {
      setTestingConn(false);
    }
  };

  const handleSyncPending = async () => {
    if (!token) return;
    setSyncingPending(true);
    setSettingsMsg(null);
    audioEngine.playClick();
    try {
      const res = await fetch('/api/teacher/sync-pending', {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = (await res.json()) as {
        ok?: boolean;
        attempted?: number;
        syncedCount?: number;
        failedCount?: number;
        lastError?: string;
        error?: string;
      };
      if (!res.ok) {
        setSettingsMsg({ ok: false, text: data.error || 'Gagal menyinkronkan data.' });
      } else {
        setSettingsMsg({
          ok: (data.failedCount || 0) === 0,
          text: `Sinkronisasi selesai: ${data.syncedCount || 0} berhasil, ${data.failedCount || 0} gagal.${data.lastError ? ` (${data.lastError})` : ''}`,
        });
        loadTeacherData(token);
      }
    } finally {
      setSyncingPending(false);
    }
  };

  const handleExportCsv = () => {
    audioEngine.playClick();
    const headers = [
      'Waktu Kirim',
      'Nama Siswa',
      'Kelas',
      'Mata Pelajaran',
      'Mode',
      'Nilai Akhir',
      'Status KKM 75',
      'Nomor Soal Benar',
      'Nomor Soal Salah',
      'Total Kecurangan',
      'Keluar Tab/Aplikasi',
      'Split-Screen/Keluar Fullscreen',
      'Salin/Tempel/Pintasan',
      'Status Kejujuran',
      'Status Spreadsheet',
    ];
    const escapeCell = (val: string | number) => {
      const s = String(val ?? '');
      return /[",\n\r]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
    };
    const rows = filteredSubmissions.map((s) => [
      new Date(s.submittedAt).toLocaleString('id-ID'),
      s.studentName,
      s.studentClass,
      s.subjectName,
      s.modeLabel,
      s.score,
      s.kkmStatus,
      s.correctNumbers,
      s.wrongNumbers,
      s.totalViolations,
      s.violations.tabBlurCount,
      s.violations.splitFullscreenCount,
      s.violations.copyShortcutCount,
      s.honestyStatus,
      s.syncedToSheet ? 'Tersimpan' : 'Tertunda',
    ]);
    const csv =
      '\uFEFF' + [headers, ...rows].map((r) => r.map(escapeCell).join(',')).join('\r\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `rekap-nilai-sas8-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  if (!token) {
    return (
      <div className="max-w-md mx-auto px-4 py-12">
        <div className="mc-card p-6 sm:p-7 space-y-5 bg-[#FAF7F0]">
          <div className="flex items-center gap-3">
            <img
              src="/src/assets/images/minecraft_teacher_avatar_1795915850930.jpg"
              alt="Avatar Guru MauPintar"
              className="w-14 h-14 object-cover border-2 border-[#2A241E] shrink-0"
              referrerPolicy="no-referrer"
            />
            <div>
              <h1 className="font-pixel text-base text-[#1C1917]">
                {authStatus?.needsSetup ? 'Atur Sandi Awal Guru' : 'Masuk Panel Guru'}
              </h1>
              <p className="text-xs text-[#57534E] mt-0.5">
                {authStatus?.needsSetup
                  ? 'TEACHER_PASSCODE belum diatur. Buat sandi admin pertama kali.'
                  : 'Dilindungi sandi server (TEACHER_PASSCODE) untuk analitik & Google Sheets.'}
              </p>
            </div>
          </div>

          <form onSubmit={handleAuthSubmit} className="space-y-4">
            <div>
              <label htmlFor="teacher-pass" className="block text-xs font-bold text-[#1C1917] mb-1.5">
                {authStatus?.needsSetup ? 'Buat Sandi Guru (min. 4 karakter)' : 'Masukkan Sandi Guru'}
              </label>
              <input
                id="teacher-pass"
                type="password"
                value={passcodeInput}
                onChange={(e) => setPasscodeInput(e.target.value)}
                placeholder="••••••••"
                className="mc-input w-full px-3 py-2.5 text-sm"
                required
              />
            </div>

            {authError && (
              <p className="text-xs font-semibold text-[#DC2626] bg-[#FEE2E2] p-2.5 border border-[#DC2626]">
                {authError}
              </p>
            )}

            <button
              type="submit"
              disabled={authLoading}
              className="mc-btn mc-btn-emerald w-full py-2.5 px-4 text-sm font-bold flex items-center justify-center gap-2"
            >
              <Lock className="w-4 h-4" />
              <span>
                {authLoading
                  ? 'Memverifikasi...'
                  : authStatus?.needsSetup
                    ? 'Simpan Sandi & Buka Panel'
                    : 'Buka Panel Guru'}
              </span>
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-6 space-y-6">
      {/* Top Teacher Bar */}
      <div className="mc-card p-4 bg-[#FAF7F0] flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <img
            src="/src/assets/images/minecraft_teacher_avatar_1795915850930.jpg"
            alt="Avatar Guru"
            className="w-11 h-11 object-cover border-2 border-[#2A241E]"
            referrerPolicy="no-referrer"
          />
          <div>
            <h1 className="font-pixel text-base sm:text-lg text-[#1C1917]">
              Panel Guru & Analitik SAS 8
            </h1>
            <p className="text-xs text-[#57534E]">
              Target KKM 75 · Data tertunda sinkronisasi: {pendingCount}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => {
              audioEngine.playClick();
              setActiveTab('analytics');
            }}
            className={`mc-btn px-3.5 py-2 text-xs font-bold flex items-center gap-1.5 ${
              activeTab === 'analytics' ? 'mc-btn-emerald' : 'mc-btn-stone'
            }`}
          >
            <BarChart3 className="w-3.5 h-3.5" />
            <span>Analitik Nilai</span>
          </button>

          <button
            type="button"
            onClick={() => {
              audioEngine.playClick();
              setActiveTab('questions');
            }}
            className={`mc-btn px-3.5 py-2 text-xs font-bold flex items-center gap-1.5 ${
              activeTab === 'questions' ? 'mc-btn-diamond' : 'mc-btn-stone'
            }`}
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>Kunci & Pembahasan Soal</span>
          </button>

          <button
            type="button"
            onClick={() => {
              audioEngine.playClick();
              setActiveTab('settings');
            }}
            className={`mc-btn px-3.5 py-2 text-xs font-bold flex items-center gap-1.5 ${
              activeTab === 'settings' ? 'mc-btn-oak' : 'mc-btn-stone'
            }`}
          >
            <Settings className="w-3.5 h-3.5" />
            <span>Spreadsheet & Sinkronisasi</span>
          </button>

          <button
            type="button"
            onClick={() => {
              audioEngine.playClick();
              setToken(null);
            }}
            className="mc-btn mc-btn-stone px-3 py-2 text-xs font-bold flex items-center gap-1"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Keluar</span>
          </button>
        </div>
      </div>

      {/* Automatic Two-Way Google Drive Sync Bar (visible right inside Panel Guru) */}
      <div className="mc-card p-4 bg-[#DCFCE7] border-[#16A34A] space-y-3">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1">
            <h2 className="font-pixel text-xs sm:text-sm text-[#14532D]">
              Sinkronisasi Otomatis Google Drive Guru
            </h2>
            <p className="text-xs text-[#166534] leading-relaxed">
              Siswa tidak perlu login dan data ujian tetap tersimpan di server saat guru offline. Saat guru masuk Google di sini, sistem otomatis menarik data dari Spreadsheet Drive Anda dan mengirim nilai baru tanpa klik berulang.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            {!googleToken ? (
              <button
                type="button"
                disabled={googleLoading}
                onClick={handleConnectGoogleAndAutoSync}
                className="gsi-material-button inline-flex items-center gap-2.5 px-4 py-2 bg-white border-2 border-[#1C1917] shadow-[0_3px_0_#1C1917] text-xs sm:text-sm font-bold text-[#1C1917] hover:bg-[#F5F5F4] disabled:opacity-50"
              >
                <svg className="w-4 h-4 shrink-0" viewBox="0 0 48 48" aria-hidden="true">
                  <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
                  <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" />
                  <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z" />
                  <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
                </svg>
                <span>
                  {googleLoading ? 'Menyinkronkan...' : 'Sign in with Google (Sinkron Otomatis)'}
                </span>
              </button>
            ) : (
              <>
                <button
                  type="button"
                  disabled={googleLoading}
                  onClick={() => {
                    audioEngine.playClick();
                    if (spreadsheetId) {
                      setConfirmAction({ type: 'sync_sheets', targetSpreadsheetId: spreadsheetId });
                    } else {
                      runTwoWayDriveSync(googleToken, token);
                    }
                  }}
                  className="mc-btn mc-btn-emerald px-3.5 py-2 text-xs font-bold flex items-center gap-1.5"
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${googleLoading ? 'animate-spin' : ''}`} />
                  <span>{googleLoading ? 'Menyinkronkan...' : 'Sinkronkan Ulang Drive'}</span>
                </button>

                {spreadsheetUrl && (
                  <a
                    href={spreadsheetUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mc-btn mc-btn-stone px-3.5 py-2 text-xs font-bold flex items-center gap-1.5"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    <span>Buka Spreadsheet</span>
                  </a>
                )}
              </>
            )}
          </div>
        </div>

        {settingsMsg && (
          <div
            className={`p-3 border-2 text-xs flex items-center gap-2 ${
              settingsMsg.ok
                ? 'bg-white border-[#16A34A] text-[#14532D]'
                : 'bg-[#FEE2E2] border-[#DC2626] text-[#991B1B]'
            }`}
          >
            {settingsMsg.ok ? (
              <CheckCircle2 className="w-4 h-4 shrink-0" />
            ) : (
              <XCircle className="w-4 h-4 shrink-0" />
            )}
            <span>{settingsMsg.text}</span>
          </div>
        )}
      </div>

      {activeTab === 'analytics' && (
        <div className="space-y-6">
          {/* Filters + Export CSV */}
          <div className="mc-card p-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 items-end">
            <div>
              <label className="block text-xs font-bold text-[#1C1917] mb-1">
                Cari Siswa / Kelas
              </label>
              <input
                type="text"
                value={studentFilter}
                onChange={(e) => setStudentFilter(e.target.value)}
                placeholder="Nama atau kelas (mis. 8A)"
                className="mc-input w-full px-3 py-2 text-xs sm:text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#1C1917] mb-1">
                Mata Pelajaran
              </label>
              <select
                value={subjectFilter}
                onChange={(e) => setSubjectFilter(e.target.value)}
                className="mc-input w-full px-3 py-2 text-xs sm:text-sm"
              >
                <option value="all">Semua Mata Pelajaran</option>
                {subjects.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#1C1917] mb-1">
                Rentang Waktu
              </label>
              <select
                value={timeFilter}
                onChange={(e) => setTimeFilter(e.target.value as TimeFilter)}
                className="mc-input w-full px-3 py-2 text-xs sm:text-sm"
              >
                <option value="all">Semua Waktu</option>
                <option value="today">Hari Ini</option>
                <option value="7d">7 Hari Terakhir</option>
                <option value="30d">30 Hari Terakhir</option>
              </select>
            </div>

            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => loadTeacherData(token)}
                className="mc-btn mc-btn-stone px-3 py-2 text-xs font-bold flex items-center gap-1.5"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${loadingData ? 'animate-spin' : ''}`} />
                <span>Muat Ulang</span>
              </button>
              <button
                type="button"
                disabled={filteredSubmissions.length === 0}
                onClick={handleExportCsv}
                className="mc-btn mc-btn-emerald flex-1 px-3 py-2 text-xs font-bold flex items-center justify-center gap-1.5 disabled:opacity-45"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Ekspor CSV</span>
              </button>
            </div>
          </div>

          {/* 4 Summary KPI Cards */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="mc-card p-4">
              <p className="text-xs text-[#57534E]">Total Sesi Terkumpul</p>
              <p className="font-mono-num text-2xl font-bold text-[#1C1917] mt-1">
                {summary.total}
              </p>
            </div>
            <div className="mc-card p-4">
              <p className="text-xs text-[#57534E]">Rata-Rata Nilai</p>
              <p className="font-mono-num text-2xl font-bold text-[#0284C7] mt-1">
                {summary.avgScore}
              </p>
            </div>
            <div className="mc-card p-4">
              <p className="text-xs text-[#57534E]">Ketuntasan KKM 75</p>
              <p className="font-mono-num text-2xl font-bold text-[#15803D] mt-1">
                {summary.passRate}%
              </p>
            </div>
            <div className="mc-card p-4">
              <p className="text-xs text-[#57534E]">Kejujuran Penuh</p>
              <p className="font-mono-num text-2xl font-bold text-[#B45309] mt-1">
                {summary.honestRate}%
              </p>
            </div>
          </div>

          {/* 2 Charts: Trend vs KKM 75 & Bar per Mapel */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            {/* Trend Chart */}
            <div className="mc-card p-5 space-y-3">
              <div className="flex items-center justify-between">
                <h2 className="font-pixel text-xs sm:text-sm text-[#1C1917]">
                  Grafik Tren Nilai vs Target KKM 75
                </h2>
                <span className="text-xs font-mono-num text-[#DC2626] font-bold">
                  Garis Putus = KKM 75
                </span>
              </div>

              {trendPoints.length === 0 ? (
                <div className="h-52 flex items-center justify-center bg-[#FAF7F0] border border-[#2A241E]/20 text-xs text-[#57534E]">
                  Belum ada data ujian pada filter ini.
                </div>
              ) : (
                <svg viewBox="0 0 460 190" className="w-full h-52 bg-[#FAF7F0] border border-[#2A241E]/20">
                  {/* Horizontal grid 0, 50, 75, 100 */}
                  {[0, 25, 50, 75, 100].map((val) => {
                    const y = 160 - (val / 100) * 135;
                    const isKkm = val === 75;
                    return (
                      <g key={val}>
                        <line
                          x1={38}
                          y1={y}
                          x2={442}
                          y2={y}
                          stroke={isKkm ? '#DC2626' : '#D6D3D1'}
                          strokeWidth={isKkm ? 1.5 : 1}
                          strokeDasharray={isKkm ? '5 4' : undefined}
                        />
                        <text
                          x={32}
                          y={y + 4}
                          textAnchor="end"
                          fontSize="10"
                          fill={isKkm ? '#DC2626' : '#57534E'}
                          fontFamily="JetBrains Mono, monospace"
                        >
                          {val}
                        </text>
                      </g>
                    );
                  })}

                  {/* Polyline connecting scores */}
                  {trendPoints.length > 1 && (
                    <polyline
                      fill="none"
                      stroke="#16A34A"
                      strokeWidth="2.5"
                      points={trendPoints
                        .map((pt, idx) => {
                          const x = 48 + (idx / (trendPoints.length - 1)) * 384;
                          const y = 160 - (pt.score / 100) * 135;
                          return `${x},${y}`;
                        })
                        .join(' ')}
                    />
                  )}

                  {/* Data points */}
                  {trendPoints.map((pt, idx) => {
                    const x =
                      trendPoints.length === 1
                        ? 240
                        : 48 + (idx / (trendPoints.length - 1)) * 384;
                    const y = 160 - (pt.score / 100) * 135;
                    return (
                      <g key={pt.sessionId}>
                        <rect
                          x={x - 4}
                          y={y - 4}
                          width="8"
                          height="8"
                          fill={pt.score >= 75 ? '#16A34A' : '#DC2626'}
                          stroke="#1C1917"
                          strokeWidth="1.5"
                        >
                          <title>{`${pt.studentName} (${pt.subjectName}): ${pt.score}`}</title>
                        </rect>
                        <text
                          x={x}
                          y={178}
                          textAnchor="middle"
                          fontSize="9"
                          fill="#57534E"
                          fontFamily="JetBrains Mono, monospace"
                        >
                          #{idx + 1}
                        </text>
                      </g>
                    );
                  })}
                </svg>
              )}
            </div>

            {/* Bar Chart per Subject */}
            <div className="mc-card p-5 space-y-3">
              <div className="flex items-center justify-between">
                <h2 className="font-pixel text-xs sm:text-sm text-[#1C1917]">
                  Grafik Batang Rata-Rata per Mapel
                </h2>
                <span className="text-xs font-mono-num text-[#57534E]">Skala 0–100</span>
              </div>

              <svg viewBox="0 0 460 190" className="w-full h-52 bg-[#FAF7F0] border border-[#2A241E]/20">
                {[0, 50, 75, 100].map((val) => {
                  const y = 150 - (val / 100) * 125;
                  const isKkm = val === 75;
                  return (
                    <g key={val}>
                      <line
                        x1={34}
                        y1={y}
                        x2={446}
                        y2={y}
                        stroke={isKkm ? '#DC2626' : '#E7E5E4'}
                        strokeWidth={isKkm ? 1.5 : 1}
                        strokeDasharray={isKkm ? '4 4' : undefined}
                      />
                      <text
                        x={29}
                        y={y + 4}
                        textAnchor="end"
                        fontSize="10"
                        fill={isKkm ? '#DC2626' : '#57534E'}
                        fontFamily="JetBrains Mono, monospace"
                      >
                        {val}
                      </text>
                    </g>
                  );
                })}

                {subjectBars.map((bar, idx) => {
                  const slotW = 408 / subjectBars.length;
                  const x = 40 + idx * slotW + 4;
                  const w = Math.max(16, slotW - 10);
                  const h = (bar.avg / 100) * 125;
                  const y = 150 - h;
                  return (
                    <g key={bar.id}>
                      <rect
                        x={x}
                        y={y}
                        width={w}
                        height={Math.max(2, h)}
                        fill={bar.count === 0 ? '#D6D3D1' : bar.avg >= 75 ? '#16A34A' : '#D97706'}
                        stroke="#1C1917"
                        strokeWidth="1"
                      >
                        <title>{`${bar.label}: Rata-rata ${bar.avg} (${bar.count} sesi)`}</title>
                      </rect>
                      {bar.count > 0 && (
                        <text
                          x={x + w / 2}
                          y={y - 4}
                          textAnchor="middle"
                          fontSize="9"
                          fontWeight="bold"
                          fill="#1C1917"
                          fontFamily="JetBrains Mono, monospace"
                        >
                          {bar.avg}
                        </text>
                      )}
                      <text
                        x={x + w / 2}
                        y={168}
                        textAnchor="middle"
                        fontSize="8.5"
                        fill="#44403C"
                      >
                        {bar.label.slice(0, 6)}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>
          </div>

          {/* Expandable History Table */}
          <div className="mc-card overflow-hidden">
            <div className="p-4 bg-[#FAF7F0] border-b-2 border-[#2A241E] flex items-center justify-between">
              <h2 className="font-pixel text-xs sm:text-sm text-[#1C1917]">
                Riwayat Hasil Ujian Siswa ({filteredSubmissions.length})
              </h2>
              <span className="text-xs text-[#57534E]">
                Klik baris untuk rincian nomor soal & catatan kejujuran
              </span>
            </div>

            {filteredSubmissions.length === 0 ? (
              <div className="p-8 text-center text-sm text-[#57534E]">
                Belum ada riwayat nilai yang tercatat. Siswa dapat langsung mengerjakan ujian tanpa login.
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs sm:text-sm">
                  <thead>
                    <tr className="bg-[#EDE8DC] border-b-2 border-[#2A241E] text-xs font-bold text-[#1C1917]">
                      <th className="py-2.5 px-3">Siswa</th>
                      <th className="py-2.5 px-3">Kelas</th>
                      <th className="py-2.5 px-3">Mata Pelajaran</th>
                      <th className="py-2.5 px-3">Mode</th>
                      <th className="py-2.5 px-3 text-right">Nilai</th>
                      <th className="py-2.5 px-3">Status KKM</th>
                      <th className="py-2.5 px-3">Kejujuran</th>
                      <th className="py-2.5 px-3">Sheet</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredSubmissions.map((s) => {
                      const isExpanded = expandedId === s.sessionId;
                      return (
                        <Fragment key={s.sessionId}>
                          <tr
                            onClick={() => setExpandedId(isExpanded ? null : s.sessionId)}
                            className="border-b border-[#2A241E]/15 hover:bg-[#FAF7F0] cursor-pointer"
                          >
                            <td className="py-2.5 px-3 font-semibold text-[#1C1917] flex items-center gap-1.5">
                              {isExpanded ? (
                                <ChevronDown className="w-3.5 h-3.5 shrink-0" />
                              ) : (
                                <ChevronRight className="w-3.5 h-3.5 shrink-0" />
                              )}
                              <span>{s.studentName}</span>
                            </td>
                            <td className="py-2.5 px-3 font-mono-num">{s.studentClass}</td>
                            <td className="py-2.5 px-3">{s.subjectName}</td>
                            <td className="py-2.5 px-3 text-xs text-[#57534E]">
                              {s.mode === 'quick' ? '10 Soal' : '30 Soal'}
                            </td>
                            <td className="py-2.5 px-3 text-right font-mono-num font-bold">
                              {s.score}
                            </td>
                            <td className="py-2.5 px-3">
                              <span
                                className={`text-xs font-bold ${
                                  s.kkmPassed ? 'text-[#15803D]' : 'text-[#DC2626]'
                                }`}
                              >
                                {s.kkmPassed ? 'Tuntas' : 'Belum Tuntas'}
                              </span>
                            </td>
                            <td className="py-2.5 px-3 text-xs font-semibold">
                              {s.honestyStatus} ({s.totalViolations})
                            </td>
                            <td className="py-2.5 px-3 text-xs">
                              {s.syncedToSheet ? (
                                <span className="text-[#15803D] font-semibold">Tersimpan</span>
                              ) : (
                                <span className="text-[#B45309] font-semibold">Tertunda</span>
                              )}
                            </td>
                          </tr>
                          {isExpanded && (
                            <tr className="bg-[#FAF7F0] border-b border-[#2A241E]/25">
                              <td colSpan={8} className="p-4 text-xs space-y-2">
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                                  <div>
                                    <span className="font-bold text-[#1C1917]">Waktu Kirim:</span>{' '}
                                    <span className="font-mono-num">
                                      {new Date(s.submittedAt).toLocaleString('id-ID')}
                                    </span>
                                  </div>
                                  <div>
                                    <span className="font-bold text-[#15803D]">Nomor Benar:</span>{' '}
                                    <span className="font-mono-num">{s.correctNumbers}</span>
                                  </div>
                                  <div>
                                    <span className="font-bold text-[#DC2626]">Nomor Salah:</span>{' '}
                                    <span className="font-mono-num">{s.wrongNumbers}</span>
                                  </div>
                                </div>
                                <div className="pt-1 text-[#44403C] space-y-1">
                                  <div>
                                    <span className="font-bold text-[#1C1917]">Percobaan & Kesiapan:</span>{' '}
                                    Percobaan ke-{s.attemptNumber || 1} ·{' '}
                                    <span className="font-bold">
                                      {s.readinessStatus ||
                                        (s.score >= 75 && s.totalViolations === 0
                                          ? 'SIAP UJIAN BESOK'
                                          : 'HARUS BELAJAR LAGI')}
                                    </span>
                                  </div>
                                  <div>
                                    <span className="font-bold text-[#1C1917]">Rincian Kecurangan:</span>{' '}
                                    Keluar Tab/Aplikasi = {s.violations.tabBlurCount} · Split-Screen/Keluar Fullscreen ={' '}
                                    {s.violations.splitFullscreenCount} · Salin/Tempel/Pintasan ={' '}
                                    {s.violations.copyShortcutCount}
                                  </div>
                                  {s.syncError && (
                                    <span className="block text-[#B45309] mt-1">
                                      Catatan Sinkronisasi: {s.syncError}
                                    </span>
                                  )}
                                </div>
                              </td>
                            </tr>
                          )}
                        </Fragment>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      )}

      {activeTab === 'questions' && (() => {
        const currentBank = subjects.find((s) => s.id === teacherSubjectId) || subjects[0];
        const query = questionSearch.trim().toLowerCase();
        const keyCounts = { A: 0, B: 0, C: 0, D: 0 };
        currentBank.questions.forEach((q) => {
          keyCounts[q.correctKey] += 1;
        });
        const mappedQuestions = currentBank.questions.filter((q) => {
          if (selectedQuestionNum !== null && q.number !== selectedQuestionNum) {
            return false;
          }
          if (!query) return true;
          return (
            String(q.number) === query ||
            q.question.toLowerCase().includes(query) ||
            q.explanation.toLowerCase().includes(query) ||
            Object.values(q.options).some((opt) => opt.toLowerCase().includes(query))
          );
        });

        return (
          <div className="space-y-5">
            {/* Subject Selector + Search + Key Map */}
            <div className="mc-card p-5 bg-[#FAF7F0] space-y-4">
              <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
                <div>
                  <h2 className="font-pixel text-sm sm:text-base text-[#1C1917]">
                    Pemetaan Kunci Jawaban & Pembahasan Lengkap ({currentBank.name})
                  </h2>
                  <p className="text-xs text-[#57534E] mt-1">
                    Sebaran Kunci Jawaban: A = {keyCounts.A} · B = {keyCounts.B} · C = {keyCounts.C} · D = {keyCounts.D} (Opsi juga diacak per sesi siswa)
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full lg:w-auto lg:min-w-[440px]">
                  <div>
                    <label
                      htmlFor="teacher-subject-select"
                      className="block text-xs font-bold text-[#1C1917] mb-1"
                    >
                      Pilih Mata Pelajaran
                    </label>
                    <select
                      id="teacher-subject-select"
                      value={currentBank.id}
                      onChange={(e) => {
                        audioEngine.playClick();
                        setTeacherSubjectId(e.target.value);
                        setSelectedQuestionNum(null);
                      }}
                      className="mc-input w-full px-3 py-2 text-xs sm:text-sm font-semibold"
                    >
                      {subjects.map((s) => (
                        <option key={s.id} value={s.id}>
                          {s.name} ({s.questions.length} Soal)
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="teacher-question-search"
                      className="block text-xs font-bold text-[#1C1917] mb-1"
                    >
                      Cari Nomor / Kata Kunci
                    </label>
                    <input
                      id="teacher-question-search"
                      type="text"
                      value={questionSearch}
                      onChange={(e) => {
                        setQuestionSearch(e.target.value);
                        setSelectedQuestionNum(null);
                      }}
                      placeholder="Mis. 14, tajwid, tuas..."
                      className="mc-input w-full px-3 py-2 text-xs sm:text-sm"
                    />
                  </div>
                </div>
              </div>

              {/* Numbered Quick Map Grid */}
              <div className="pt-3 border-t border-[#2A241E]/15 space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold text-[#1C1917]">
                    Peta Nomor Soal & Kunci Jawaban (Klik nomor untuk fokus):
                  </span>
                  {selectedQuestionNum !== null && (
                    <button
                      type="button"
                      onClick={() => {
                        audioEngine.playClick();
                        setSelectedQuestionNum(null);
                      }}
                      className="text-xs font-bold text-[#0284C7] hover:underline"
                    >
                      Tampilkan Semua ({currentBank.questions.length} Soal)
                    </button>
                  )}
                </div>

                <div className="grid grid-cols-5 sm:grid-cols-10 gap-1.5">
                  {currentBank.questions.map((q) => {
                    const isFocused = selectedQuestionNum === q.number;
                    return (
                      <button
                        key={q.number}
                        type="button"
                        onClick={() => {
                          audioEngine.playClick();
                          setSelectedQuestionNum(isFocused ? null : q.number);
                        }}
                        className={`px-2 py-1.5 border-2 font-mono-num text-xs font-bold transition-colors flex items-center justify-center gap-1 ${
                          isFocused
                            ? 'bg-[#0284C7] text-white border-[#1C1917]'
                            : 'bg-white text-[#1C1917] border-[#2A241E]/40 hover:bg-[#DCFCE7] hover:border-[#16A34A]'
                        }`}
                      >
                        <span>{q.number}.</span>
                        <span className={isFocused ? 'text-[#FEF08A]' : 'text-[#15803D]'}>
                          {q.correctKey}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Mapped Question Cards */}
            {mappedQuestions.length === 0 ? (
              <div className="mc-card p-8 text-center text-sm text-[#57534E]">
                Tidak ditemukan soal yang sesuai dengan kata kunci tersebut.
              </div>
            ) : (
              <div className="space-y-4">
                {mappedQuestions.map((q) => (
                  <article key={q.number} className="mc-card p-5 space-y-3 bg-white">
                    <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-[#2A241E]/15">
                      <span className="font-pixel text-xs sm:text-sm text-[#1C1917]">
                        Nomor {q.number} · {currentBank.shortName}
                      </span>
                      <span className="font-mono-num text-xs font-bold text-[#14532D] bg-[#DCFCE7] px-2.5 py-1 border border-[#16A34A]">
                        Kunci Jawaban: {q.correctKey}
                      </span>
                    </div>

                    <RichText
                      text={q.question}
                      className="text-sm sm:text-base font-medium text-[#1C1917] leading-relaxed"
                    />

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs sm:text-sm">
                      {(['A', 'B', 'C', 'D'] as const).map((key) => {
                        const isAnswer = q.correctKey === key;
                        return (
                          <div
                            key={key}
                            className={`p-2.5 border-2 flex items-start gap-2 ${
                              isAnswer
                                ? 'bg-[#DCFCE7] border-[#16A34A] text-[#14532D] font-semibold'
                                : 'bg-[#FAF7F0] border-[#2A241E]/25 text-[#292524]'
                            }`}
                          >
                            <span className="font-mono-num font-bold shrink-0">{key}.</span>
                            <span className="flex-1">{formatMathText(q.options[key])}</span>
                            {isAnswer && <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-[#15803D]" />}
                          </div>
                        );
                      })}
                    </div>

                    <div className="p-3 bg-[#EFF6FF] border border-[#1D4ED8]/35 text-xs sm:text-sm text-[#1E3A8A] space-y-1">
                      <span className="font-bold block">Pembahasan Lengkap:</span>
                      <RichText text={q.explanation} />
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        );
      })()}

      {activeTab === 'settings' && (
        <div className="space-y-6">
          {/* Direct Google Drive & Google Sheets Integration */}
          <div className="mc-card p-6 space-y-4 bg-[#FAF7F0]">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="font-pixel text-sm sm:text-base text-[#1C1917]">
                  Kirim Langsung ke Google Drive & Google Sheets Guru
                </h2>
                <p className="text-xs sm:text-sm text-[#44403C] mt-1 leading-relaxed">
                  Siswa tetap tidak perlu login. Hubungkan akun Google Anda di sini untuk membuat file Spreadsheet rekap nilai langsung di Google Drive Anda dan mengirim seluruh hasil ujian dengan sekali klik.
                </p>
              </div>

              {googleUser && googleToken && (
                <button
                  type="button"
                  onClick={async () => {
                    audioEngine.playClick();
                    await signOutGoogleWorkspace();
                    setGoogleUser(null);
                    setGoogleToken(null);
                    setDriveFiles([]);
                  }}
                  className="mc-btn mc-btn-stone px-3 py-1.5 text-xs font-bold"
                >
                  Putuskan Akun Google ({googleUser.email})
                </button>
              )}
            </div>

            {!googleToken ? (
              <div className="flex flex-wrap items-center gap-4 pt-1">
                <button
                  type="button"
                  disabled={googleLoading}
                  onClick={handleConnectGoogleAndAutoSync}
                  className="gsi-material-button inline-flex items-center gap-3 px-4 py-2.5 bg-white border-2 border-[#1C1917] shadow-[0_3px_0_#1C1917] text-sm font-semibold text-[#1C1917] hover:bg-[#F5F5F4] disabled:opacity-50"
                >
                  <svg className="w-5 h-5 shrink-0" viewBox="0 0 48 48" aria-hidden="true">
                    <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
                    <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" />
                    <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z" />
                    <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
                  </svg>
                  <span>{googleLoading ? 'Menghubungkan & Menyinkronkan...' : 'Sign in with Google'}</span>
                </button>
                <span className="text-xs text-[#57534E]">
                  Otomatis menarik data Drive & mengirim nilai siswa baru saat guru masuk.
                </span>
              </div>
            ) : (
              <div className="space-y-4 pt-1">
                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    disabled={googleLoading}
                    onClick={() => {
                      audioEngine.playClick();
                      setConfirmAction({ type: 'create_sheet' });
                    }}
                    className="mc-btn mc-btn-emerald px-4 py-2 text-xs sm:text-sm font-bold flex items-center gap-1.5"
                  >
                    <FileSpreadsheet className="w-4 h-4" />
                    <span>Buat Spreadsheet Baru di Google Drive</span>
                  </button>

                  {spreadsheetId && (
                    <>
                      <button
                        type="button"
                        disabled={googleLoading || submissions.length === 0}
                        onClick={() => {
                          audioEngine.playClick();
                          setConfirmAction({ type: 'sync_sheets', targetSpreadsheetId: spreadsheetId });
                        }}
                        className="mc-btn mc-btn-diamond px-4 py-2 text-xs sm:text-sm font-bold flex items-center gap-1.5 disabled:opacity-45"
                      >
                        <RefreshCw className={`w-4 h-4 ${googleLoading ? 'animate-spin' : ''}`} />
                        <span>Kirim {submissions.length} Data Ujian ke Drive</span>
                      </button>

                      <button
                        type="button"
                        disabled={googleLoading}
                        onClick={() => {
                          audioEngine.playClick();
                          runTwoWayDriveSync(googleToken, token, spreadsheetId, submissions);
                        }}
                        className="mc-btn mc-btn-oak px-4 py-2 text-xs sm:text-sm font-bold flex items-center gap-1.5 disabled:opacity-45"
                      >
                        <RefreshCw className={`w-4 h-4 ${googleLoading ? 'animate-spin' : ''}`} />
                        <span>Tarik & Sinkronkan 2 Arah</span>
                      </button>
                    </>
                  )}

                  {spreadsheetUrl && (
                    <a
                      href={spreadsheetUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mc-btn mc-btn-stone px-4 py-2 text-xs sm:text-sm font-bold flex items-center gap-1.5"
                    >
                      <ExternalLink className="w-4 h-4" />
                      <span>Buka Spreadsheet di Drive</span>
                    </a>
                  )}
                </div>

                {driveFiles.length > 0 && (
                  <div className="space-y-1.5">
                    <label className="block text-xs font-bold text-[#1C1917]">
                      Atau Pilih Spreadsheet yang Sudah Ada di Google Drive Anda:
                    </label>
                    <select
                      value={spreadsheetId}
                      onChange={async (e) => {
                        const chosenId = e.target.value;
                        const file = driveFiles.find((f) => f.id === chosenId);
                        const chosenUrl =
                          file?.webViewLink ||
                          (chosenId ? `https://docs.google.com/spreadsheets/d/${chosenId}/edit` : '');
                        setSpreadsheetId(chosenId);
                        setSpreadsheetUrl(chosenUrl);
                        if (token && chosenId) {
                          await fetch('/api/teacher/settings', {
                            method: 'POST',
                            headers: {
                              'Content-Type': 'application/json',
                              Authorization: `Bearer ${token}`,
                            },
                            body: JSON.stringify({ spreadsheetId: chosenId, spreadsheetUrl: chosenUrl }),
                          });
                        }
                      }}
                      className="mc-input w-full max-w-xl px-3 py-2 text-xs sm:text-sm"
                    >
                      <option value="">-- Pilih Spreadsheet --</option>
                      {driveFiles.map((f) => (
                        <option key={f.id} value={f.id}>
                          {f.name}
                        </option>
                      ))}
                    </select>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* APPS_SCRIPT_URL Settings */}
          <div className="mc-card p-6 space-y-4">
            <h2 className="font-pixel text-sm sm:text-base text-[#1C1917]">
              Integrasi Otomatis Google Spreadsheet (24 Jam Tanpa Guru Online)
            </h2>
            <p className="text-sm text-[#44403C] leading-relaxed">
              Tempelkan URL Web App Google Apps Script (<code className="font-mono-num">doPost</code>) Anda agar setiap siswa menekan Kumpulkan, nilai langsung tercatat rapi ke Google Spreadsheet 24 jam tanpa guru harus online.
            </p>

            {authStatus?.isVercel && (
              <div className="p-3 bg-[#FEF3C7] border border-[#D97706] text-xs text-[#78350F] space-y-1">
                <p className="font-bold">Mode Vercel Serverless Aktif</p>
                <p>
                  Agar data nilai tersimpan permanen 24 jam tanpa terdampak reset container Vercel, pastikan{' '}
                  <strong>APPS_SCRIPT_URL</strong> dan <strong>TEACHER_PASSCODE</strong> sudah diisi di{' '}
                  <em>Vercel Project Settings → Environment Variables</em>, serta tambahkan domain{' '}
                  <code className="font-mono-num">
                    {typeof window !== 'undefined' ? window.location.hostname : '*.vercel.app'}
                  </code>{' '}
                  ke <em>Firebase Console → Authentication → Authorized domains</em> untuk login Google Drive.
                </p>
              </div>
            )}

            {envAppsScriptConfigured && (
              <div className="p-3 bg-[#DCFCE7] border border-[#16A34A] text-xs text-[#14532D]">
                Environment variable <strong>APPS_SCRIPT_URL</strong> terdeteksi aktif di server.
              </div>
            )}

            <form onSubmit={handleSaveSettings} className="space-y-3">
              <div>
                <label htmlFor="apps-script-url" className="block text-xs font-bold text-[#1C1917] mb-1.5">
                  APPS_SCRIPT_URL (Web App Exec URL)
                </label>
                <input
                  id="apps-script-url"
                  type="url"
                  value={appsScriptUrl}
                  onChange={(e) => setAppsScriptUrl(e.target.value)}
                  placeholder="https://script.google.com/macros/s/.../exec"
                  className="mc-input w-full px-3 py-2.5 text-sm font-mono-num"
                />
              </div>

              <div className="flex flex-wrap gap-3">
                <button
                  type="submit"
                  className="mc-btn mc-btn-emerald px-4 py-2 text-xs sm:text-sm font-bold"
                >
                  Simpan URL
                </button>

                <button
                  type="button"
                  disabled={testingConn}
                  onClick={handleTestConnection}
                  className="mc-btn mc-btn-diamond px-4 py-2 text-xs sm:text-sm font-bold flex items-center gap-1.5"
                >
                  <Wifi className="w-4 h-4" />
                  <span>{testingConn ? 'Menguji...' : 'Uji Koneksi (Verifikasi JSON)'}</span>
                </button>

                <button
                  type="button"
                  disabled={syncingPending || pendingCount === 0}
                  onClick={handleSyncPending}
                  className="mc-btn mc-btn-oak px-4 py-2 text-xs sm:text-sm font-bold flex items-center gap-1.5 disabled:opacity-45"
                >
                  <RefreshCw className={`w-4 h-4 ${syncingPending ? 'animate-spin' : ''}`} />
                  <span>Sinkronkan Data Tertunda ({pendingCount})</span>
                </button>
              </div>
            </form>

            {settingsMsg && (
              <div
                className={`p-3 border-2 text-xs sm:text-sm flex items-center gap-2 ${
                  settingsMsg.ok
                    ? 'bg-[#DCFCE7] border-[#16A34A] text-[#14532D]'
                    : 'bg-[#FEE2E2] border-[#DC2626] text-[#991B1B]'
                }`}
              >
                {settingsMsg.ok ? (
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                ) : (
                  <XCircle className="w-4 h-4 shrink-0" />
                )}
                <span>{settingsMsg.text}</span>
              </div>
            )}
          </div>

          {/* Copyable Google Apps Script Code */}
          <div className="mc-card p-6 space-y-3 bg-[#FAF7F0]">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="font-pixel text-sm text-[#1C1917]">
                  Kode Google Apps Script (doPost + Lock Anti-Duplikat)
                </h3>
                <p className="text-xs text-[#57534E] mt-0.5">
                  Di Spreadsheet Google Drive Anda → Ekstensi → Apps Script → Tempel kode berikut → Deploy sebagai Web App (Akses: Anyone / Siapa saja).
                </p>
              </div>

              <button
                type="button"
                onClick={() => {
                  audioEngine.playClick();
                  navigator.clipboard?.writeText(APPS_SCRIPT_SNIPPET);
                  setCopiedSnippet(true);
                  setTimeout(() => setCopiedSnippet(false), 2000);
                }}
                className="mc-btn mc-btn-stone px-3.5 py-2 text-xs font-bold flex items-center gap-1.5"
              >
                {copiedSnippet ? <Check className="w-3.5 h-3.5 text-[#16A34A]" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copiedSnippet ? 'Tersalin!' : 'Salin Kode Script'}</span>
              </button>
            </div>

            <pre className="p-4 bg-[#1C1917] text-[#F5F5F4] text-xs font-mono-num overflow-x-auto border-2 border-[#2A241E] max-h-96">
              {APPS_SCRIPT_SNIPPET}
            </pre>
          </div>
        </div>
      )}

      {/* Confirmation dialog before creating/mutating Google Drive & Sheets data */}
      {confirmAction && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4">
          <div className="mc-card max-w-md w-full p-6 space-y-4">
            <div className="flex items-start gap-3">
              <AlertTriangle className="w-6 h-6 text-[#B45309] shrink-0 mt-0.5" />
              <div>
                <h3 className="font-pixel text-sm sm:text-base text-[#1C1917]">
                  {confirmAction.type === 'create_sheet'
                    ? 'Buat Spreadsheet di Google Drive?'
                    : 'Kirim Data Ujian ke Google Sheets?'}
                </h3>
                <p className="text-xs sm:text-sm text-[#44403C] mt-1.5 leading-relaxed">
                  {confirmAction.type === 'create_sheet'
                    ? 'Aplikasi akan membuat file Spreadsheet baru berjudul "Rekap Nilai SAS Kelas 8 - MauPintar" di Google Drive Anda lengkap dengan 15 kolom header.'
                    : `Aplikasi akan menulis hingga ${submissions.length} hasil ujian (melewati ID Sesi yang sudah ada agar tidak duplikat) ke Spreadsheet di Google Drive Anda.`}
                </p>
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => {
                  audioEngine.playClick();
                  setConfirmAction(null);
                }}
                className="mc-btn mc-btn-stone px-4 py-2 text-xs sm:text-sm font-bold"
              >
                Batal
              </button>
              <button
                type="button"
                disabled={googleLoading}
                onClick={async () => {
                  if (!googleToken || !token) return;
                  const action = confirmAction;
                  setConfirmAction(null);
                  setGoogleLoading(true);
                  setSettingsMsg(null);
                  audioEngine.playClick();
                  try {
                    if (action.type === 'create_sheet') {
                      const created = await createSasSpreadsheet(googleToken);
                      setSpreadsheetId(created.spreadsheetId);
                      setSpreadsheetUrl(created.spreadsheetUrl);
                      await fetch('/api/teacher/settings', {
                        method: 'POST',
                        headers: {
                          'Content-Type': 'application/json',
                          Authorization: `Bearer ${token}`,
                        },
                        body: JSON.stringify({
                          spreadsheetId: created.spreadsheetId,
                          spreadsheetUrl: created.spreadsheetUrl,
                        }),
                      });
                      const files = await listAppSpreadsheets(googleToken);
                      setDriveFiles(files);
                      setSettingsMsg({
                        ok: true,
                        text: 'Spreadsheet "Rekap Nilai SAS Kelas 8 - MauPintar" berhasil dibuat di Google Drive Anda! Klik tombol Kirim Data Ujian untuk mengisi seluruh nilai.',
                      });
                    } else {
                      const res = await syncSubmissionsToGoogleSheet(
                        googleToken,
                        action.targetSpreadsheetId,
                        submissions
                      );
                      await fetch('/api/teacher/mark-synced', {
                        method: 'POST',
                        headers: {
                          'Content-Type': 'application/json',
                          Authorization: `Bearer ${token}`,
                        },
                        body: JSON.stringify({
                          sessionIds: submissions.map((s) => s.sessionId),
                        }),
                      });
                      loadTeacherData(token);
                      audioEngine.playXpOrb();
                      setSettingsMsg({
                        ok: true,
                        text: `Berhasil mengirim ${res.appendedCount} data ujian ke tab "${res.sheetTitle}" di Google Spreadsheet Anda (${res.skippedDuplicates} duplikat dilewati).`,
                      });
                    }
                  } catch (err) {
                    setSettingsMsg({
                      ok: false,
                      text: err instanceof Error ? err.message : 'Gagal mengakses Google Drive / Sheets.',
                    });
                  } finally {
                    setGoogleLoading(false);
                  }
                }}
                className="mc-btn mc-btn-emerald px-4 py-2 text-xs sm:text-sm font-bold"
              >
                Ya, Lanjutkan
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
