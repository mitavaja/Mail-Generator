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

/**
 * Sanitizes untrusted email HTML for safe rendering in a sandboxed viewer.
 * Strips executable/interactive tags, event handlers, dangerous URIs, and
 * blocks external tracking images/resources so zero outbound requests occur.
 */
export function sanitizeEmailHtml(rawHtml) {
  if (!rawHtml || typeof rawHtml !== "string") {
    return { safeHtml: "", blockedTrackers: 0 };
  }

  let blockedTrackers = 0;

  let html = rawHtml
    // Strip comments (can hide conditional IE/parser tricks)
    .replace(/<!--[\s\S]*?-->/g, "")
    // Strip dangerous/executable elements completely
    .replace(/<(script|style|iframe|frame|frameset|object|embed|applet|form|input|button|select|textarea|base|meta|link|svg|video|audio|source|track)\b[^>]*>[\s\S]*?<\/\1>/gi, "")
    .replace(/<(script|style|iframe|frame|frameset|object|embed|applet|form|input|button|select|textarea|base|meta|link|svg|video|audio|source|track)\b[^>]*\/?>/gi, "");

  // Strip inline event handlers (on*)
  html = html.replace(/\s+on[a-z]+\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+)/gi, "");

  // Strip dangerous URI schemes in href/src/xlink:href/action
  html = html.replace(
    /\b(href|src|xlink:href|action|formaction)\s*=\s*(?:"\s*(?:javascript|vbscript|data\s*:\s*text\/html)[^"]*"|'\s*(?:javascript|vbscript|data\s*:\s*text\/html)[^']*'|[^\s>]*?(?:javascript|vbscript):[^\s>]*)/gi,
    '$1="#blocked"'
  );

  // Block CSS url(...) in style attributes (prevents CSS tracking pixels)
  html = html.replace(/style\s*=\s*(["'])([\s\S]*?)\1/gi, (match, quote, styleVal) => {
    if (/url\s*\(/i.test(styleVal) || /expression\s*\(/i.test(styleVal)) {
      blockedTrackers += 1;
    }
    const cleanedStyle = styleVal
      .replace(/url\s*\([^)]*\)/gi, "none")
      .replace(/expression\s*\([^)]*\)/gi, "none");
    return `style=${quote}${cleanedStyle}${quote}`;
  });

  // Block background="..." attributes on tables/td/body
  html = html.replace(/\s+background\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+)/gi, () => {
    blockedTrackers += 1;
    return "";
  });

  // Block srcset attributes
  html = html.replace(/\s+srcset\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+)/gi, () => {
    blockedTrackers += 1;
    return "";
  });

  // Block external images (1x1 tracking pixels & remote images) by neutralizing src
  html = html.replace(/<img\b([^>]*)>/gi, (match, attrs) => {
    const hasRemoteSrc = /\bsrc\s*=\s*(?:"https?:\/\/[^"]*"|'https?:\/\/[^']*'|https?:\/\/[^\s>]+)/i.test(attrs) ||
      /\bsrc\s*=\s*(?:"\/\/[^"]*"|'\/\/[^']*')/i.test(attrs);
    if (hasRemoteSrc) {
      blockedTrackers += 1;
      const neutralized = attrs.replace(
        /\bsrc\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))/gi,
        (_, d, s, u) => `data-blocked-src="${d || s || u || ""}"`
      );
      return `<img${neutralized} data-tracker-blocked="true">`;
    }
    return `<img${attrs}>`;
  });

  // Harden external links
  html = html.replace(/<a\b([^>]*)>/gi, (match, attrs) => {
    let cleaned = attrs
      .replace(/\btarget\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+)/gi, "")
      .replace(/\brel\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+)/gi, "");
    return `<a${cleaned} target="_blank" rel="noopener noreferrer nofollow">`;
  });

  return {
    safeHtml: html.trim(),
    blockedTrackers
  };
}

/**
 * Builds an RFC 5322 compatible raw email representation when upstream
 * providers only return parsed JSON fields instead of raw MIME source.
 */
export function buildSynthesizedRawEmail({ from, to, subject, createdAt, body, htmlBody }) {
  const dateStr = createdAt ? new Date(createdAt).toUTCString() : new Date().toUTCString();
  const safeFrom = sanitizeHeaderValue(from || "Unknown Sender");
  const safeTo = sanitizeHeaderValue(to || "");
  const safeSubject = sanitizeHeaderValue(subject || "(No Subject)");

  const lines = [
    `From: ${safeFrom}`,
    `To: ${safeTo}`,
    `Subject: ${safeSubject}`,
    `Date: ${dateStr}`,
    "MIME-Version: 1.0",
    "Content-Type: text/plain; charset=UTF-8",
    "",
    String(body || "").trim()
  ];

  if (htmlBody && !body) {
    lines[lines.length - 1] = stripHtmlToText(htmlBody);
  }

  return lines.join("\r\n");
}
