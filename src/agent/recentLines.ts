/** Return recent scrollback without allocating an array of every line. */
export function readRecentLines(raw: string, lines?: number): string {
  if (!raw) return "";
  const normalized = raw.replace(/\r\n?/g, "\n");
  if (lines === undefined || lines === 0) return normalized;
  // Preserve the legacy slice behavior for nonstandard numeric arguments.
  if (!Number.isInteger(lines) || lines < 0) {
    const allLines = normalized.split("\n");
    if (lines >= allLines.length) return normalized;
    return allLines.slice(-lines).join("\n");
  }
  let start = normalized.length;
  for (let i = 0; i < lines; i += 1) {
    if (start === 0) return normalized;
    const newline = normalized.lastIndexOf("\n", start - 1);
    if (newline === -1) return normalized;
    start = newline;
  }
  return normalized.slice(start + 1);
}
