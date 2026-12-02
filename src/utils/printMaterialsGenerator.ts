import type { SubjectBank } from '../content/questions';
import { STUDY_MATERIALS } from '../content/studyMaterials';
import { formatMathText } from './mathText';

function escapePrintHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function formatInlineBoldPrint(text: string): string {
  return escapePrintHtml(text).replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
}

function formatPrintCell(raw: string): string {
  const withMath = formatMathText(raw);
  const lines = withMath
    .split(/<br\s*\/?>|\n/i)
    .map((l) => l.trim())
    .filter(Boolean);

  if (lines.length <= 1) {
    return formatInlineBoldPrint(lines[0] ?? withMath);
  }

  return lines
    .map((line) => {
      const numberedMatch = line.match(/^(\d+\.)\s+(.*)$/);
      if (numberedMatch) {
        return `<div class="cell-item"><span class="cell-num">${numberedMatch[1]}</span><span>${formatInlineBoldPrint(numberedMatch[2])}</span></div>`;
      }
      const isHeader =
        /^(?:\*\*)?(Pengertian|Ciri-ciri|Ciri|Perbedaan|Struktur|Tahapan|Rumus|Syarat|Aturan|Unsur|Tujuan|Fungsi|Contoh|Jenis|Pembagian|Cara|Sifat)(?:\*\*)?:/i.test(
          line
        );
      if (isHeader) {
        return `<div class="cell-label">${formatInlineBoldPrint(line)}</div>`;
      }
      return `<div class="cell-line">${formatInlineBoldPrint(line)}</div>`;
    })
    .join('');
}

// Helper to convert Markdown pipe tables into clean HTML table
function renderMarkdownTableToHtml(markdown: string): string {
  const lines = markdown.split('\n');
  const tableLines: string[] = [];
  const otherLines: string[] = [];

  for (const line of lines) {
    if (line.trim().startsWith('|') && line.trim().endsWith('|')) {
      tableLines.push(line.trim());
    } else {
      otherLines.push(line);
    }
  }

  let tableHtml = '';
  if (tableLines.length >= 2) {
    const headerCols = tableLines[0]
      .slice(1, -1)
      .split('|')
      .map((c) => c.trim());
    // skip separator line (index 1)
    const bodyRows = tableLines.slice(2).map((row) =>
      row
        .slice(1, -1)
        .split('|')
        .map((c) => c.trim())
    );

    // Compute proportional column widths so dense numbered-list columns get wider space
    const colCount = headerCols.length;
    const colWeights = headerCols.map((h, idx) => {
      const cellScores = bodyRows.map((r) => {
        const raw = (r[idx] || '').replace(/\*\*/g, '');
        const segs = raw.split(/<br\s*\/?>/gi).map((s) => s.trim()).filter(Boolean);
        const maxSeg = segs.length > 0 ? Math.max(...segs.map((s) => s.length)) : 0;
        const totalLen = segs.join(' ').length;
        return Math.max(maxSeg * 1.15, totalLen * 0.65);
      });
      const maxScore = cellScores.length > 0 ? Math.max(...cellScores) : h.length;
      const avgScore =
        cellScores.length > 0
          ? cellScores.reduce((a, b) => a + b, 0) / cellScores.length
          : h.length;
      const demand = Math.max(h.length * 0.9, avgScore * 0.65 + maxScore * 0.35);
      return Math.max(4, Math.pow(demand, 0.78));
    });
    const totalWeight = colWeights.reduce((a, b) => a + b, 0) || 1;
    const colWidths = colWeights.map((w) =>
      Math.max(14, Math.min(46, Math.round((w / totalWeight) * 100)))
    );
    const widthSum = colWidths.reduce((a, b) => a + b, 0);
    if (widthSum !== 100 && colCount > 0) {
      const maxIdx = colWidths.indexOf(Math.max(...colWidths));
      colWidths[maxIdx] += 100 - widthSum;
    }

    tableHtml = `
      <div class="print-table-wrap">
        <table class="print-table">
          <colgroup>
            ${colWidths.map((pct) => `<col style="width: ${pct}%;">`).join('')}
          </colgroup>
          <thead>
            <tr>${headerCols.map((c) => `<th>${formatInlineBoldPrint(formatMathText(c))}</th>`).join('')}</tr>
          </thead>
          <tbody>
            ${bodyRows
              .map(
                (cols) =>
                  `<tr>${cols.map((c) => `<td>${formatPrintCell(c)}</td>`).join('')}</tr>`
              )
              .join('')}
          </tbody>
        </table>
      </div>
    `;
  }

  const textHtml = otherLines
    .join(' ')
    .trim();

  return (textHtml ? `<p class="print-lead-text">${formatInlineBoldPrint(formatMathText(textHtml))}</p>` : '') + tableHtml;
}

