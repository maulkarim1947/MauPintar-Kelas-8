import fs from 'fs';
import path from 'path';
import crypto from 'crypto';
import type { ActiveExamSession, ExamSubmission } from '../src/types.js';

export interface TeacherSettings {
  appsScriptUrl: string;
  spreadsheetId?: string;
  spreadsheetUrl?: string;
  teacherPasscodeHash?: string;
}

export interface PersistedStore {
  settings: TeacherSettings;
  submissions: ExamSubmission[];
  inProgress: Record<string, ActiveExamSession>;
}

const DEFAULT_STORE: PersistedStore = {
  settings: {
    appsScriptUrl: '',
  },
  submissions: [],
  inProgress: {},
};

let memoryStore: PersistedStore | null = null;
let activeStorePath: string | null = null;

function resolveWritableStorePath(): string | null {
  if (activeStorePath) return activeStorePath;

  const candidates = [
    path.resolve(process.cwd(), 'data', 'store.json'),
    path.resolve('/tmp', 'maupintar-sas8-store.json'),
  ];

  for (const candidate of candidates) {
    try {
      const dir = path.dirname(candidate);
      if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir, { recursive: true });
      }
      if (!fs.existsSync(candidate)) {
        fs.writeFileSync(candidate, JSON.stringify(DEFAULT_STORE, null, 2), 'utf8');
      } else {
        fs.accessSync(candidate, fs.constants.R_OK | fs.constants.W_OK);
      }
      activeStorePath = candidate;
      return candidate;
    } catch {
      // Read-only filesystem fallback: try next candidate
    }
  }
  return null;
}

export function readStore(): PersistedStore {
  if (memoryStore) {
    return memoryStore;
  }
  const filePath = resolveWritableStorePath();
  if (filePath) {
    try {
      const raw = fs.readFileSync(filePath, 'utf8');
      const parsed = JSON.parse(raw) as Partial<PersistedStore>;
      memoryStore = {
        settings: {
          appsScriptUrl: parsed.settings?.appsScriptUrl || '',
          spreadsheetId: parsed.settings?.spreadsheetId || '',
          spreadsheetUrl: parsed.settings?.spreadsheetUrl || '',
          teacherPasscodeHash: parsed.settings?.teacherPasscodeHash,
        },
        submissions: Array.isArray(parsed.submissions) ? parsed.submissions : [],
        inProgress: parsed.inProgress && typeof parsed.inProgress === 'object' ? parsed.inProgress : {},
      };
      return memoryStore;
    } catch {
      // Fall through to default memory store
    }
  }
  memoryStore = structuredClone(DEFAULT_STORE);
  return memoryStore;
}

export function writeStore(next: PersistedStore): void {
  memoryStore = next;
  const filePath = resolveWritableStorePath();
  if (filePath) {
    try {
      fs.writeFileSync(filePath, JSON.stringify(next, null, 2), 'utf8');
    } catch {
      // Keep working in memory if disk becomes read-only
    }
  }
}

export function hashPasscode(passcode: string): string {
  const salt = crypto.randomBytes(16).toString('hex');
  const derived = crypto.scryptSync(passcode, salt, 64).toString('hex');
  return `${salt}:${derived}`;
}

export function verifyHashedPasscode(passcode: string, storedHash: string): boolean {
  const parts = storedHash.split(':');
  if (parts.length !== 2) return false;
  const [salt, expectedHex] = parts;
  const derived = crypto.scryptSync(passcode, salt, 64);
  const expected = Buffer.from(expectedHex, 'hex');
  if (derived.length !== expected.length) return false;
  return crypto.timingSafeEqual(derived, expected);
}

export function safeComparePlain(a: string, b: string): boolean {
  const hashA = crypto.createHash('sha256').update(a).digest();
  const hashB = crypto.createHash('sha256').update(b).digest();
  return crypto.timingSafeEqual(hashA, hashB);
}
