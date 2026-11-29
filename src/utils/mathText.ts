const SUBSCRIPT_MAP: Record<string, string> = {
  '0': '₀',
  '1': '₁',
  '2': '₂',
  '3': '₃',
  '4': '₄',
  '5': '₅',
  '6': '₆',
  '7': '₇',
  '8': '₈',
  '9': '₉',
  a: 'ₐ',
  e: 'ₑ',
  h: 'ₕ',
  i: 'ᵢ',
  k: 'ₖ',
  l: 'ₗ',
  m: 'ₘ',
  n: 'ₙ',
  o: 'ₒ',
  p: 'ₚ',
  r: 'ᵣ',
  s: 'ₛ',
  t: 'ₜ',
  x: 'ₓ',
};

const SUPERSCRIPT_MAP: Record<string, string> = {
  '0': '⁰',
  '1': '¹',
  '2': '²',
  '3': '³',
  '4': '⁴',
  '5': '⁵',
  '6': '⁶',
  '7': '⁷',
  '8': '⁸',
  '9': '⁹',
  '+': '⁺',
  '-': '⁻',
  n: 'ⁿ',
};

function toSubscript(str: string): string {
  const mapped = str
    .split('')
    .map((ch) => SUBSCRIPT_MAP[ch] ?? ch)
    .join('');
  return mapped;
}

function toSuperscript(str: string): string {
  return str
    .split('')
    .map((ch) => SUPERSCRIPT_MAP[ch] ?? ch)
    .join('');
}

export function formatMathText(text: string): string {
  if (!text) return '';
  return text.replace(/\$([^$]+)\$/g, (_match, expr: string) => {
    return expr
      .replace(/\\text\{([^}]+)\}/g, '$1')
      .replace(/\\times/g, '×')
      .replace(/\\div/g, '÷')
      .replace(/\\Rightarrow/g, '⇒')
      .replace(/\\rightarrow/g, '→')
      .replace(/\\leq/g, '≤')
      .replace(/\\geq/g, '≥')
      .replace(/\^\{([^}]+)\}/g, (_m, s: string) => toSuperscript(s))
      .replace(/\^([0-9+\-n])/g, (_m, s: string) => toSuperscript(s))
      .replace(/_\{([^}]+)\}/g, (_m, s: string) => {
        const converted = toSubscript(s);
        return converted === s ? `_${s}` : converted;
      })
      .replace(/_([0-9a-z])/g, (_m, s: string) => {
        const converted = toSubscript(s);
        return converted === s ? `_${s}` : converted;
      })
      .replace(/(\d+)×\s*×\s*(\d+)×/g, '$1× · $2×')
      .trim();
  });
}

export function stripMathForSpeech(text: string): string {
  return formatMathText(text)
    .replace(/\|[-:\s|]+\|/g, ' ')
    .replace(/\|/g, ', ')
    .replace(/\.{3,}/g, ' titik-titik ')
    .replace(/²/g, ' kuadrat ')
    .replace(/³/g, ' kubik ')
    .replace(/CO₂/g, 'karbon dioksida')
    .replace(/O₂/g, 'oksigen')
    .replace(/H₂O/g, 'air')
    .replace(/×/g, ' kali ')
    .replace(/÷/g, ' bagi ')
    .replace(/\s+/g, ' ')
    .trim();
}