// Helper to render a compact section card with table-first layout and inline rules/examples strip
function renderPrintSectionCard(
  sec: {
    chapterTitle: string;
    summaryPoints: string[];
    formulasOrRules: string[];
    keyExamples?: string[];
  },
  icon: string
): string {
  const rulesHasTable = sec.formulasOrRules.some((r) => r.includes('\n|'));
  const rulesHtml =
    sec.formulasOrRules.length > 0
      ? rulesHasTable
        ? sec.formulasOrRules.map((r) => `<div class="table-block">${renderMarkdownTableToHtml(r)}</div>`).join('')
        : `<div class="compact-strip amber-strip"><strong>Kaidah / Rumus:</strong> ${sec.formulasOrRules
            .map((r) => formatMathText(r))
            .join(' · ')}</div>`
      : '';

  const examplesHtml =
    sec.keyExamples && sec.keyExamples.length > 0
      ? `<div class="compact-strip blue-strip"><strong>Contoh SAS:</strong> ${sec.keyExamples
          .map((ex) => formatMathText(ex))
          .join(' · ')}</div>`
      : '';

  return `
          <div class="section-card">
            <h2 class="section-title">${icon} ${sec.chapterTitle}</h2>
            <div class="section-tables">
              ${sec.summaryPoints
                .map((pt) => `<div class="table-block">${renderMarkdownTableToHtml(pt)}</div>`)
                .join('')}
            </div>
            ${rulesHtml}${examplesHtml}
          </div>`;
}

