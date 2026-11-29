import { initializeApp, getApps } from 'firebase/app';
import {
  getAuth,
  GoogleAuthProvider,
  onAuthStateChanged,
  signInWithPopup,
  type User,
} from 'firebase/auth';
import firebaseConfig from '../../firebase-applet-config.json';
import { SUBJECT_BANKS } from '../content/questions';
import type { ExamSubmission, HonestyStatus } from '../types';

export const SCOPES = [
  'https://www.googleapis.com/auth/drive.file',
  'https://www.googleapis.com/auth/spreadsheets',
];

const app = getApps().length > 0 ? getApps()[0] : initializeApp(firebaseConfig);
const auth = getAuth(app);

const provider = new GoogleAuthProvider();
for (const scope of SCOPES) {
  provider.addScope(scope);
}

// Strict in-memory token cache (never stored in localStorage or sessionStorage)
let cachedAccessToken: string | null = null;
let isSigningIn = false;

export function initGoogleWorkspaceAuth(
  onReady?: (user: User, token: string) => void,
  onSignedOut?: () => void
) {
  return onAuthStateChanged(auth, (user) => {
    if (user && cachedAccessToken) {
      onReady?.(user, cachedAccessToken);
    } else if (!isSigningIn) {
      if (!user) cachedAccessToken = null;
      onSignedOut?.();
    }
  });
}

export async function signInGoogleWorkspace(): Promise<{
  user: User;
  accessToken: string;
}> {
  isSigningIn = true;
  try {
    const result = await signInWithPopup(auth, provider);
    const credential = GoogleAuthProvider.credentialFromResult(result);
    if (!credential?.accessToken) {
      throw new Error('Token akses Google Drive & Sheets tidak tersedia. Silakan coba lagi.');
    }
    cachedAccessToken = credential.accessToken;
    return { user: result.user, accessToken: cachedAccessToken };
  } catch (err) {
    const code =
      typeof err === 'object' && err !== null && 'code' in err
        ? String((err as { code?: unknown }).code || '')
        : '';
    if (code === 'auth/unauthorized-domain') {
      const host = typeof window !== 'undefined' ? window.location.hostname : 'domain Vercel Anda';
      throw new Error(
        `Domain "${host}" belum terdaftar di Firebase Authentication. Buka Firebase Console → Authentication → Settings → Authorized domains lalu tambahkan "${host}".`
      );
    }
    if (code === 'auth/popup-blocked') {
      throw new Error(
        'Popup login Google diblokir oleh browser. Izinkan pop-up untuk situs ini lalu klik Sign in with Google lagi.'
      );
    }
    if (code === 'auth/popup-closed-by-user') {
      throw new Error('Jendela login Google ditutup sebelum proses selesai.');
    }
    throw err;
  } finally {
    isSigningIn = false;
  }
}

export async function signOutGoogleWorkspace(): Promise<void> {
  await auth.signOut();
  cachedAccessToken = null;
}

export function getCachedWorkspaceToken(): string | null {
  return cachedAccessToken;
}

export const DEFAULT_SPREADSHEET_TITLE = 'Rekap Nilai SAS Kelas 8 - MauPintar';

export const SHEET_HEADERS = [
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
  'ID Sesi (Anti-Duplikat)',
];

function escapeSheetRange(title: string): string {
  return `'${title.replace(/'/g, "''")}'`;
}

export async function listAppSpreadsheets(accessToken: string): Promise<
  Array<{ id: string; name: string; webViewLink?: string }>
> {
  const q = encodeURIComponent(
    "mimeType='application/vnd.google-apps.spreadsheet' and trashed=false"
  );
  const res = await fetch(
    `https://www.googleapis.com/drive/v3/files?q=${q}&fields=files(id,name,webViewLink)&orderBy=modifiedTime desc&pageSize=20`,
    {
      headers: { Authorization: `Bearer ${accessToken}` },
    }
  );
  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`Gagal membaca Google Drive: ${errText}`);
  }
  const data = (await res.json()) as {
    files?: Array<{ id: string; name: string; webViewLink?: string }>;
  };
  return data.files || [];
}

