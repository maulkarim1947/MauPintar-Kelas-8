import { Fragment } from 'react';
import { formatMathText } from '../utils/mathText';

interface RichTextProps {
  text: string;
  className?: string;
  inline?: boolean;
}

type Block =
  | { type: 'paragraph'; content: string }
  | { type: 'table'; headers: string[]; rows: string[][] };

function isSeparatorLine(line: string): boolean {
  const trimmed = line.trim();
  if (!trimmed.includes('|')) return false;
  const cells = trimmed
    .replace(/^\|/, '')
    .replace(/\|$/, '')
    .split('|')
    .map((c) => c.trim());
  return cells.length >= 2 && cells.every((c) => /^:?-{2,}:?$/.test(c));
}

function parseTableRow(line: string): string[] {
  return line
    .trim()
    .replace(/^\|/, '')
    .replace(/\|$/, '')
    .split('|')
    .map((c) => c.trim());
}

function parseBlocks(text: string): Block[] {
  const lines = text.split('\n');
  const blocks: Block[] = [];
  let paragraphBuf: string[] = [];
  let i = 0;

  const flushParagraph = () => {
    const joined = paragraphBuf.join('\n').trim();
    if (joined) {
      blocks.push({ type: 'paragraph', content: joined });
    }
    paragraphBuf = [];
  };

  while (i < lines.length) {
    const line = lines[i];
    const nextLine = i + 1 < lines.length ? lines[i + 1] : '';

    if (line.trim().includes('|') && isSeparatorLine(nextLine)) {
      flushParagraph();
      const headers = parseTableRow(line);
      const rows: string[][] = [];
      i += 2;
      while (i < lines.length && lines[i].trim().includes('|') && lines[i].trim() !== '') {
        rows.push(parseTableRow(lines[i]));
        i += 1;
      }
      blocks.push({ type: 'table', headers, rows });
      continue;
    }

    if (line.trim() === '') {
      flushParagraph();
    } else {
      paragraphBuf.push(line);
    }
    i += 1;
  }

  flushParagraph();
  return blocks;
}

function renderInlineBoldAndMath(text: string): React.ReactNode {
  const formatted = formatMathText(text);
  const parts = formatted.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, idx) => {
    if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
      return (
        <strong key={idx} className="font-bold text-[#1C1917]">
          {part.slice(2, -2)}
        </strong>
      );
    }
    return <Fragment key={idx}>{part}</Fragment>;
  });
}

function renderStructuredCell(raw: string): React.ReactNode {
  if (!raw) return null;
  const lines = raw
    .split(/<br\s*\/?>|\n/i)
    .map((l) => l.trim())
    .filter(Boolean);

  if (lines.length <= 1) {
    return renderInlineBoldAndMath(lines[0] ?? raw);
  }

  return (
    <div className="space-y-1">
      {lines.map((line, idx) => {
        const numberedMatch = line.match(/^(\d+\.)\s+(.*)$/);
        if (numberedMatch) {
          return (
            <div key={idx} className="flex items-start gap-1.5 leading-snug">
              <span className="font-bold text-[#15803D] shrink-0 tabular-nums">
                {numberedMatch[1]}
              </span>
              <span className="min-w-0 flex-1">{renderInlineBoldAndMath(numberedMatch[2])}</span>
            </div>
          );
        }

        const isSectionHeader =
          /^(?:\*\*)?(Pengertian|Ciri-ciri|Ciri|Perbedaan|Struktur|Tahapan|Rumus|Syarat|Aturan|Unsur|Tujuan|Fungsi|Contoh|Jenis|Pembagian|Cara|Sifat)(?:\*\*)?:/i.test(
            line
          );

        return (
          <div
            key={idx}
            className={
              isSectionHeader
                ? 'font-bold text-[#14532D] mt-1 first:mt-0 leading-snug'
                : 'leading-snug'
            }
          >
            {renderInlineBoldAndMath(line)}
          </div>
        );
      })}
    </div>
  );
}

export function RichText({ text, className = '', inline = false }: RichTextProps) {
  if (!text) return null;

  if (inline || !text.includes('|')) {
    const lines = text.split(/<br\s*\/?>|\n/i);
    if (lines.length === 1) {
      return <span className={className}>{renderInlineBoldAndMath(text)}</span>;
    }
    return (
      <div className={`space-y-1.5 ${className}`}>
        {lines.map((line, idx) =>
          line.trim() ? (
            <div key={idx}>{renderStructuredCell(line)}</div>
          ) : null
        )}
      </div>
    );
  }

  const blocks = parseBlocks(text);

  return (
    <div className={`space-y-3 ${className}`}>
      {blocks.map((block, idx) => {
        if (block.type === 'paragraph') {
          const lines = block.content.split('\n');
          return (
            <Fragment key={idx}>
              {lines.map((line, lIdx) => (
                <p key={lIdx} className="leading-relaxed">
                  {renderInlineBoldAndMath(line)}
                </p>
              ))}
            </Fragment>
          );
        }

        return (
          <div
            key={idx}
            className="overflow-x-auto border-2 border-[#2A241E] bg-white shadow-[0_2px_0_#2A241E]"
          >
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="bg-[#EDE8DC] border-b-2 border-[#2A241E] text-[#1C1917]">
                  {block.headers.map((header, hIdx) => (
                    <th key={hIdx} className="py-2 px-3 font-bold border-r border-[#2A241E]/20 last:border-r-0">
                      {renderInlineBoldAndMath(header)}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {block.rows.map((row, rIdx) => (
                  <tr
                    key={rIdx}
                    className="border-b border-[#2A241E]/20 last:border-b-0 odd:bg-white even:bg-[#FAF7F0]"
                  >
                    {block.headers.map((_h, cIdx) => (
                      <td
                        key={cIdx}
                        className="py-2 px-3 text-[#292524] border-r border-[#2A241E]/15 last:border-r-0 tabular-nums align-top"
                      >
                        {renderStructuredCell(row[cIdx] ?? '')}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        );
      })}
    </div>
  );
}
