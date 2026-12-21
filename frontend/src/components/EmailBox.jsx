import React, { useState, useEffect } from "react";
import { Copy, CheckCircle, RefreshCw, AtSign, ShieldAlert } from "lucide-react";

export default function EmailBox({ email, generateEmail, isGenerating = false, error = "" }) {
  const [copied, setCopied] = useState(false);
  const [refreshCountdown, setRefreshCountdown] = useState(5);

  const handleCopy = async () => {
    if (!email) return;

    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(email);
      } else {
        const tempInput = document.createElement("textarea");
        tempInput.value = email;
        tempInput.setAttribute("readonly", "");
        tempInput.style.position = "absolute";
        tempInput.style.left = "-9999px";
        document.body.appendChild(tempInput);
        tempInput.select();
        document.execCommand("copy");
        document.body.removeChild(tempInput);
      }
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  useEffect(() => {
    const timer = setInterval(() => {
      if (typeof document !== "undefined" && document.hidden) return;
      setRefreshCountdown((prev) => (prev <= 1 ? 5 : prev - 1));
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const handleGenerateClick = () => {
    generateEmail();
  };

  return (
    <div className="card-container premium-email-card">
      <div className="card-header-flex">
        <div className="header-title-wrapper">
          <div className="title-icon-pill">
            <AtSign size={20} className="text-highlight-icon" aria-hidden="true" />
          </div>
          <div>
            <h2 className="card-title-inline">Your Temporary Email Address</h2>
            <p className="card-subtitle">Copy this disposable address to receive verification emails and OTPs</p>
          </div>
        </div>
        <div className="live-status-pill" aria-live="polite">
          <span className="live-pulse" aria-hidden="true"></span>
          <span className="live-pill-text">Auto-check in {refreshCountdown}s</span>
        </div>
      </div>

      <div className="email-display-row">
        <div className="email-input-wrapper">
          <label htmlFor="temp-email-address-input" className="sr-only">
            Generated temporary email address
          </label>
          <input
            id="temp-email-address-input"
            className="email-display-input-premium"
            value={email || (isGenerating ? "Generating email..." : "Click Generate New Address")}
            readOnly
            onClick={handleCopy}
            title="Click to copy email address"
          />
          <span className="email-input-hint">Click address or Copy button</span>
        </div>

        <button
          type="button"
          className={`btn-action-copy ${copied ? "btn-copy-success" : "btn-copy-default"}`}
          onClick={handleCopy}
          disabled={!email}
        >
          {copied ? <CheckCircle size={18} aria-hidden="true" /> : <Copy size={18} aria-hidden="true" />}
          <span className="btn-text">{copied ? "Copied!" : "Copy"}</span>
        </button>
      </div>

      {error && (
        <p className="inline-error-banner" role="alert">
          {error}
        </p>
      )}

      <div className="card-actions-row">
        <button
          type="button"
          className="btn-action-generate"
          onClick={handleGenerateClick}
          disabled={isGenerating}
        >
          <RefreshCw size={18} className={isGenerating ? "spin-animation" : ""} aria-hidden="true" />
          {isGenerating ? "Generating..." : "Generate New Address"}
        </button>

        <div className="security-notice-inline">
          <ShieldAlert size={14} aria-hidden="true" />
          <span>Temporary inbox (auto-purged after 24 hrs); avoid sensitive accounts</span>
        </div>
      </div>
    </div>
  );
}
