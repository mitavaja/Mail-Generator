const URL_SHORTENERS = new Set([
  "bit.ly",
  "tinyurl.com",
  "t.co",
  "goo.gl",
  "ow.ly",
  "rb.gy",
  "cutt.ly",
  "is.gd",
  "buff.ly",
  "rebrand.ly"
]);

const KNOWN_BRAND_DOMAINS = [
  { brand: "paypal", domain: "paypal.com" },
  { brand: "google", domain: "google.com" },
  { brand: "microsoft", domain: "microsoft.com" },
  { brand: "apple", domain: "apple.com" },
  { brand: "amazon", domain: "amazon.com" },
  { brand: "netflix", domain: "netflix.com" },
  { brand: "github", domain: "github.com" },
  { brand: "facebook", domain: "facebook.com" },
  { brand: "instagram", domain: "instagram.com" },
  { brand: "stripe", domain: "stripe.com" }
];

const URGENCY_PATTERNS = [
  { label: "Account suspension threat", regex: /\b(account\s+(?:has\s+been\s+)?suspended|account\s+locked|terminated\s+within)\b/i },
  { label: "Immediate action / urgency pressure", regex: /\b(verify\s+immediately|act\s+now|urgent\s+action\s+required|within\s+24\s+hours)\b/i },
  { label: "Credential / payment verification prompt", regex: /\b(confirm\s+your\s+(?:password|banking|card|billing|identity)|update\s+payment\s+details)\b/i },
  { label: "Financial / gift-card lure", regex: /\b(wire\s+transfer|gift\s+card|crypto\s+wallet|claim\s+your\s+prize|lottery\s+winner)\b/i }
];

function extractDomain(urlStr) {
  try {
    const parsed = new URL(urlStr);
    return parsed.hostname.toLowerCase();
  } catch {
    return "";
  }
}

function extractSenderEmail(fromStr) {
  const raw = String(fromStr || "").trim();
  const angleMatch = raw.match(/<([^>\s]+@[^>\s]+)>/);
  if (angleMatch) return angleMatch[1].toLowerCase();
  const plainMatch = raw.match(/([^\s<>]+@[^\s<>]+)/);
  return plainMatch ? plainMatch[1].toLowerCase() : "";
}