export async function createSasSpreadsheet(
  accessToken: string,
  title = DEFAULT_SPREADSHEET_TITLE
): Promise<{ spreadsheetId: string; spreadsheetUrl: string; sheetTitle: string }> {
  const sheetTitle = 'Rekap SAS 8';
  const createRes = await fetch('https://sheets.googleapis.com/v4/spreadsheets', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${accessToken}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      properties: { title },
      sheets: [{ properties: { title: sheetTitle } }],
    }),
  });
  if (!createRes.ok) {
    const errText = await createRes.text();
    throw new Error(`Gagal membuat Spreadsheet di Google Drive: ${errText}`);
  }
  const created = (await createRes.json()) as {
    spreadsheetId: string;
    spreadsheetUrl: string;
    sheets?: Array<{ properties?: { title?: string } }>;
  };
  const actualTitle = created.sheets?.[0]?.properties?.title || sheetTitle;

  await fetch(
    `https://sheets.googleapis.com/v4/spreadsheets/${created.spreadsheetId}/values/${encodeURIComponent(
      `${escapeSheetRange(actualTitle)}!A1:O1`
    )}?valueInputOption=USER_ENTERED`,
    {
      method: 'PUT',
      headers: {
        Authorization: `Bearer ${accessToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        values: [SHEET_HEADERS],
      }),
    }
  );

  return {
    spreadsheetId: created.spreadsheetId,
    spreadsheetUrl:
      created.spreadsheetUrl ||
      `https://docs.google.com/spreadsheets/d/${created.spreadsheetId}/edit`,
    sheetTitle: actualTitle,
  };
}

export async function findOrCreateSasSpreadsheet(
  accessToken: string,
  preferredSpreadsheetId?: string
): Promise<{
  spreadsheetId: string;
  spreadsheetUrl: string;
  files: Array<{ id: string; name: string; webViewLink?: string }>;
  createdNew: boolean;
}> {
  const files = await listAppSpreadsheets(accessToken);

  if (preferredSpreadsheetId) {
    const matched = files.find((f) => f.id === preferredSpreadsheetId);
    if (matched) {
      return {
        spreadsheetId: matched.id,
        spreadsheetUrl:
          matched.webViewLink || `https://docs.google.com/spreadsheets/d/${matched.id}/edit`,
        files,
        createdNew: false,
      };
    }
    // Verify directly via Sheets API in case file wasn't in top 20 list
    const checkRes = await fetch(
      `https://sheets.googleapis.com/v4/spreadsheets/${preferredSpreadsheetId}?fields=spreadsheetId,spreadsheetUrl`,
      { headers: { Authorization: `Bearer ${accessToken}` } }
    );
    if (checkRes.ok) {
      const meta = (await checkRes.json()) as { spreadsheetId: string; spreadsheetUrl?: string };
      return {
        spreadsheetId: meta.spreadsheetId,
        spreadsheetUrl:
          meta.spreadsheetUrl ||
          `https://docs.google.com/spreadsheets/d/${meta.spreadsheetId}/edit`,
        files,
        createdNew: false,
      };
    }
  }

  const byTitle = files.find((f) => f.name === DEFAULT_SPREADSHEET_TITLE);
  if (byTitle) {
    return {
      spreadsheetId: byTitle.id,
      spreadsheetUrl:
        byTitle.webViewLink || `https://docs.google.com/spreadsheets/d/${byTitle.id}/edit`,
      files,
      createdNew: false,
    };
  }

  const created = await createSasSpreadsheet(accessToken, DEFAULT_SPREADSHEET_TITLE);
  const refreshedFiles = await listAppSpreadsheets(accessToken);
  return {
    spreadsheetId: created.spreadsheetId,
    spreadsheetUrl: created.spreadsheetUrl,
    files: refreshedFiles,
    createdNew: true,
  };
}

function parseTimestampToIso(raw: string): string {
  if (!raw) return new Date().toISOString();
  const direct = Date.parse(raw);
  if (!Number.isNaN(direct)) return new Date(direct).toISOString();

  // Parse Indonesian format like "29/11/2026, 09.10.05" or "29/11/2026 09:10:05"
  const m = raw.match(/(\d{1,2})\/(\d{1,2})\/(\d{4})[,\s]+(\d{1,2})[.:](\d{1,2})(?:[.:](\d{1,2}))?/);
  if (m) {
    const [, dd, mm, yyyy, hh, min, sec = '0'] = m;
    const d = new Date(
      Number(yyyy),
      Number(mm) - 1,
      Number(dd),
      Number(hh),
      Number(min),
      Number(sec)
    );
    if (!Number.isNaN(d.getTime())) return d.toISOString();
  }
  return new Date().toISOString();
}

function countCommaNumbers(str: string): number {
  if (!str || str.trim() === '-') return 0;
  return str
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean).length;
}

