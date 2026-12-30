import React, { useState, useMemo } from "react";
import {
  ChevronDown,
  ChevronUp,
  Clock,
  MailOpen,
  Mail,
  Trash2,
  Download,
  ShieldCheck,
  ShieldAlert,
  AlertTriangle,
  FileText,
  Code,
  Eye,
  Copy,
  Check
} from "lucide-react";
import { analyzeEmailSafety, downloadEmailFile } from "../utils/emailSafety";

function formatTime(dateStr) {
  if (!dateStr) return "Just now";
  const d = new Date(dateStr);
  if (Number.isNaN(d.getTime())) return "Just now";
  return d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

function buildSafeIframeDoc(safeHtml) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8" />
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline'; img-src 'none';" />
<style>
  body {
    margin: 0;
    padding: 14px;
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Arial, sans-serif;
    font-size: 14px;
    line-height: 1.6;
    color: #0f172a;
    background: #ffffff;
    word-break: break-word;
  }
  img[data-tracker-blocked="true"] {
    display: inline-block;
    padding: 2px 6px;
    border: 1px dashed #cbd5e1;
    border-radius: 4px;
    background: #f8fafc;
    color: #64748b;
    font-size: 11px;
  }
  img[data-tracker-blocked="true"]::after {
    content: "[Blocked external image]";
  }
  a { color: #2563eb; }
  table { max-width: 100% !important; height: auto !important; }
</style>
</head>
<body>${safeHtml}</body>
</html>`;
}

export default function MailItem({ msg, onDelete }) {
  const [isOpen, setIsOpen] = useState(false);
  const [viewMode, setViewMode] = useState("text"); // "text" | "html" | "raw"
  const [showSafety, setShowSafety] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [copiedOtp, setCopiedOtp] = useState("");

  const safety = useMemo(() => analyzeEmailSafety(msg), [msg]);
  const hasHtml = Boolean(msg?.htmlBody && msg.htmlBody.trim());
  const rawContent = useMemo(() => {
    if (msg?.rawSource && msg.rawSource.trim()) return msg.rawSource;
    const dateStr = msg?.createdAt ? new Date(msg.createdAt).toUTCString() : "";
    return [
      `From: ${msg?.from || "Unknown Sender"}`,
      `To: ${msg?.to || ""}`,
      `Subject: ${msg?.subject || "(No Subject)"}`,
      dateStr ? `Date: ${dateStr}` : "",
      "",
      msg?.body || ""
    ]
      .filter(Boolean)
      .join("\n");
  }, [msg]);

  const handleDeleteClick = async (e) => {
    e.stopPropagation();
    if (!onDelete || !msg?._id || isDeleting) return;
    setIsDeleting(true);
    try {
      await onDelete(msg._id);
    } finally {
      setIsDeleting(false);
    }
  };

  const handleCopyOtp = async (code) => {
    try {
      await navigator.clipboard.writeText(code);
      setCopiedOtp(code);
      setTimeout(() => setCopiedOtp(""), 1800);
    } catch {
      setCopiedOtp("");
    }
  };

  const riskBadgeClass =
    safety.riskLevel === "high"
      ? "safety-badge-high"
      : safety.riskLevel === "medium"
        ? "safety-badge-medium"
        : "safety-badge-low";

  const riskLabel =
    safety.riskLevel === "high"
      ? "High Risk"
      : safety.riskLevel === "medium"
        ? "Caution"
        : "Low Risk";

  return (
    <div
      className={`mail-item-premium ${isOpen ? "mail-item-expanded" : "mail-item-collapsed"}`}
    >
      <div className="mail-item-header-row">
        <button
          type="button"
          className="mail-item-header mail-item-trigger"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-expanded={isOpen}
        >
          <div className="mail-meta-left">
            <div className={`mail-icon-badge ${isOpen ? "badge-open" : "badge-closed"}`}>
              {isOpen ? <MailOpen size={16} aria-hidden="true" /> : <Mail size={16} aria-hidden="true" />}
            </div>
            <div className="mail-details-summary">
              <div className="mail-sender-line">
                <span className="sender-avatar">
                  {msg.from ? msg.from.substring(0, 2).toUpperCase() : "U"}
                </span>
                <span className="sender-name">{msg.from || "Unknown Sender"}</span>
                <span className={`mail-safety-pill ${riskBadgeClass}`}>{riskLabel}</span>
              </div>
              <div className="mail-subject-line">
                <span className="subject-title">{msg.subject || "(No Subject)"}</span>
              </div>
            </div>
          </div>

          <div className="mail-meta-right">
            <span className="mail-time">
              <Clock size={12} aria-hidden="true" />
              {formatTime(msg.createdAt)}
            </span>
            <div className="toggle-chevron" aria-hidden="true">
              {isOpen ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
            </div>
          </div>
        </button>

        {onDelete && msg?._id && (
          <button
            type="button"
            className="btn-mail-delete-icon"
            onClick={handleDeleteClick}
            disabled={isDeleting}
            title="Delete this email"
            aria-label={`Delete email ${msg.subject || ""}`}
          >
            <Trash2 size={15} aria-hidden="true" />
          </button>
        )}
      </div>

      {isOpen && (
        <div className="mail-item-body-wrapper">
          <div className="mail-body-divider"></div>

          {/* Quick OTP copy pills if detected */}
          {safety.otpCodes.length > 0 && (
            <div className="mail-otp-strip">
              <span className="mail-otp-label">Detected Code:</span>
              {safety.otpCodes.map((code) => (
                <button
                  key={code}
                  type="button"
                  className="mail-otp-pill"
                  onClick={() => handleCopyOtp(code)}
                  title="Click to copy verification code"
                >
                  <code>{code}</code>
                  {copiedOtp === code ? <Check size={13} aria-hidden="true" /> : <Copy size={13} aria-hidden="true" />}
                </button>
              ))}
            </div>
          )}

          {/* Toolbar: View Modes + Safety Analyzer + Downloads */}
          <div className="mail-toolbar-row">
            <div className="mail-view-tabs" role="tablist" aria-label="Email view format">
              <button
                type="button"
                role="tab"
                aria-selected={viewMode === "text"}
                className={`mail-tab-btn ${viewMode === "text" ? "mail-tab-active" : ""}`}
                onClick={() => setViewMode("text")}
              >
                <FileText size={13} aria-hidden="true" /> Plain Text
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={viewMode === "html"}
                className={`mail-tab-btn ${viewMode === "html" ? "mail-tab-active" : ""}`}
                onClick={() => setViewMode("html")}
                disabled={!hasHtml}
                title={hasHtml ? "View sanitized HTML in isolated sandbox" : "No HTML version provided by sender"}
              >
                <Eye size={13} aria-hidden="true" /> Safe HTML
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={viewMode === "raw"}
                className={`mail-tab-btn ${viewMode === "raw" ? "mail-tab-active" : ""}`}
                onClick={() => setViewMode("raw")}
              >
                <Code size={13} aria-hidden="true" /> Raw
              </button>
            </div>

            <div className="mail-action-buttons">
              <button
                type="button"
                className={`mail-tool-btn ${showSafety ? "mail-tool-btn-active" : ""}`}
                onClick={() => setShowSafety((prev) => !prev)}
                aria-expanded={showSafety}
              >
                {safety.riskLevel === "high" ? (
                  <ShieldAlert size={13} aria-hidden="true" />
                ) : safety.riskLevel === "medium" ? (
                  <AlertTriangle size={13} aria-hidden="true" />
                ) : (
                  <ShieldCheck size={13} aria-hidden="true" />
                )}
                <span>Safety ({safety.findings.length})</span>
              </button>

              <button
                type="button"
                className="mail-tool-btn"
                onClick={() => downloadEmailFile(msg, "txt")}
                title="Download as plain text (.txt)"
              >
                <Download size={13} aria-hidden="true" /> .txt
              </button>
              <button
                type="button"
                className="mail-tool-btn"
                onClick={() => downloadEmailFile(msg, "eml")}
                title="Download as RFC 5322 email (.eml)"
              >
                <Download size={13} aria-hidden="true" /> .eml
              </button>
            </div>
          </div>

          {/* Phishing & Email Safety Analyzer Panel */}
          {showSafety && (
            <div className={`safety-analyzer-panel ${riskBadgeClass}-panel`}>
              <div className="safety-panel-header">
                <strong>Phishing &amp; Email Safety Analyzer</strong>
                <span>
                  Risk Score: {safety.score}/100 &bull; Trackers Blocked: {safety.blockedTrackers}
                </span>
              </div>

              {safety.findings.length === 0 ? (
                <p className="safety-clean-note">
                  No obvious spoofing, suspicious links, or urgency triggers were detected in this message.
                </p>
              ) : (
                <ul className="safety-findings-list">
                  {safety.findings.map((item, idx) => (
                    <li key={idx} className={`safety-finding-item severity-${item.severity}`}>
                      <strong>{item.label}:</strong> {item.detail}
                    </li>
                  ))}
                </ul>
              )}

              {safety.links.length > 0 && (
                <div className="safety-links-box">
                  <strong>Destination Domains ({safety.links.length}):</strong>
                  <ul>
                    {safety.links.slice(0, 6).map((lnk, i) => (
                      <li key={i}>
                        <code>{lnk.domain || "unknown"}</code>
                        {lnk.isHttp && <span className="link-flag">http://</span>}
                        {lnk.isShortener && <span className="link-flag">shortener</span>}
                        {lnk.isIp && <span className="link-flag link-flag-danger">IP URL</span>}
                        {lnk.textMismatch && <span className="link-flag link-flag-danger">mismatch</span>}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}

          {/* Message Body by Active View Mode */}
          {viewMode === "text" && (
            <div className="mail-body-content">
              {msg.body || <span className="no-content-italic">This email contains no text body.</span>}
            </div>
          )}

          {viewMode === "html" && hasHtml && (
            <div className="mail-html-sandbox-wrap">
              <div className="mail-privacy-banner">
                <ShieldCheck size={14} aria-hidden="true" />
                <span>
                  Rendered in an isolated sandbox with scripts disabled and{" "}
                  {safety.blockedTrackers > 0
                    ? `${safety.blockedTrackers} tracking resource(s) blocked.`
                    : "remote tracking resources blocked."}
                </span>
              </div>
              <iframe
                title={`Sanitized HTML content for ${msg.subject || "email"}`}
                sandbox=""
                referrerPolicy="no-referrer"
                className="mail-html-iframe"
                srcDoc={buildSafeIframeDoc(msg.htmlBody)}
              />
            </div>
          )}

          {viewMode === "raw" && (
            <pre className="mail-raw-pre">
              <code>{rawContent}</code>
            </pre>
          )}
        </div>
      )}
    </div>
  );
}