function extractLinksFromContent(body, htmlBody) {
  const found = new Map();

  // Extract <a href="...">text</a> from sanitized HTML to detect anchor text mismatches
  if (htmlBody && typeof htmlBody === "string") {
    const anchorRegex = /<a\b[^>]*href\s*=\s*(?:"([^"]*)"|'([^']*)')[^>]*>([\s\S]*?)<\/a>/gi;
    let match;
    while ((match = anchorRegex.exec(htmlBody)) !== null) {
      const href = (match[1] || match[2] || "").trim();
      if (!/^https?:\/\//i.test(href)) continue;
      const linkText = match[3].replace(/<[^>]+>/g, "").trim();
      const domain = extractDomain(href);
      let textMismatch = false;
      if (/^https?:\/\//i.test(linkText)) {
        const textDomain = extractDomain(linkText);
        if (textDomain && domain && textDomain !== domain && !domain.endsWith(`.${textDomain}`)) {
          textMismatch = true;
        }
      }
      if (!found.has(href)) {
        found.set(href, { url: href, domain, textMismatch });
      } else if (textMismatch) {
        found.get(href).textMismatch = true;
      }
    }
  }

  // Extract plain URLs from text body
  const urlRegex = /https?:\/\/[^\s<>"')]+/gi;
  const textMatches = String(body || "").match(urlRegex) || [];
  for (const rawUrl of textMatches) {
    const cleanUrl = rawUrl.replace(/[.,;:!?]+$/, "");
    if (!found.has(cleanUrl)) {
      found.set(cleanUrl, {
        url: cleanUrl,
        domain: extractDomain(cleanUrl),
        textMismatch: false
      });
    }
  }

  return Array.from(found.values()).map((item) => {
    const domain = item.domain || "";
    const isHttp = item.url.toLowerCase().startsWith("http://");
    const isIp = /^\d{1,3}(?:\.\d{1,3}){3}$/.test(domain);
    const isPunycode = domain.includes("xn--");
    const isShortener = URL_SHORTENERS.has(domain);
    return {
      ...item,
      isHttp,
      isIp,
      isPunycode,
      isShortener
    };
  });
}

export function extractOtpCodes(subject, body) {
  const combined = `${subject || ""}\n${body || ""}`;
  const codes = new Set();

  // Context-aware OTP matching (e.g., "code: 123456", "OTP is 482910", "verification code 9182")
  const contextRegex = /(?:code|otp|pin|passcode|verification)[^\d\n]{0,20}\b(\d{4,8})\b/gi;
  let match;
  while ((match = contextRegex.exec(combined)) !== null) {
    codes.add(match[1]);
  }

  return Array.from(codes).slice(0, 3);
}

export function analyzeEmailSafety(msg) {
  const from = String(msg?.from || "");
  const subject = String(msg?.subject || "");
  const body = String(msg?.body || "");
  const htmlBody = String(msg?.htmlBody || "");
  const blockedTrackers = Number(msg?.blockedTrackers || 0);

  const findings = [];
  let score = 0;

  // 1. Sender brand spoofing check
  const senderEmail = extractSenderEmail(from);
  const senderDomain = senderEmail.includes("@") ? senderEmail.split("@")[1] : "";
  const displayPart = from.replace(/<[^>]*>/g, "").toLowerCase();

  for (const entry of KNOWN_BRAND_DOMAINS) {
    if (
      displayPart.includes(entry.brand) &&
      senderDomain &&
      senderDomain !== entry.domain &&
      !senderDomain.endsWith(`.${entry.domain}`)
    ) {
      score += 35;
      findings.push({
        severity: "high",
        label: "Sender display name mismatch",
        detail: `Display name mentions "${entry.brand}", but actual sender domain is "${senderDomain}".`
      });
      break;
    }
  }

  // 2. Link inspection
  const links = extractLinksFromContent(body, htmlBody);
  const mismatchLinks = links.filter((l) => l.textMismatch);
  const ipLinks = links.filter((l) => l.isIp);
  const punycodeLinks = links.filter((l) => l.isPunycode);
  const shortenerLinks = links.filter((l) => l.isShortener);
  const httpLinks = links.filter((l) => l.isHttp);

  if (mismatchLinks.length > 0) {
    score += 40;
    findings.push({
      severity: "high",
      label: "Deceptive link destination",
      detail: `${mismatchLinks.length} link(s) display one web address in text but point to a different domain.`
    });
  }

  if (ipLinks.length > 0) {
    score += 35;
    findings.push({
      severity: "high",
      label: "Raw IP address link",
      detail: `Contains ${ipLinks.length} link(s) pointing directly to an IP address instead of a domain name.`
    });
  }

  if (punycodeLinks.length > 0) {
    score += 25;
    findings.push({
      severity: "medium",
      label: "Internationalized (Punycode) domain",
      detail: "Contains an xn-- encoded domain that could imitate a familiar brand."
    });
  }

  if (shortenerLinks.length > 0) {
    score += 15;
    findings.push({
      severity: "medium",
      label: "Shortened URL detected",
      detail: "Contains a URL shortener that hides the final destination."
    });
  }

  if (httpLinks.length > 0) {
    score += 10;
    findings.push({
      severity: "low",
      label: "Unencrypted HTTP link",
      detail: `${httpLinks.length} link(s) use plain http:// rather than HTTPS.`
    });
  }

  // 3. Urgency / social engineering language
  const combinedText = `${subject}\n${body}`;
  for (const pat of URGENCY_PATTERNS) {
    if (pat.regex.test(combinedText)) {
      score += 15;
      findings.push({
        severity: "medium",
        label: pat.label,
        detail: "Message uses high-urgency or credential-request phrasing common in phishing."
      });
    }
  }

  // 4. Tracking pixels / blocked remote resources
  if (blockedTrackers > 0) {
    findings.push({
      severity: "info",
      label: `${blockedTrackers} remote tracker(s) blocked`,
      detail: "External images or CSS URLs were neutralized so the sender cannot log your IP or open time."
    });
  }

  let riskLevel = "low";
  if (score >= 40) {
    riskLevel = "high";
  } else if (score >= 15) {
    riskLevel = "medium";
  }

  return {
    riskLevel,
    score: Math.min(100, score),
    findings,
    links,
    otpCodes: extractOtpCodes(subject, body),
    blockedTrackers,
    senderEmail,
    senderDomain
  };
}

export function downloadEmailFile(msg, format = "txt") {
  if (typeof window === "undefined" || !msg) return;

  const subjectSlug = String(msg.subject || "message")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 40) || "message";

  const ext = format === "eml" ? "eml" : "txt";
  let content = "";

  if (ext === "eml") {
    if (msg.rawSource && msg.rawSource.trim()) {
      content = msg.rawSource;
    } else {
      const dateStr = msg.createdAt ? new Date(msg.createdAt).toUTCString() : new Date().toUTCString();
      content = [
        `From: ${msg.from || "Unknown Sender"}`,
        `To: ${msg.to || ""}`,
        `Subject: ${msg.subject || "(No Subject)"}`,
        `Date: ${dateStr}`,
        "MIME-Version: 1.0",
        "Content-Type: text/plain; charset=UTF-8",
        "",
        msg.body || ""
      ].join("\r\n");
    }
  } else {
    const dateStr = msg.createdAt ? new Date(msg.createdAt).toLocaleString() : "Unknown";
    content = [
      `From: ${msg.from || "Unknown Sender"}`,
      `To: ${msg.to || ""}`,
      `Date: ${dateStr}`,
      `Subject: ${msg.subject || "(No Subject)"}`,
      "----------------------------------------",
      "",
      msg.body || "(No plain text content)"
    ].join("\n");
  }

  const blob = new Blob([content], {
    type: ext === "eml" ? "message/rfc822;charset=utf-8" : "text/plain;charset=utf-8"
  });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `gettempmail-${subjectSlug}.${ext}`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export function playNewEmailChime() {
  if (typeof window === "undefined") return;
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const now = ctx.currentTime;

    const playTone = (freq, startOffset, duration) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, now + startOffset);
      gain.gain.setValueAtTime(0.001, now + startOffset);
      gain.gain.exponentialRampToValueAtTime(0.12, now + startOffset + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, now + startOffset + duration);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + startOffset);
      osc.stop(now + startOffset + duration + 0.02);
    };

    playTone(587.33, 0, 0.14); // D5
    playTone(880.0, 0.11, 0.22); // A5
    setTimeout(() => {
      ctx.close().catch(() => {});
    }, 500);
  } catch {
    // Ignore audio context restrictions
  }
}