export async function readSubmissionsFromGoogleSheet(
  accessToken: string,
  spreadsheetId: string
): Promise<{ submissions: ExamSubmission[]; sheetTitle: string }> {
  const metaRes = await fetch(
    `https://sheets.googleapis.com/v4/spreadsheets/${spreadsheetId}?fields=sheets.properties.title`,
    {
      headers: { Authorization: `Bearer ${accessToken}` },
    }
  );
  if (!metaRes.ok) {
    const errText = await metaRes.text();
    throw new Error(`Gagal membuka metadata Spreadsheet: ${errText}`);
  }
  const meta = (await metaRes.json()) as {
    sheets?: Array<{ properties?: { title?: string } }>;
  };
  const sheetTitle = meta.sheets?.[0]?.properties?.title || 'Sheet1';
  const quotedTitle = escapeSheetRange(sheetTitle);

  const readRes = await fetch(
    `https://sheets.googleapis.com/v4/spreadsheets/${spreadsheetId}/values/${encodeURIComponent(
      `${quotedTitle}!A1:O`
    )}`,
    {
      headers: { Authorization: `Bearer ${accessToken}` },
    }
  );
  if (!readRes.ok) {
    const errText = await readRes.text();
    throw new Error(`Gagal membaca isi Spreadsheet: ${errText}`);
  }
  const data = (await readRes.json()) as { values?: string[][] };
  const rows = data.values || [];

  const parsed: ExamSubmission[] = [];
  for (let i = 1; i < rows.length; i++) {
    const r = rows[i];
    if (!r || r.length < 6) continue;
    const studentName = String(r[1] || '').trim();
    if (!studentName) continue;

    const subjectName = String(r[3] || '').trim();
    const matchedSubj = SUBJECT_BANKS.find(
      (s) =>
        s.name.toLowerCase() === subjectName.toLowerCase() ||
        s.shortName.toLowerCase() === subjectName.toLowerCase()
    );

    const modeLabel = String(r[4] || 'Simulasi Penuh (30 Soal)');
    const isQuick = modeLabel.toLowerCase().includes('10') || modeLabel.toLowerCase().includes('cepat');
    const score = Math.max(0, Math.min(100, Number(r[5]) || 0));
    const correctNumbers = String(r[7] || '-');
    const wrongNumbers = String(r[8] || '-');
    const correctCount = countCommaNumbers(correctNumbers);
    const wrongCount = countCommaNumbers(wrongNumbers);
    const totalQuestions = correctCount + wrongCount || (isQuick ? 10 : 30);

    const tabBlurCount = Number(r[10]) || 0;
    const splitFullscreenCount = Number(r[11]) || 0;
    const copyShortcutCount = Number(r[12]) || 0;
    const totalViolations = Number(r[9]) || tabBlurCount + splitFullscreenCount + copyShortcutCount;

    const rawHonesty = String(r[13] || '').trim();
    const honestyStatus: HonestyStatus =
      rawHonesty === 'Pelanggaran Fokus' || rawHonesty === 'Perlu Perhatian'
        ? rawHonesty
        : 'Jujur Penuh';

    const sessionId =
      String(r[14] || '').trim() ||
      `DRIVE-ROW-${i}-${studentName.replace(/\s+/g, '-').toUpperCase()}`;

    parsed.push({
      sessionId,
      submittedAt: parseTimestampToIso(String(r[0] || '')),
      studentName,
      studentClass: String(r[2] || '-'),
      subjectId: matchedSubj?.id || subjectName.toLowerCase().replace(/\s+/g, '-'),
      subjectName: subjectName || matchedSubj?.name || 'Lainnya',
      mode: isQuick ? 'quick' : 'full',
      modeLabel,
      totalQuestions,
      correctCount,
      wrongCount,
      score,
      kkmPassed: score >= 75,
      kkmStatus: String(r[6] || (score >= 75 ? 'Tuntas (KKM >= 75)' : 'Belum Tuntas (< 75)')),
      correctNumbers,
      wrongNumbers,
      totalViolations,
      violations: {
        tabBlurCount,
        splitFullscreenCount,
        copyShortcutCount,
      },
      violationSummary:
        totalViolations === 0
          ? 'Tidak ada pelanggaran (0)'
          : `Keluar Tab/Aplikasi: ${tabBlurCount}, Split-Screen/Keluar Fullscreen: ${splitFullscreenCount}, Salin/Tempel/Pintasan: ${copyShortcutCount}`,
      honestyStatus,
      durationUsedSeconds: 0,
      attemptNumber: 1,
      readinessStatus: score >= 75 && totalViolations === 0 ? 'Siap Ujian Besok!' : 'Harus Belajar Lagi',
      syncedToSheet: true,
    });
  }

  return { submissions: parsed, sheetTitle };
}

