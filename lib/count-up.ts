export interface ParsedCount {
  prefix: string;
  target: number;
  decimals: number;
  suffix: string;
}

// Splits "$1,200.5+" into prefix "$", number 1200.5 (1 decimal) and suffix "+"
export function parseCountValue(raw: string): ParsedCount | null {
  const m = raw.match(/^([^\d]*)([\d.,]+)(.*)$/);
  if (!m) return null;
  const target = parseFloat(m[2].replace(/,/g, ""));
  if (Number.isNaN(target)) return null;
  const decimals = (m[2].split(".")[1] ?? "").length;
  return { prefix: m[1], target, decimals, suffix: m[3] };
}
