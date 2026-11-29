export function formatMathText(text: string): string {
  if (!text) return '';
  return text.replace(/\$([^$]+)\$/g, (_match, expr: string) => {
    return expr
      .replace(/\\text\{([^}]+)\}/g, '$1')
      .replace(/\\times/g, '×')
      .replace(/\^2/g, '²')
      .replace(/\^3/g, '³')
      .replace(/_\{([^}]+)\}/g, '_$1')
      .replace(/_1/g, '₁')
      .replace(/_2/g, '₂')
      .replace(/_p/g, 'ₚ')
      .replace(/_b/g, 'b')
      .replace(/_k/g, 'k')
      .replace(/10×\s*×/g, '10× ×')
      .trim();
  });
}

export function stripMathForSpeech(text: string): string {
  return formatMathText(text)
    .replace(/\.{3,}/g, ' titik-titik ')
    .replace(/²/g, ' kuadrat ')
    .replace(/CO₂/g, 'karbon dioksida')
    .replace(/O₂/g, 'oksigen')
    .replace(/×/g, ' kali ')
    .replace(/\s+/g, ' ')
    .trim();
}