export async function syncSubmissionsToGoogleSheet(
  accessToken: string,
  spreadsheetId: string,
  submissions: ExamSubmission[]
): Promise<{ appendedCount: number; skippedDuplicates: number; sheetTitle: string }> {
  const metaRes = await fetch(
    `https://sheets.googleapis.com/v4/spreadsheets/${spreadsheetId}?fields=sheets.properties.title`,
    {
      headers: { Authorization: `Bearer ${accessToken}` },
    }
  );
  if (!metaRes.ok) {
    const errText = await metaRes.text();
    throw new Error(`Gagal membuka metadata Spreadsheet: ${errText}`);
  }
  const meta = (await metaRes.json()) as {
    sheets?: Array<{ properties?: { title?: string } }>;
  };
  const sheetTitle = meta.sheets?.[0]?.properties?.title || 'Sheet1';
  const quotedTitle = escapeSheetRange(sheetTitle);

  const readRes = await fetch(
    `https://sheets.googleapis.com/v4/spreadsheets/${spreadsheetId}/values/${encodeURIComponent(
      `${quotedTitle}!A1:O`
    )}`,
    {
      headers: { Authorization: `Bearer ${accessToken}` },
    }
  );
  if (!readRes.ok) {
    const errText = await readRes.text();
    throw new Error(`Gagal membaca isi Spreadsheet: ${errText}`);
  }
  const existing = (await readRes.json()) as { values?: string[][] };
  const existingRows = existing.values || [];

  const rowsToAppend: Array<Array<string | number>> = [];
  if (existingRows.length === 0) {
    rowsToAppend.push(SHEET_HEADERS);
  }

  const seenSessionIds = new Set<string>();
  for (let i = 1; i < existingRows.length; i++) {
    const idVal = existingRows[i]?.[14];
    if (idVal) seenSessionIds.add(String(idVal).trim());
  }

  let skippedDuplicates = 0;
  let appendedCount = 0;

  const ordered = [...submissions].reverse();
  for (const sub of ordered) {
    if (seenSessionIds.has(sub.sessionId)) {
      skippedDuplicates++;
      continue;
    }
    seenSessionIds.add(sub.sessionId);
    rowsToAppend.push([
      new Date(sub.submittedAt).toLocaleString('id-ID'),
      sub.studentName,
      sub.studentClass,
      sub.subjectName,
      sub.modeLabel,
      sub.score,
      sub.kkmStatus,
      sub.correctNumbers || '-',
      sub.wrongNumbers || '-',
      sub.totalViolations,
      sub.violations.tabBlurCount,
      sub.violations.splitFullscreenCount,
      sub.violations.copyShortcutCount,
      sub.honestyStatus,
      sub.sessionId,
    ]);
    appendedCount++;
  }

  if (rowsToAppend.length > 0) {
    const appendRes = await fetch(
      `https://sheets.googleapis.com/v4/spreadsheets/${spreadsheetId}/values/${encodeURIComponent(
        `${quotedTitle}!A1:O1`
      )}:append?valueInputOption=USER_ENTERED&insertDataOption=INSERT_ROWS`,
      {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${accessToken}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          values: rowsToAppend,
        }),
      }
    );
    if (!appendRes.ok) {
      const errText = await appendRes.text();
      throw new Error(`Gagal menulis data ke Spreadsheet: ${errText}`);
    }
  }

  return { appendedCount, skippedDuplicates, sheetTitle };
}
