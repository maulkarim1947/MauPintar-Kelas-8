import type { SubjectBank } from '../content/questions';
import { STUDY_MATERIALS } from '../content/studyMaterials';
import { formatMathText } from './mathText';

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

    tableHtml = `
      <div class="print-table-wrap">
        <table class="print-table">
          <thead>
            <tr>${headerCols.map((c) => `<th>${formatMathText(c)}</th>`).join('')}</tr>
          </thead>
          <tbody>
            ${bodyRows
              .map(
                (cols) =>
                  `<tr>${cols.map((c) => `<td>${formatMathText(c)}</td>`).join('')}</tr>`
              )
              .join('')}
          </tbody>
        </table>
      </div>
    `;
  }

  const textHtml = otherLines
    .join(' ')
    .trim()
    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');

  return (textHtml ? `<p class="print-lead-text">${formatMathText(textHtml)}</p>` : '') + tableHtml;
}

// Generate complete standalone HTML printable document for 1 or all 10 subjects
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

      const sec1 = mat.sections[0];
      const sec2 = mat.sections[1];
      const sec3 = mat.sections[2];
      const sec4 = mat.sections[3]; // for subjects with 4 sections (PJOK, Jawa)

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
              <span class="brand-title">MAUPINTAR · PANDUAN MATERI INTI SAS KELAS 8</span>
              <span class="badge-curriculum">KURIKULUM MERDEKA · KEMENDIKBUDRISTEK</span>
            </div>
            <h1 class="subject-title">${sub.rawTitle || sub.name.toUpperCase()}</h1>
            <p class="subject-meta">Modul Pendamping Materi Sidoarjo & Buku Resmi Kemendikbud · Semester Ganjil</p>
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
            <div class="box-title">🎯 CAPAIAN PEMBELAJARAN & CAKUPAN SAS</div>
            <p>${mat.overview}</p>
          </div>

          <!-- Section 1 (Bab 1) -->
          ${
            sec1
              ? `
          <div class="section-card">
            <h2 class="section-title">📘 ${sec1.chapterTitle}</h2>
            <div class="section-tables">
              <div class="subheading green">KONSEP POKOK, PENGERTIAN RESMI & TABEL KARAKTERISTIK KEMENDIKBUD</div>
              ${sec1.summaryPoints
                .map((pt) => `<div class="table-block">${renderMarkdownTableToHtml(pt)}</div>`)
                .join('')}
            </div>
            <div class="grid-2col mt-sub">
              <div class="col">
                <div class="subheading amber">RUMUS / KAIDAH & ATURAN SOAL</div>
                <ul class="rule-list">
                  ${sec1.formulasOrRules
                    .map((r) => `<li>${renderMarkdownTableToHtml(r)}</li>`)
                    .join('')}
                </ul>
              </div>
              <div class="col">
                <div class="subheading blue">CONTOH SOAL SAS & KUNCI CEPAT</div>
                ${
                  sec1.keyExamples && sec1.keyExamples.length > 0
                    ? `
                <div class="example-box">
                  ${sec1.keyExamples.map((ex) => `<p>${formatMathText(ex)}</p>`).join('')}
                </div>`
                    : ''
                }
              </div>
            </div>
          </div>`
              : ''
          }

          <!-- Section 2 (Bab 2) -->
          ${
            sec2
              ? `
          <div class="section-card">
            <h2 class="section-title">📗 ${sec2.chapterTitle}</h2>
            <div class="section-tables">
              <div class="subheading green">KONSEP INTI & TABEL KARAKTERISTIK</div>
              ${sec2.summaryPoints
                .map((pt) => `<div class="table-block">${renderMarkdownTableToHtml(pt)}</div>`)
                .join('')}
            </div>
            <div class="grid-2col mt-sub">
              <div class="col">
                <div class="subheading amber">RUMUS, KAIDAH & PERSYARATAN</div>
                <ul class="rule-list">
                  ${sec2.formulasOrRules
                    .map((r) => `<li>${renderMarkdownTableToHtml(r)}</li>`)
                    .join('')}
                </ul>
              </div>
              <div class="col">
                <div class="subheading blue">CONTOH SOAL SAS & KUNCI CEPAT</div>
                ${
                  sec2.keyExamples && sec2.keyExamples.length > 0
                    ? `
                <div class="example-box">
                  ${sec2.keyExamples.map((ex) => `<p>${formatMathText(ex)}</p>`).join('')}
                </div>`
                    : ''
                }
              </div>
            </div>
          </div>`
              : ''
          }
        </div>

        <!-- Footer Page 1 -->
        <footer class="doc-footer">
          <div class="footer-left">
            <span>Identitas Siswa: ______________________ | Kelas: 8-___ | Target SAS: ≥ 85</span>
          </div>
          <div class="footer-right">
            <span>Bersambung ke Halaman 2 (Rumus, Kaidah Lanjut & Kunci 30 Soal) ➔</span>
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
              <span class="brand-title">MAUPINTAR · PANDUAN MATERI INTI SAS KELAS 8</span>
              <span class="badge-curriculum">KURIKULUM MERDEKA · KEMENDIKBUDRISTEK</span>
            </div>
            <h1 class="subject-title">${sub.rawTitle || sub.name.toUpperCase()}</h1>
            <p class="subject-meta">Kaidah Lengkap, Rumus Pasti & Strategi Menjawab 30 Soal SAS</p>
          </div>
          <div class="header-right">
            <div class="page-badge page-badge-alt">HALAMAN 2 / 2</div>
            <div class="overall-page">Hal. ${page2Num} ${isAllSubjects ? `dari ${totalSubjects * 2}` : ''}</div>
          </div>
        </header>

        <!-- Page 2 Content Body -->
        <div class="page-body">
          <!-- Section 3 (Bab 3) & Section 4 (if any) -->
          ${
            sec3
              ? `
          <div class="section-card">
            <h2 class="section-title">📙 ${sec3.chapterTitle}</h2>
            <div class="section-tables">
              <div class="subheading green">MATERI POKOK, PENGERTIAN & TABEL CIRI</div>
              ${sec3.summaryPoints
                .map((pt) => `<div class="table-block">${renderMarkdownTableToHtml(pt)}</div>`)
                .join('')}
            </div>
            <div class="grid-2col mt-sub">
              <div class="col">
                <div class="subheading amber">RUMUS EKSAK, HUKUM & ANALISIS</div>
                <ul class="rule-list">
                  ${sec3.formulasOrRules
                    .map((r) => `<li>${renderMarkdownTableToHtml(r)}</li>`)
                    .join('')}
                </ul>
              </div>
              <div class="col">
                <div class="subheading blue">CONTOH SOAL SAS & KUNCI CEPAT</div>
                ${
                  sec3.keyExamples && sec3.keyExamples.length > 0
                    ? `
                <div class="example-box">
                  ${sec3.keyExamples.map((ex) => `<p>${formatMathText(ex)}</p>`).join('')}
                </div>`
                    : ''
                }
              </div>
            </div>
          </div>`
              : ''
          }

          ${
            sec4
              ? `
          <div class="section-card">
            <h2 class="section-title">📕 ${sec4.chapterTitle}</h2>
            <div class="section-tables">
              <div class="subheading green">POKOK BAHASAN & TABEL CIRI KHAS</div>
              ${sec4.summaryPoints
                .map((pt) => `<div class="table-block">${renderMarkdownTableToHtml(pt)}</div>`)
                .join('')}
            </div>
            <div class="grid-2col mt-sub">
              <div class="col">
                <div class="subheading amber">KAIDAH & CONTOH PENTING</div>
                <ul class="rule-list">
                  ${sec4.formulasOrRules
                    .map((r) => `<li>${renderMarkdownTableToHtml(r)}</li>`)
                    .join('')}
                </ul>
              </div>
              <div class="col">
                <div class="subheading blue">CONTOH SOAL SAS & KUNCI CEPAT</div>
              </div>
            </div>
          </div>`
              : ''
          }

          <!-- SAS 30 Questions Mastery Strategy Card -->
          <div class="sas-strategy-card">
            <div class="strategy-header">
              <span class="strategy-badge">⚡ PANDUAN INTEGRASI MENJAWAB 30 SOAL SAS</span>
              <span class="strategy-sub">Kuasai Konsep Berikut untuk Meraih Nilai 100 Tanpa Jebakan:</span>
            </div>
            <div class="strategy-grid">
              ${mat.sections
                .map(
                  (s, idx) => `
                <div class="strategy-item">
                  <strong>Bab ${idx + 1} (${s.chapterTitle.split(':')[0]}):</strong>
                  <p>${s.thinkingPattern}</p>
                </div>`
                )
                .join('')}
            </div>
          </div>

          <!-- Official Book Sources & Accreditation Seal -->
          <div class="footer-box-wrap">
            <div class="sources-box">
              <div class="sources-title">📚 DAFTAR SUMBER RUJUKAN RESMI KEMENDIKBUDRISTEK:</div>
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
    /* STANDAR CETAK A4 PRESISI (MAKSIMAL 2 HALAMAN PER MATA PELAJARAN) */
    /* ============================================================== */
    @page {
      size: A4 portrait;
      margin: 8mm 10mm;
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
      font-size: 10.5px;
      line-height: 1.35;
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
      min-height: 285mm;
      padding: 6mm 8mm;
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
      border-bottom: 2.5px solid #2A241E;
      padding-bottom: 5px;
      margin-bottom: 6px;
    }
    .brand-row {
      display: flex;
      align-items: center;
      gap: 8px;
    }
    .brand-title {
      font-size: 9.5px;
      font-weight: 900;
      color: #15803D;
      letter-spacing: 0.5px;
    }
    .badge-curriculum {
      background: #FEF3C7;
      color: #B45309;
      font-size: 8px;
      font-weight: 800;
      padding: 1px 4px;
      border: 1px solid #B45309;
      border-radius: 3px;
    }
    .subject-title {
      margin: 2px 0 0 0;
      font-size: 15px;
      font-weight: 900;
      color: #1C1917;
      letter-spacing: -0.3px;
    }
    .subject-meta {
      margin: 1px 0 0 0;
      font-size: 8.5px;
      color: #57534E;
      font-weight: 600;
    }
    .header-right {
      text-align: right;
    }
    .page-badge {
      background: #15803D;
      color: #FFFFFF;
      font-weight: 900;
      font-size: 9.5px;
      padding: 2.5px 7px;
      border-radius: 3px;
      display: inline-block;
    }
    .page-badge-alt {
      background: #B45309;
    }
    .overall-page {
      font-size: 8px;
      color: #78716C;
      font-weight: bold;
      margin-top: 2px;
    }

    /* Body */
    .page-body {
      flex: 1;
      display: flex;
      flex-direction: column;
      gap: 6px;
    }

    /* Callouts */
    .callout-box {
      background: #FAF7F0;
      border: 1.5px solid #D6D3D1;
      border-left: 4px solid #15803D;
      padding: 4px 7px;
      border-radius: 2px;
    }
    .box-title {
      font-size: 9px;
      font-weight: 800;
      color: #15803D;
      margin-bottom: 2px;
    }
    .callout-box p {
      margin: 0;
      font-size: 8.5px;
      color: #44403C;
      line-height: 1.3;
    }

    /* Section Cards */
    .section-card {
      border: 1.5px solid #E7E5E4;
      border-radius: 3px;
      padding: 5px 7px;
      background: #FFFFFF;
    }
    .section-title {
      margin: 0 0 3px 0;
      font-size: 10.5px;
      font-weight: 800;
      color: #1C1917;
      border-bottom: 1.5px dashed #D6D3D1;
      padding-bottom: 2px;
    }
    .section-tables {
      margin-bottom: 3px;
    }
    .table-block {
      margin-bottom: 3px;
    }
    .table-block:last-child {
      margin-bottom: 0;
    }
    .mt-sub {
      margin-top: 4px;
    }

    /* 2 Columns */
    .grid-2col {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 6px;
    }
    .col {
      display: flex;
      flex-direction: column;
      gap: 3px;
    }
    .subheading {
      font-size: 8px;
      font-weight: 900;
      letter-spacing: 0.3px;
      text-transform: uppercase;
      padding-bottom: 1px;
      border-bottom: 1px solid #E7E5E4;
    }
    .subheading.green { color: #15803D; }
    .subheading.amber { color: #B45309; }
    .subheading.blue { color: #1D4ED8; }

    /* Lists */
    .bullet-list, .rule-list {
      margin: 0;
      padding-left: 12px;
      font-size: 8px;
      color: #292524;
      line-height: 1.25;
    }
    .bullet-list li, .rule-list li {
      margin-bottom: 2.5px;
    }
    .print-lead-text {
      margin: 1px 0 2px 0;
      font-size: 8px;
      font-weight: 700;
      color: #15803D;
    }

    /* Tables */
    .print-table-wrap {
      margin: 2px 0 3px 0;
      overflow-x: auto;
    }
    .print-table {
      width: 100%;
      border-collapse: collapse;
      font-size: 7.5px;
      line-height: 1.2;
      background: #FAF7F0;
    }
    .print-table th {
      background: #EDE8DC;
      color: #1C1917;
      font-weight: 800;
      border: 1px solid #78716C;
      padding: 2px 3.5px;
      text-align: left;
    }
    .print-table td {
      border: 1px solid #D6D3D1;
      padding: 2px 3.5px;
      color: #292524;
      vertical-align: top;
    }

    /* Example Box */
    .example-box {
      background: #EFF6FF;
      border: 1px solid #BFDBFE;
      border-left: 3px solid #2563EB;
      padding: 2px 5px;
      border-radius: 2px;
      font-size: 7.5px;
      color: #1E3A8A;
      margin-top: 1px;
    }
    .example-badge {
      font-weight: 800;
      color: #1D4ED8;
      display: block;
      margin-bottom: 1px;
    }
    .example-box p {
      margin: 1px 0;
    }

    /* SAS 30 Questions Strategy Card */
    .sas-strategy-card {
      background: #FEF9C3;
      border: 1.5px solid #EAB308;
      border-left: 4px solid #CA8A04;
      padding: 4px 7px;
      border-radius: 3px;
    }
    .strategy-header {
      display: flex;
      align-items: center;
      gap: 5px;
      margin-bottom: 3px;
    }
    .strategy-badge {
      background: #854D0E;
      color: #FEF9C3;
      font-size: 8px;
      font-weight: 900;
      padding: 1px 4px;
      border-radius: 2px;
    }
    .strategy-sub {
      font-size: 8px;
      font-weight: 700;
      color: #713F12;
    }
    .strategy-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 4px;
    }
    .strategy-item {
      font-size: 7.5px;
      color: #422006;
      line-height: 1.25;
    }
    .strategy-item strong {
      color: #713F12;
    }
    .strategy-item p {
      margin: 1px 0 0 0;
    }

    /* Footer Box Wrap (Sources + Seal) */
    .footer-box-wrap {
      display: flex;
      align-items: center;
      gap: 6px;
      background: #FAF7F0;
      border: 1.5px solid #D6D3D1;
      padding: 4px 6px;
      border-radius: 3px;
    }
    .sources-box {
      flex: 1;
    }
    .sources-title {
      font-size: 8px;
      font-weight: 800;
      color: #15803D;
      margin-bottom: 2px;
    }
    .sources-list {
      margin: 0;
      padding-left: 12px;
      font-size: 7px;
      color: #57534E;
      line-height: 1.2;
    }
    .source-url {
      color: #0369A1;
      font-family: monospace;
      font-size: 6.5px;
    }

    /* MauPintar Security Seal */
    .stamp-box {
      width: 64px;
      height: 64px;
      border: 2px solid #15803D;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      background: #FEF3C7;
      flex-shrink: 0;
      box-shadow: inset 0 0 0 2px #B45309;
    }
    .seal-inner {
      text-align: center;
      transform: rotate(-5deg);
    }
    .seal-header {
      font-size: 5.5px;
      font-weight: 900;
      color: #15803D;
      letter-spacing: 0.3px;
    }
    .seal-star {
      font-size: 6.5px;
      font-weight: 900;
      color: #B45309;
      margin: 1px 0;
    }
    .seal-sub {
      font-size: 5px;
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
      border-top: 1.5px solid #D6D3D1;
      padding-top: 3px;
      margin-top: 4px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      font-size: 7.5px;
      color: #78716C;
      font-weight: 600;
    }

    /* Print Specific Overrides */
    @media print {
      body {
        background: #FFFFFF !important;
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
        box-shadow: none !important;
        border: none !important;
        width: 100% !important;
        min-height: 285mm !important;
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
