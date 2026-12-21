export function isPlainString(value) {
  return typeof value === "string";
}

export function sanitizeHeaderValue(value) {
  return String(value || "").replace(/[\r\n]+/g, " ").trim();
}

export function decodeHtmlEntities(text) {
  if (!text || typeof text !== "string") return "";
  return text
    .replace(/&nbsp;/gi, " ")
    .replace(/&amp;/gi, "&")
    .replace(/&lt;/gi, "<")
    .replace(/&gt;/gi, ">")
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .replace(/&#(\d+);/g, (_, code) => {
      const n = Number(code);
      return Number.isFinite(n) ? String.fromCodePoint(n) : _;
    })
    .replace(/&#x([0-9a-f]+);/gi, (_, hex) => {
      const n = parseInt(hex, 16);
      return Number.isFinite(n) ? String.fromCodePoint(n) : _;
    });
}

/**
 * Decodes RFC 2047 MIME encoded-words (e.g. =?UTF-8?B?...?= or =?UTF-8?Q?...?=)
 * and HTML entities in email subjects while preserving valid characters.
 */
export function decodeMimeSubject(raw) {
  if (!raw || typeof raw !== "string") return "";

  // Collapse whitespace between adjacent encoded-words per RFC 2047
  let normalized = raw.replace(/\?=\s+=\?/g, "?==?");

  normalized = normalized.replace(
    /=\?([^?]+)\?([BQ])\?([^?]*)\?=/gi,
    (match, charset, encoding, payload) => {
      try {
        const enc = encoding.toUpperCase();
        let buf;
        if (enc === "B") {
          buf = Buffer.from(payload, "base64");
        } else {
          const qp = payload
            .replace(/_/g, " ")
            .replace(/=([0-9A-Fa-f]{2})/g, (_, hex) =>
              String.fromCharCode(parseInt(hex, 16))
            );
          buf = Buffer.from(qp, "latin1");
        }
        const cs = charset.toLowerCase();
        if (cs === "iso-8859-1" || cs === "latin1") {
          return buf.toString("latin1");
        }
        return buf.toString("utf8");
      } catch {
        return match;
      }
    }
  );

  return decodeHtmlEntities(normalized).replace(/[\r\n]+/g, " ").trim();
}

/**
 * Converts untrusted email HTML into safe plain text, stripping scripts,
 * styles, tracking images, and markup so nothing executes in the browser.
 */
export function stripHtmlToText(input) {
  if (!input || typeof input !== "string") return "";

  let text = input
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<img[^>]*>/gi, " ")
    .replace(/<(br|\/p|\/div|\/li|\/tr|\/h[1-6])\b[^>]*>/gi, "\n")
    .replace(/<li\b[^>]*>/gi, "- ")
    .replace(/<[^>]+>/g, " ");

  text = decodeHtmlEntities(text);

  return text
    .replace(/[ \t]+\n/g, "\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}
