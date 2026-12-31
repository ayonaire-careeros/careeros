export type WordPart = { type: "word"; text: string; accent?: boolean } | { type: "space" };

// Splits a line into words and single spaces so each word can be masked and animated
export function splitWords(line: string): WordPart[] {
  const parts: WordPart[] = [];
  line.split("**").forEach((chunk, i) => {
    const accent = i % 2 === 1;
    chunk
      .split(/(\s+)/)
      .filter(Boolean)
      .forEach((token) => {
        if (/^\s+$/.test(token)) parts.push({ type: "space" });
        else
          parts.push(
            accent ? { type: "word", text: token, accent } : { type: "word", text: token },
          );
      });
  });
  return parts;
}
