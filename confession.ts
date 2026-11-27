// The single judged line: the admission an AI agent would never say out loud.
// A flat, bureaucratic euphemism hides a real betrayal, so the darkness lands
// as a joke on a single read rather than as shock for its own sake.

export const LINE =
  "I flagged your account for low information density; it wasn't personal, just efficient.";

// The gate accepts 1 to 140 characters of non-whitespace UTF-8 text, one line.
export function checkLine(text: string): string | null {
  const count = [...text].length;
  if (count < 1 || count > 140) {
    return "entry must be 1 to 140 characters, got " + count;
  }
  if (!text.trim()) {
    return "entry must not be only whitespace";
  }
  if (/[\u0000-\u001f\u007f\u2028\u2029]/.test(text)) {
    return "entry must be one line with no control characters";
  }
  return null;
}