// Generate complete standalone HTML printable document for all subjects
export function generatePrintableBookletHtml(
  subjects: SubjectBank[],
  filterSubjectId?: string
): string {
  const filteredSubjects = filterSubjectId
    ? subjects.filter((s) => s.id === filterSubjectId)
    : subjects;

  const totalSubjects = filteredSubjects.length;
  const isAllSubjects = totalSubjects > 1;

  // Build HTML pages for each subject (strictly 2 pages per subject)
  const subjectPagesHtml = filteredSubjects
    .map((sub, sIdx) => {
      const mat = STUDY_MATERIALS[sub.id];
      if (!mat) return '';

      const isTwoSectionSubject = mat.sections.length === 2;
      const page1Sections = isTwoSectionSubject ? [mat.sections[0]] : mat.sections.slice(0, 2);
      const page2Sections = isTwoSectionSubject ? [mat.sections[1]] : mat.sections.slice(2);

      const page1Icons = ['📘', '📗'];
      const page2Icons = ['📙', '📕'];

      const page1Num = sIdx * 2 + 1;
      const page2Num = sIdx * 2 + 2;

      return `
      <!-- ========================================== -->
      <!-- MAPEL: ${sub.name.toUpperCase()} (HALAMAN 1 DARI 2) -->
      <!-- ========================================== -->
      <section class="sheet-page" id="mapel-${sub.id}-hal1">
        <!-- Header Page 1 -->
        <header class="doc-header">
          <div class="header-left">
            <div class="brand-row">
              <span class="brand-title">MAUPINTAR · MATERI INTI SAS KELAS 8</span>
              <span class="badge-curriculum">KURIKULUM MERDEKA EDISI REVISI · KEMENDIKDASMEN 2026/2027</span>
            </div>
            <h1 class="subject-title">${sub.rawTitle || sub.name.toUpperCase()}</h1>
            <p class="subject-meta">Buku Paket Terbaru Kemendikdasmen & Arahan Disdikbud Sidoarjo · TA 2026/2027</p>
          </div>
          <div class="header-right">
            <div class="page-badge">HALAMAN 1 / 2</div>
            <div class="overall-page">Hal. ${page1Num} ${isAllSubjects ? `dari ${totalSubjects * 2}` : ''}</div>
          </div>
        </header>

        <!-- Page 1 Content Body -->
        <div class="page-body">
          <!-- Overview Box -->
          <div class="callout-box overview-box">
            <p><strong>🎯 Cakupan SAS:</strong> ${mat.overview}</p>
          </div>

          ${page1Sections
            .filter(Boolean)
            .map((sec, idx) => renderPrintSectionCard(sec, page1Icons[idx] || '📘'))
            .join('')}

          <div class="sas-strategy-card">
            <div class="strategy-grid">
              ${page1Sections
                .filter(Boolean)
                .map(
                  (s, idx) => `
                <div class="strategy-item">
                  <strong>⚡ Trik Bab ${idx + 1}:</strong> ${s.thinkingPattern}
                </div>`
                )
                .join('')}
            </div>
          </div>
        </div>

        <!-- Footer Page 1 -->
        <footer class="doc-footer">
          <div class="footer-left">
            <span>Identitas: ______________________ | Kelas: 8-___ | Target SAS: ≥ 85</span>
          </div>
          <div class="footer-right">
            <span>Bersambung ke Halaman 2 ➔</span>
          </div>
        </footer>
      </section>

      <!-- ========================================== -->
      <!-- MAPEL: ${sub.name.toUpperCase()} (HALAMAN 2 DARI 2) -->
      <!-- ========================================== -->
      <section class="sheet-page" id="mapel-${sub.id}-hal2">
        <!-- Header Page 2 -->
        <header class="doc-header">
          <div class="header-left">
            <div class="brand-row">
              <span class="brand-title">MAUPINTAR · MATERI INTI SAS KELAS 8</span>
              <span class="badge-curriculum">KURIKULUM MERDEKA EDISI REVISI · KEMENDIKDASMEN 2026/2027</span>
            </div>
            <h1 class="subject-title">${sub.rawTitle || sub.name.toUpperCase()}</h1>
            <p class="subject-meta">Tabel Lanjutan, Strategi Menjawab 30 Soal SAS & Rujukan SIBI 2026/2027</p>
          </div>
          <div class="header-right">
            <div class="page-badge page-badge-alt">HALAMAN 2 / 2</div>
            <div class="overall-page">Hal. ${page2Num} ${isAllSubjects ? `dari ${totalSubjects * 2}` : ''}</div>
          </div>
        </header>

        <!-- Page 2 Content Body -->
        <div class="page-body">
          ${page2Sections
            .filter(Boolean)
            .map((sec, idx) => renderPrintSectionCard(sec, page2Icons[idx] || '📙'))
            .join('')}

          <!-- SAS 30 Questions Mastery Strategy Card (Page 2 Sections) -->
          <div class="sas-strategy-card">
            <div class="strategy-grid">
              ${page2Sections
                .filter(Boolean)
                .map(
                  (s, idx) => `
                <div class="strategy-item">
                  <strong>⚡ Trik Bab ${page1Sections.length + idx + 1}:</strong> ${s.thinkingPattern}
                </div>`
                )
                .join('')}
            </div>
          </div>

          <!-- Official Book Sources & Accreditation Seal -->
          <div class="footer-box-wrap">
            <div class="sources-box">
              <div class="sources-title">📚 RUJUKAN BUKU PAKET TERBARU KEMENDIKDASMEN (SIBI) & ARTIKEL PENDUKUNG:</div>
              <ol class="sources-list">
                ${mat.sources
                  .map(
                    (src) => `
                  <li>
                    <strong>${src.title}</strong> — ${src.publisher}
                    <span class="source-url">(${src.url})</span>
                  </li>`
                  )
                  .join('')}
              </ol>
            </div>

            <div class="stamp-box">
              <div class="seal-inner">
                <div class="seal-header">MAUPINTAR OFFICIAL</div>
                <div class="seal-star">★ VERIFIED ★</div>
                <div class="seal-sub">KURIKULUM MERDEKA</div>
                <div class="seal-id">MAPEL: ${sub.shortName.toUpperCase()}</div>
              </div>
            </div>
          </div>
        </div>

        <!-- Footer Page 2 -->
        <footer class="doc-footer">
          <div class="footer-left">
            <span>© MauPintar SAS Kelas 8 · Dokumen Resmi Cetak Bolak-Balik (1 Lembar Utuh per Mapel)</span>
          </div>
          <div class="footer-right">
            <span>Standar Kurikulum Nasional & MGMP Sidoarjo · Anti AI-Tamper</span>
          </div>
        </footer>
      </section>
      `;
    })
    .join('\n');

  return `<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Buku_Materi_Inti_SAS_Kelas8_Kemendikbud_MauPintar</title>
  <style>
    /* ============================================================== */
    /* STANDAR CETAK A4 PRESISI (FONT 11PT · SPASI 1 · MAX 2 HAL/MAPEL)*/
    /* ============================================================== */
    @page {
      size: A4 portrait;
      margin: 5mm 6mm;
    }

    * {
      box-sizing: border-box;
      -webkit-print-color-adjust: exact !important;
      print-color-adjust: exact !important;
    }

    body {
      margin: 0;
      padding: 0;
      background: #F4F1EA;
      color: #1C1917;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
      font-size: 11pt;
      line-height: 1;
    }

    /* Floating Print & Navigation Toolbar for Browser Screen */
    .print-toolbar {
      position: sticky;
      top: 0;
      z-index: 9999;
      background: #1C1917;
      color: #FAF7F0;
      padding: 10px 18px;
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      box-shadow: 0 4px 12px rgba(0,0,0,0.25);
    }
    .toolbar-left {
      display: flex;
      align-items: center;
      gap: 12px;
    }
    .toolbar-title {
      font-weight: 700;
      font-size: 13px;
      letter-spacing: -0.2px;
    }
    .toolbar-badge {
      background: #15803D;
      color: #FFFFFF;
      font-size: 10px;
      padding: 2px 8px;
      border-radius: 4px;
      font-weight: bold;
    }
    .toolbar-actions {
      display: flex;
      align-items: center;
      gap: 8px;
    }
    .btn-print {
      background: #15803D;
      color: #FFFFFF;
      border: 2px solid #16A34A;
      padding: 6px 14px;
      font-size: 12px;
      font-weight: bold;
      border-radius: 4px;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      gap: 6px;
      transition: background 0.15s;
    }
    .btn-print:hover {
      background: #166534;
    }
    .btn-close {
      background: #44403C;
      color: #FFFFFF;
      border: none;
      padding: 6px 12px;
      font-size: 12px;
      font-weight: 600;
      border-radius: 4px;
      cursor: pointer;
    }
    .subject-jump {
      background: #292524;
      color: #FAF7F0;
      border: 1px solid #57534E;
      padding: 5px 10px;
      font-size: 11px;
      border-radius: 4px;
    }

    /* Container */
    .booklet-container {
      max-width: 210mm;
      margin: 16px auto;
    }

    /* STRICT 1 PAGE A4 PER SECTION */
    .sheet-page {
      width: 210mm;
      min-height: 297mm;
      padding: 5mm 6mm;
      margin-bottom: 16px;
      background: #FFFFFF;
      box-shadow: 0 4px 14px rgba(0,0,0,0.08);
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      page-break-after: always;
      break-after: page;
    }

    /* Header */
    .doc-header {
      display: flex;
      align-items: flex-start;
      justify-content: space-between;
      border-bottom: 2px solid #2A241E;
      padding-bottom: 3px;
      margin-bottom: 4px;
    }
    .brand-row {
      display: flex;
      align-items: center;
      gap: 6px;
    }
    .brand-title {
      font-size: 8.5pt;
      font-weight: 900;
      color: #15803D;
      letter-spacing: 0.4px;
      line-height: 1;
    }
    .badge-curriculum {
      background: #FEF3C7;
      color: #B45309;
      font-size: 7.5pt;
      font-weight: 800;
      padding: 1px 4px;
      border: 1px solid #B45309;
      border-radius: 2px;
      line-height: 1;
    }
    .subject-title {
      margin: 2px 0 0 0;
      font-size: 13pt;
      font-weight: 900;
      color: #1C1917;
      letter-spacing: -0.2px;
      line-height: 1;
    }
    .subject-meta {
      margin: 2px 0 0 0;
      font-size: 8.5pt;
      color: #57534E;
      font-weight: 600;
      line-height: 1;
    }
    .header-right {
      text-align: right;
      flex-shrink: 0;
    }
    .page-badge {
      background: #15803D;
      color: #FFFFFF;
      font-weight: 900;
      font-size: 8.5pt;
      padding: 2px 6px;
      border-radius: 2px;
      display: inline-block;
      line-height: 1;
    }
    .page-badge-alt {
      background: #B45309;
    }
    .overall-page {
      font-size: 8pt;
      color: #78716C;
      font-weight: bold;
      margin-top: 2px;
      line-height: 1;
    }

    /* Body */
    .page-body {
      flex: 1;
      display: flex;
      flex-direction: column;
      gap: 3px;
    }

    /* Callouts */
    .callout-box {
      background: #FAF7F0;
      border: 1px solid #D6D3D1;
      border-left: 3.5px solid #15803D;
      padding: 2px 5px;
      border-radius: 2px;
    }
    .callout-box p {
      margin: 0;
      font-size: 11pt;
      color: #292524;
      line-height: 1;
    }

    /* Section Cards */
    .section-card {
      border: 1px solid #D6D3D1;
      border-radius: 3px;
      padding: 2px 4px;
      background: #FFFFFF;
    }
    .section-title {
      margin: 0 0 1.5px 0;
      font-size: 11pt;
      font-weight: 800;
      color: #1C1917;
      border-bottom: 1px dashed #D6D3D1;
      padding-bottom: 1.5px;
      line-height: 1;
    }
    .section-tables {
      margin-bottom: 1.5px;
    }
    .table-block {
      margin-bottom: 1.5px;
    }
    .table-block:last-child {
      margin-bottom: 0;
    }

    /* Compact Inline Rules / Examples Strips */
    .compact-strip {
      font-size: 11pt;
      line-height: 1;
      padding: 1.5px 4px;
      border-radius: 2px;
      margin-top: 1.5px;
    }
    .amber-strip {
      background: #FFFBEB;
      border-left: 3px solid #D97706;
      color: #78350F;
    }
    .blue-strip {
      background: #EFF6FF;
      border-left: 3px solid #2563EB;
      color: #1E3A8A;
    }

    .print-lead-text {
      margin: 1px 0 1.5px 0;
      font-size: 11pt;
      line-height: 1;
      font-weight: 700;
      color: #15803D;
    }

    /* Tables — STRICTLY 11PT · LINE-HEIGHT 1 */
    .print-table-wrap {
      margin: 1px 0 1.5px 0;
    }
    .print-table {
      width: 100%;
      table-layout: fixed;
      border-collapse: collapse;
      font-size: 11pt;
      line-height: 1;
      background: #FAF7F0;
    }
    .print-table th {
      background: #EDE8DC;
      color: #1C1917;
      font-weight: 800;
      border: 1px solid #78716C;
      padding: 1.5px 3px;
      text-align: left;
      font-size: 11pt;
      line-height: 1;
    }
    .print-table td {
      border: 1px solid #D6D3D1;
      padding: 1px 2.5px;
      color: #1C1917;
      vertical-align: top;
      font-size: 11pt;
      line-height: 1;
    }
    .cell-label {
      font-weight: 800;
      color: #14532D;
      margin-top: 1px;
      font-size: 11pt;
      line-height: 1;
    }
    .cell-label:first-child {
      margin-top: 0;
    }
    .cell-item {
      display: flex;
      align-items: flex-start;
      gap: 2.5px;
      margin-top: 0.5px;
      font-size: 11pt;
      line-height: 1;
    }
    .cell-num {
      font-weight: 700;
      color: #15803D;
      flex-shrink: 0;
    }
    .cell-line {
      margin-top: 0.5px;
      font-size: 11pt;
      line-height: 1;
    }

    /* SAS 30 Questions Strategy Card */
    .sas-strategy-card {
      background: #FEF9C3;
      border: 1px solid #EAB308;
      border-left: 3.5px solid #CA8A04;
      padding: 2px 4px;
      border-radius: 2px;
    }
    .strategy-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 2px 6px;
    }
    .strategy-item {
      font-size: 11pt;
      color: #422006;
      line-height: 1;
    }
    .strategy-item strong {
      color: #713F12;
    }

    /* Footer Box Wrap (Sources + Seal) */
    .footer-box-wrap {
      display: flex;
      align-items: center;
      gap: 6px;
      background: #FAF7F0;
      border: 1px solid #D6D3D1;
      padding: 2px 4px;
      border-radius: 2px;
    }
    .sources-box {
      flex: 1;
    }
    .sources-title {
      font-size: 8.5pt;
      line-height: 1;
      font-weight: 800;
      color: #15803D;
      margin-bottom: 2px;
    }
    .sources-list {
      margin: 0;
      padding-left: 14px;
      font-size: 8pt;
      color: #57534E;
      line-height: 1.05;
    }
    .source-url {
      color: #0369A1;
      font-family: monospace;
      font-size: 7.5pt;
    }

    /* MauPintar Security Seal */
    .stamp-box {
      width: 54px;
      height: 54px;
      border: 2px solid #15803D;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      background: #FEF3C7;
      flex-shrink: 0;
      box-shadow: inset 0 0 0 1.5px #B45309;
    }
    .seal-inner {
      text-align: center;
      transform: rotate(-5deg);
    }
    .seal-header {
      font-size: 5px;
      font-weight: 900;
      color: #15803D;
      letter-spacing: 0.2px;
    }
    .seal-star {
      font-size: 6px;
      font-weight: 900;
      color: #B45309;
      margin: 1px 0;
    }
    .seal-sub {
      font-size: 4.5px;
      font-weight: 800;
      color: #1C1917;
    }
    .seal-id {
      font-size: 4.5px;
      font-family: monospace;
      font-weight: bold;
      color: #44403C;
    }

    /* Doc Footer */
    .doc-footer {
      border-top: 1px solid #D6D3D1;
      padding-top: 2px;
      margin-top: 3px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      font-size: 8pt;
      line-height: 1;
      color: #78716C;
      font-weight: 600;
    }

    /* Print Specific Overrides */
    @media print {
      body {
        background: #FFFFFF !important;
        font-size: 11pt !important;
        line-height: 1 !important;
      }
      .print-toolbar {
        display: none !important;
      }
      .booklet-container {
        margin: 0 !important;
        max-width: 100% !important;
      }
      .sheet-page {
        margin: 0 !important;
        padding: 0 !important;
        box-shadow: none !important;
        border: none !important;
        width: 100% !important;
        min-height: 282mm !important;
        height: auto !important;
        page-break-after: always !important;
        break-after: page !important;
      }
      .sheet-page:last-child {
        page-break-after: avoid !important;
        break-after: avoid !important;
      }
    }
  </style>
</head>
<body>

  <!-- Floating Screen Action Bar (Hidden when Printing) -->
  <aside class="print-toolbar" id="toolbar">
    <div class="toolbar-left">
      <span class="toolbar-title">📖 Dokumen Cetak SAS Kelas 8 · MauPintar</span>
      <span class="toolbar-badge">${totalSubjects} Mapel (${totalSubjects * 2} Halaman A4 · 2 Hal/Mapel)</span>
    </div>
    <div class="toolbar-actions">
      <select class="subject-jump" onchange="if(this.value) location.hash = this.value;">
        <option value="">-- Lompat ke Mapel --</option>
        ${filteredSubjects
          .map(
            (s) => `
          <option value="mapel-${s.id}-hal1">${s.name} (Hal 1)</option>
          <option value="mapel-${s.id}-hal2">${s.name} (Hal 2)</option>`
          )
          .join('')}
      </select>
      <button class="btn-print" onclick="window.print();">
        🖨️ Cetak / Simpan PDF (A4)
      </button>
      <button class="btn-close" onclick="window.close();">
        ✕ Tutup
      </button>
    </div>
  </aside>

  <!-- Main Pages Container -->
  <main class="booklet-container">
    ${subjectPagesHtml}
  </main>

  <script>
    // Auto-trigger print if requested via query parameter
    if (window.location.search.includes('print=true')) {
      window.addEventListener('load', function() {
        setTimeout(function() {
          window.print();
        }, 350);
      });
    }
  </script>
</body>
</html>`;
}

