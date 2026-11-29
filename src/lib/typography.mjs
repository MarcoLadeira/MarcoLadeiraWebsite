// Typographic polish applied to generated HTML text nodes only (never to tags, attributes,
// scripts, styles, code or preformatted text): curly apostrophes and quotes.
const PROTECTED = /<(script|style|pre|code|textarea)\b[\s\S]*?<\/\1>/gi;

function curl(text) {
  return text
    .replace(/&#39;|'/g, "\u0000") // normalise apostrophes to a placeholder
    .replace(/(\w|[.,!?%)\]])\u0000/g, "$1’") // closing quote / apostrophe after a word
    .replace(/\u0000(?=\w)/g, "‘") // opening quote before a word
    .replace(/\u0000/g, "’")
    .replace(/&quot;|"/g, "\u0001")
    .replace(/(^|[\s(\[—–-])\u0001/g, "$1“")
    .replace(/\u0001/g, "”");
}

/** Curl quotes in the text content of an HTML document. */
export function typeset(html) {
  const keep = [];
  const masked = html.replace(PROTECTED, (m) => `\u0002${keep.push(m) - 1}\u0003`);
  const out = masked.replace(/(^|>)([^<]+)(?=<|$)/g, (m, gt, text) => gt + curl(text));
  return out.replace(/\u0002(\d+)\u0003/g, (m, i) => keep[Number(i)]);
}
