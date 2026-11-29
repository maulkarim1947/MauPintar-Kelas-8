// server/app.ts
import express from "express";
import crypto2 from "crypto";

// server/store.ts
import fs from "fs";
import path from "path";
import crypto from "crypto";
var DEFAULT_STORE = {
  settings: {
    appsScriptUrl: ""
  },
  submissions: [],
  inProgress: {}
};
var memoryStore = null;
var activeStorePath = null;
var activeStorageMode = "memory-only";
function readSeedStoreIfPresent(localPath) {
  try {
    if (!fs.existsSync(localPath)) return null;
    const raw = fs.readFileSync(localPath, "utf8");
    const parsed = JSON.parse(raw);
    return {
      settings: {
        appsScriptUrl: parsed.settings?.appsScriptUrl || "",
        spreadsheetId: parsed.settings?.spreadsheetId || "",
        spreadsheetUrl: parsed.settings?.spreadsheetUrl || "",
        teacherPasscodeHash: parsed.settings?.teacherPasscodeHash
      },
      submissions: Array.isArray(parsed.submissions) ? parsed.submissions : [],
      inProgress: parsed.inProgress && typeof parsed.inProgress === "object" ? parsed.inProgress : {}
    };
  } catch {
    return null;
  }
}
function resolveWritableStorePath() {
  if (activeStorePath) return activeStorePath;
  const localPath = path.resolve(process.cwd(), "data", "store.json");
  const tmpPath = path.resolve("/tmp", "maupintar-sas8-store.json");
  const seedStore = readSeedStoreIfPresent(localPath);
  const candidates = [
    { filePath: localPath, mode: "local-disk" },
    { filePath: tmpPath, mode: "vercel-tmp" }
  ];
  for (const candidate of candidates) {
    try {
      const dir = path.dirname(candidate.filePath);
      if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir, { recursive: true });
      }
      if (!fs.existsSync(candidate.filePath)) {
        const initial = candidate.mode === "vercel-tmp" && seedStore ? seedStore : DEFAULT_STORE;
        fs.writeFileSync(candidate.filePath, JSON.stringify(initial, null, 2), "utf8");
      } else {
        fs.accessSync(candidate.filePath, fs.constants.R_OK | fs.constants.W_OK);
      }
      activeStorePath = candidate.filePath;
      activeStorageMode = candidate.mode;
      return candidate.filePath;
    } catch {
    }
  }
  activeStorageMode = "memory-only";
  return null;
}
function getStorageMode() {
  resolveWritableStorePath();
  return activeStorageMode;
}
function readStore() {
  if (memoryStore) {
    return memoryStore;
  }
  const filePath = resolveWritableStorePath();
  if (filePath) {
    try {
      const raw = fs.readFileSync(filePath, "utf8");
      const parsed = JSON.parse(raw);
      memoryStore = {
        settings: {
          appsScriptUrl: parsed.settings?.appsScriptUrl || "",
          spreadsheetId: parsed.settings?.spreadsheetId || "",
          spreadsheetUrl: parsed.settings?.spreadsheetUrl || "",
          teacherPasscodeHash: parsed.settings?.teacherPasscodeHash
        },
        submissions: Array.isArray(parsed.submissions) ? parsed.submissions : [],
        inProgress: parsed.inProgress && typeof parsed.inProgress === "object" ? parsed.inProgress : {}
      };
      return memoryStore;
    } catch {
    }
  }
  memoryStore = structuredClone(DEFAULT_STORE);
  return memoryStore;
}
function writeStore(next) {
  memoryStore = next;
  const filePath = resolveWritableStorePath();
  if (filePath) {
    try {
      fs.writeFileSync(filePath, JSON.stringify(next, null, 2), "utf8");
    } catch {
    }
  }
}
function hashPasscode(passcode) {
  const salt = crypto.randomBytes(16).toString("hex");
  const derived = crypto.scryptSync(passcode, salt, 64).toString("hex");
  return `${salt}:${derived}`;
}
function verifyHashedPasscode(passcode, storedHash) {
  const parts = storedHash.split(":");
  if (parts.length !== 2) return false;
  const [salt, expectedHex] = parts;
  const derived = crypto.scryptSync(passcode, salt, 64);
  const expected = Buffer.from(expectedHex, "hex");
  if (derived.length !== expected.length) return false;
  return crypto.timingSafeEqual(derived, expected);
}
function safeComparePlain(a, b) {
  const hashA = crypto.createHash("sha256").update(a).digest();
  const hashB = crypto.createHash("sha256").update(b).digest();
  return crypto.timingSafeEqual(hashA, hashB);
}