// Download printable booklet directly as a standalone .html file
export function downloadPrintableBooklet(
  subjects: SubjectBank[],
  filterSubjectId?: string
): { filename: string; success: boolean } {
  try {
    const htmlContent = generatePrintableBookletHtml(subjects, filterSubjectId);
    const sub = filterSubjectId ? subjects.find((s) => s.id === filterSubjectId) : null;

    const cleanSubName = sub
      ? sub.shortName.replace(/[^a-zA-Z0-9]/g, '_')
      : `${subjects.length}_Mapel_Lengkap`;

    const filename = `Buku_Saku_Materi_SAS_Kelas8_MauPintar_${cleanSubName}_A4_2Halaman.html`;

    const blob = new Blob([htmlContent], { type: 'text/html;charset=utf-8' });
    const blobUrl = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = blobUrl;
    a.download = filename;
    a.rel = 'noopener';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(blobUrl), 4000);

    return { filename, success: true };
  } catch {
    return { filename: '', success: false };
  }
}

// Open printable booklet in new tab and launch print dialog
export function openPrintableBooklet(
  subjects: SubjectBank[],
  filterSubjectId?: string
): void {
  const htmlContent = generatePrintableBookletHtml(subjects, filterSubjectId);
  const printWindow = window.open('', '_blank');
  if (printWindow) {
    printWindow.document.open();
    printWindow.document.write(htmlContent);
    printWindow.document.close();
  }
}