// server/app.ts
var SIGNING_SECRET = process.env.SESSION_SECRET || crypto2.randomBytes(32).toString("hex");
function createTeacherToken() {
  const payload = Buffer.from(
    JSON.stringify({
      role: "teacher",
      exp: Date.now() + 1e3 * 60 * 60 * 12,
      // 12 hours
      nonce: crypto2.randomBytes(8).toString("hex")
    })
  ).toString("base64url");
  const sig = crypto2.createHmac("sha256", SIGNING_SECRET).update(payload).digest("base64url");
  return `${payload}.${sig}`;
}
function verifyTeacherToken(token) {
  const parts = token.split(".");
  if (parts.length !== 2) return false;
  const [payload, sig] = parts;
  const expectedSig = crypto2.createHmac("sha256", SIGNING_SECRET).update(payload).digest("base64url");
  const sigBuf = Buffer.from(sig);
  const expBuf = Buffer.from(expectedSig);
  if (sigBuf.length !== expBuf.length || !crypto2.timingSafeEqual(sigBuf, expBuf)) {
    return false;
  }
  try {
    const data = JSON.parse(Buffer.from(payload, "base64url").toString("utf8"));
    return data.role === "teacher" && typeof data.exp === "number" && data.exp > Date.now();
  } catch {
    return false;
  }
}
function requireTeacherAuth(req, res, next) {
  const auth = req.headers.authorization || "";
  if (!auth.startsWith("Bearer ")) {
    res.status(401).json({ error: "Sesi guru diperlukan. Silakan masukkan sandi guru." });
    return;
  }
  const token = auth.slice(7).trim();
  if (!verifyTeacherToken(token)) {
    res.status(401).json({ error: "Sesi guru kedaluwarsa atau tidak valid." });
    return;
  }
  next();
}
function isAllowedAppsScriptUrl(rawUrl) {
  if (!rawUrl) return true;
  try {
    const parsed = new URL(rawUrl);
    if (parsed.protocol !== "https:") return false;
    const allowedHosts = ["script.google.com", "script.googleusercontent.com"];
    return allowedHosts.includes(parsed.hostname.toLowerCase());
  } catch {
    return false;
  }
}
function getEffectiveAppsScriptUrl() {
  const envUrl = (process.env.APPS_SCRIPT_URL || "").trim();
  if (envUrl) return envUrl;
  const store = readStore();
  return (store.settings.appsScriptUrl || "").trim();
}
function buildGoogleSheetPayload(sub) {
  return {
    action: "submit_exam",
    sessionId: sub.sessionId,
    waktuKirim: sub.submittedAt,
    namaSiswa: sub.studentName,
    kelas: sub.studentClass,
    mataPelajaran: sub.subjectName,
    mode: sub.modeLabel,
    nilaiAkhir: sub.score,
    statusKkm75: sub.kkmStatus,
    nomorSoalBenar: sub.correctNumbers || "-",
    nomorSoalSalah: sub.wrongNumbers || "-",
    totalKecurangan: sub.totalViolations,
    keluarTabAplikasi: sub.violations.tabBlurCount,
    splitScreenKeluarFullscreen: sub.violations.splitFullscreenCount,
    salinTempelPintasan: sub.violations.copyShortcutCount,
    rincianKecurangan: sub.violationSummary,
    statusKejujuran: sub.honestyStatus
  };
}
async function pushToAppsScript(url, payload) {
  if (!url) {
    return { ok: false, error: "APPS_SCRIPT_URL belum diatur." };
  }
  if (!isAllowedAppsScriptUrl(url)) {
    return { ok: false, error: "URL harus menggunakan HTTPS dari script.google.com." };
  }
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 8e3);
  try {
    const response = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json"
      },
      body: JSON.stringify(payload),
      redirect: "follow",
      signal: controller.signal
    });
    const text = await response.text();
    const trimmed = text.trim();
    if (response.status === 401 || response.status === 403) {
      return {
        ok: false,
        error: `Akses Web App Apps Script ditolak (HTTP ${response.status}). Buka Apps Script \u2192 Terapkan \u2192 Kelola deployment \u2192 pastikan "Jalankan sebagai" = Saya dan "Yang memiliki akses" = Siapa saja (Anyone), lalu klik Terapkan.`
      };
    }
    if (trimmed.startsWith("<!DOCTYPE") || trimmed.startsWith("<html") || trimmed.includes("accounts.google.com")) {
      return {
        ok: false,
        error: 'Respons berupa halaman login HTML, bukan JSON. Pastikan akses Web App Apps Script disetel ke "Anyone / Siapa saja".'
      };
    }
    try {
      const json = JSON.parse(trimmed);
      if (!response.ok || json.ok === false) {
        return { ok: false, error: json.error || json.message || `HTTP ${response.status}` };
      }
      return { ok: true, data: json };
    } catch {
      return {
        ok: false,
        error: "Respons server Apps Script bukan JSON yang valid."
      };
    }
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : "Gagal menghubungi Google Apps Script."
    };
  } finally {
    clearTimeout(timeout);
  }
}
function escapeCsvCell(value) {
  const str = String(value ?? "");
  if (/[",\n\r]/.test(str)) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}
function createApp() {
  const app2 = express();
  const jsonParser = express.json({ limit: "1mb" });
  app2.use((req, res, next) => {
    if (req.body !== void 0 && typeof req.body === "object" && req.body !== null) {
      next();
      return;
    }
    jsonParser(req, res, (err) => {
      if (err) {
        res.status(400).json({ error: "Format JSON tidak valid." });
        return;
      }
      next();
    });
  });
  app2.get(["/api", "/api/health"], (_req, res) => {
    res.json({
      ok: true,
      service: "MauPintar SAS Kelas 8 API",
      storageMode: getStorageMode(),
      isVercel: Boolean(process.env.VERCEL)
    });
  });
  app2.post("/api/exam/progress", (req, res) => {
    const body = req.body;
    if (!body || typeof body.sessionId !== "string" || !body.sessionId.trim()) {
      res.status(400).json({ error: "sessionId wajib diisi." });
      return;
    }
    const store = readStore();
    const cleanId = body.sessionId.trim().slice(0, 80);
    store.inProgress[cleanId] = body;
    writeStore(store);
    res.json({ ok: true });
  });
  app2.get("/api/exam/progress/:sessionId", (req, res) => {
    const sessionId = String(req.params.sessionId || "").trim();
    const store = readStore();
    const session = store.inProgress[sessionId];
    if (!session) {
      res.status(404).json({ error: "Sesi tidak ditemukan." });
      return;
    }
    res.json({ ok: true, session });
  });
  app2.post("/api/exam/submit", async (req, res) => {
    const body = req.body;
    if (!body || typeof body.sessionId !== "string" || typeof body.studentName !== "string" || typeof body.studentClass !== "string" || typeof body.subjectId !== "string") {
      res.status(400).json({ error: "Data pengumpulan ujian tidak lengkap." });
      return;
    }
    const store = readStore();
    const existing = store.submissions.find((s) => s.sessionId === body.sessionId);
    if (existing) {
      res.json({ ok: true, duplicate: true, submission: existing });
      return;
    }
    const submission = {
      sessionId: body.sessionId.trim().slice(0, 80),
      submittedAt: body.submittedAt || (/* @__PURE__ */ new Date()).toISOString(),
      studentName: body.studentName.trim().slice(0, 80),
      studentClass: body.studentClass.trim().slice(0, 20),
      subjectId: body.subjectId.trim().slice(0, 40),
      subjectName: String(body.subjectName || body.subjectId).slice(0, 80),
      mode: body.mode === "quick" ? "quick" : "full",
      modeLabel: body.mode === "quick" ? "Latihan Cepat (10 Soal)" : "Simulasi Penuh (30 Soal)",
      totalQuestions: Number(body.totalQuestions) || 30,
      correctCount: Number(body.correctCount) || 0,
      wrongCount: Number(body.wrongCount) || 0,
      score: Math.max(0, Math.min(100, Math.round(Number(body.score) || 0))),
      kkmPassed: Number(body.score) >= 75,
      kkmStatus: Number(body.score) >= 75 ? "Tuntas (KKM >= 75)" : "Belum Tuntas (< 75)",
      correctNumbers: String(body.correctNumbers || "-"),
      wrongNumbers: String(body.wrongNumbers || "-"),
      totalViolations: Number(body.totalViolations) || 0,
      violations: {
        tabBlurCount: Number(body.violations?.tabBlurCount) || 0,
        splitFullscreenCount: Number(body.violations?.splitFullscreenCount) || 0,
        copyShortcutCount: Number(body.violations?.copyShortcutCount) || 0
      },
      violationSummary: String(body.violationSummary || "Tidak ada pelanggaran"),
      honestyStatus: body.honestyStatus === "Pelanggaran Fokus" || body.honestyStatus === "Perlu Perhatian" ? body.honestyStatus : "Jujur Penuh",
      durationUsedSeconds: Number(body.durationUsedSeconds) || 0,
      attemptNumber: Number(body.attemptNumber) || 1,
      readinessStatus: String(
        body.readinessStatus || (Number(body.score) >= 75 && (Number(body.totalViolations) || 0) === 0 ? "Siap Ujian Besok!" : "Harus Belajar Lagi")
      ),
      syncedToSheet: false
    };
    const url = getEffectiveAppsScriptUrl();
    if (url) {
      const result = await pushToAppsScript(url, buildGoogleSheetPayload(submission));
      submission.syncedToSheet = result.ok;
      if (!result.ok) {
        submission.syncError = result.error;
      }
    } else {
      submission.syncError = "APPS_SCRIPT_URL belum diatur di Panel Guru.";
    }
    store.submissions.unshift(submission);
    delete store.inProgress[submission.sessionId];
    writeStore(store);
    res.json({ ok: true, submission });
  });
  app2.get("/api/teacher/auth-status", (_req, res) => {
    const envPass = (process.env.TEACHER_PASSCODE || "").trim();
    const store = readStore();
    const hasClaimed = Boolean(store.settings.teacherPasscodeHash);
    res.json({
      envConfigured: Boolean(envPass),
      hasClaimedPasscode: hasClaimed,
      needsSetup: !envPass && !hasClaimed,
      isVercel: Boolean(process.env.VERCEL),
      hasSessionSecret: Boolean((process.env.SESSION_SECRET || "").trim()),
      storageMode: getStorageMode()
    });
  });
  app2.post("/api/teacher/setup", (req, res) => {
    const envPass = (process.env.TEACHER_PASSCODE || "").trim();
    const store = readStore();
    if (envPass || store.settings.teacherPasscodeHash) {
      res.status(403).json({ error: "Sandi guru sudah dikonfigurasi." });
      return;
    }
    const passcode = typeof req.body?.passcode === "string" ? req.body.passcode.trim() : "";
    if (passcode.length < 4) {
      res.status(400).json({ error: "Sandi minimal 4 karakter." });
      return;
    }
    store.settings.teacherPasscodeHash = hashPasscode(passcode);
    writeStore(store);
    res.json({ ok: true, token: createTeacherToken() });
  });
  app2.post("/api/teacher/login", (req, res) => {
    const passcode = typeof req.body?.passcode === "string" ? req.body.passcode.trim() : "";
    if (!passcode) {
      res.status(400).json({ error: "Masukkan sandi guru." });
      return;
    }
    const envPass = (process.env.TEACHER_PASSCODE || "").trim();
    const store = readStore();
    let valid = false;
    if (envPass) {
      valid = safeComparePlain(passcode, envPass);
    } else if (store.settings.teacherPasscodeHash) {
      valid = verifyHashedPasscode(passcode, store.settings.teacherPasscodeHash);
    } else {
      res.status(400).json({ error: "Sandi guru belum dibuat. Silakan atur sandi awal terlebih dahulu." });
      return;
    }
    if (!valid) {
      res.status(401).json({ error: "Sandi guru salah." });
      return;
    }
    res.json({ ok: true, token: createTeacherToken() });
  });
  app2.get("/api/teacher/dashboard", requireTeacherAuth, (_req, res) => {
    const store = readStore();
    const envUrl = (process.env.APPS_SCRIPT_URL || "").trim();
    const pendingCount = store.submissions.filter((s) => !s.syncedToSheet).length;
    res.json({
      ok: true,
      submissions: store.submissions,
      settings: {
        appsScriptUrl: envUrl || store.settings.appsScriptUrl || "",
        spreadsheetId: store.settings.spreadsheetId || "",
        spreadsheetUrl: store.settings.spreadsheetUrl || "",
        envAppsScriptConfigured: Boolean(envUrl),
        pendingCount,
        totalSubmissions: store.submissions.length
      }
    });
  });
  app2.get("/api/teacher/settings", requireTeacherAuth, (_req, res) => {
    const store = readStore();
    const envUrl = (process.env.APPS_SCRIPT_URL || "").trim();
    const pendingCount = store.submissions.filter((s) => !s.syncedToSheet).length;
    res.json({
      appsScriptUrl: envUrl || store.settings.appsScriptUrl || "",
      spreadsheetId: store.settings.spreadsheetId || "",
      spreadsheetUrl: store.settings.spreadsheetUrl || "",
      envAppsScriptConfigured: Boolean(envUrl),
      pendingCount,
      totalSubmissions: store.submissions.length
    });
  });
  app2.post("/api/teacher/settings", requireTeacherAuth, (req, res) => {
    const store = readStore();
    if (typeof req.body?.appsScriptUrl === "string") {
      const rawUrl = req.body.appsScriptUrl.trim();
      if (!isAllowedAppsScriptUrl(rawUrl)) {
        res.status(400).json({
          error: "URL tidak valid. Gunakan tautan Web App HTTPS dari script.google.com."
        });
        return;
      }
      store.settings.appsScriptUrl = rawUrl;
    }
    if (typeof req.body?.spreadsheetId === "string") {
      store.settings.spreadsheetId = req.body.spreadsheetId.trim().slice(0, 120);
    }
    if (typeof req.body?.spreadsheetUrl === "string") {
      const sUrl = req.body.spreadsheetUrl.trim();
      if (!sUrl || sUrl.startsWith("https://docs.google.com/spreadsheets/")) {
        store.settings.spreadsheetUrl = sUrl;
      }
    }
    writeStore(store);
    res.json({
      ok: true,
      appsScriptUrl: store.settings.appsScriptUrl,
      spreadsheetId: store.settings.spreadsheetId || "",
      spreadsheetUrl: store.settings.spreadsheetUrl || ""
    });
  });
  app2.post("/api/teacher/mark-synced", requireTeacherAuth, (req, res) => {
    const ids = Array.isArray(req.body?.sessionIds) ? req.body.sessionIds : [];
    const idSet = new Set(ids.filter((v) => typeof v === "string"));
    const store = readStore();
    let updated = 0;
    for (const sub of store.submissions) {
      if (idSet.has(sub.sessionId) && !sub.syncedToSheet) {
        sub.syncedToSheet = true;
        sub.syncError = void 0;
        updated++;
      }
    }
    writeStore(store);
    res.json({ ok: true, updated });
  });
  app2.post("/api/teacher/merge-from-sheet", requireTeacherAuth, (req, res) => {
    const incoming = Array.isArray(req.body?.submissions) ? req.body.submissions : [];
    const store = readStore();
    const existingIds = new Set(store.submissions.map((s) => s.sessionId));
    let added = 0;
    for (const item of incoming) {
      if (item && typeof item.sessionId === "string" && item.sessionId.trim() && !existingIds.has(item.sessionId)) {
        existingIds.add(item.sessionId);
        store.submissions.push({
          ...item,
          syncedToSheet: true
        });
        added++;
      }
    }
    store.submissions.sort(
      (a, b) => new Date(b.submittedAt).getTime() - new Date(a.submittedAt).getTime()
    );
    writeStore(store);
    res.json({ ok: true, added, submissions: store.submissions });
  });
  app2.post("/api/teacher/test-connection", requireTeacherAuth, async (req, res) => {
    const candidateUrl = typeof req.body?.appsScriptUrl === "string" && req.body.appsScriptUrl.trim() ? req.body.appsScriptUrl.trim() : getEffectiveAppsScriptUrl();
    if (!candidateUrl) {
      res.status(400).json({ ok: false, error: "Masukkan APPS_SCRIPT_URL terlebih dahulu." });
      return;
    }
    const result = await pushToAppsScript(candidateUrl, {
      action: "ping",
      timestamp: (/* @__PURE__ */ new Date()).toISOString(),
      source: "MauPintar-SAS8"
    });
    if (!result.ok) {
      res.status(400).json({ ok: false, error: result.error });
      return;
    }
    res.json({
      ok: true,
      message: "Koneksi berhasil! Google Apps Script merespons JSON dengan valid.",
      response: result.data
    });
  });
  app2.post("/api/teacher/sync-pending", requireTeacherAuth, async (_req, res) => {
    const url = getEffectiveAppsScriptUrl();
    if (!url) {
      res.status(400).json({ ok: false, error: "APPS_SCRIPT_URL belum diatur." });
      return;
    }
    if (!isAllowedAppsScriptUrl(url)) {
      res.status(400).json({ ok: false, error: "APPS_SCRIPT_URL tidak valid." });
      return;
    }
    const store = readStore();
    const pending = store.submissions.filter((s) => !s.syncedToSheet);
    let syncedCount = 0;
    let failedCount = 0;
    let lastError = "";
    for (const sub of pending) {
      const result = await pushToAppsScript(url, buildGoogleSheetPayload(sub));
      if (result.ok) {
        sub.syncedToSheet = true;
        sub.syncError = void 0;
        syncedCount++;
      } else {
        sub.syncError = result.error;
        lastError = result.error || "Gagal sinkronisasi";
        failedCount++;
      }
    }
    writeStore(store);
    res.json({
      ok: true,
      attempted: pending.length,
      syncedCount,
      failedCount,
      lastError: lastError || void 0
    });
  });
  app2.get("/api/teacher/analytics", requireTeacherAuth, (_req, res) => {
    const store = readStore();
    res.json({
      ok: true,
      submissions: store.submissions
    });
  });
  app2.get("/api/teacher/export-csv", requireTeacherAuth, (_req, res) => {
    const store = readStore();
    const headers = [
      "Waktu Kirim",
      "ID Sesi",
      "Nama Siswa",
      "Kelas",
      "Mata Pelajaran",
      "Mode",
      "Nilai Akhir",
      "Status KKM 75",
      "Nomor Soal Benar",
      "Nomor Soal Salah",
      "Total Kecurangan",
      "Keluar Tab/Aplikasi",
      "Split-Screen/Keluar Fullscreen",
      "Salin/Tempel/Pintasan",
      "Status Kejujuran",
      "Status Spreadsheet"
    ];
    const rows = store.submissions.map((s) => [
      s.submittedAt,
      s.sessionId,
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
      s.syncedToSheet ? "Tersimpan" : "Tertunda"
    ]);
    const csv = "\uFEFF" + [headers, ...rows].map((row) => row.map((cell) => escapeCsvCell(cell)).join(",")).join("\r\n");
    res.setHeader("Content-Type", "text/csv; charset=utf-8");
    res.setHeader("Content-Disposition", 'attachment; filename="rekap-sas-kelas8-maupintar.csv"');
    res.send(csv);
  });
  app2.use("/api", (_req, res) => {
    res.status(404).json({ error: "Endpoint API tidak ditemukan." });
  });
  app2.use((err, _req, res, _next) => {
    console.error("Unhandled API error:", err);
    if (!res.headersSent) {
      res.status(500).json({ error: "Terjadi kesalahan pada server API." });
    }
  });
  return app2;
}

// server/vercel-entry.ts
var app = createApp();
function handler(req, res) {
  if (req.url === "/api/index" || req.url === "/api/index.mjs" || req.url === "/api/index.ts") {
    req.url = "/api/health";
  }
  return app(req, res);
}
export {
  handler as default
};
