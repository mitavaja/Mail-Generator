import React, { useState, useEffect } from "react";
import QRCode from "qrcode";
import { Copy, CheckCircle, RefreshCw, AtSign, ShieldAlert, QrCode, X } from "lucide-react";

export default function EmailBox({ email, generateEmail, isGenerating = false, error = "" }) {
  const [copied, setCopied] = useState(false);
  const [refreshCountdown, setRefreshCountdown] = useState(5);
  const [showQr, setShowQr] = useState(false);
  const [qrDataUrl, setQrDataUrl] = useState("");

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

  useEffect(() => {
    let active = true;
    if (!showQr || !email) {
      return undefined;
    }

    QRCode.toDataURL(email, {
      width: 200,
      margin: 2,
      color: {
        dark: "#0f172a",
        light: "#ffffff"
      }
    })
      .then((url) => {
        if (active) setQrDataUrl(url);
      })
      .catch(() => {
        if (active) setQrDataUrl("");
      });

    return () => {
      active = false;
    };
  }, [showQr, email]);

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
          <span className="email-input-hint">Tap address or Copy button</span>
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

        <button
          type="button"
          className={`btn-action-qr ${showQr ? "btn-qr-active" : ""}`}
          onClick={() => setShowQr((prev) => !prev)}
          disabled={!email}
          aria-expanded={showQr}
          title="Show QR code for this email address"
        >
          <QrCode size={18} aria-hidden="true" />
          <span className="btn-text">QR</span>
        </button>
      </div>

      {showQr && email && (
        <div className="qr-code-drawer" role="region" aria-label="Email Address QR Code">
          <div className="qr-code-card">
            {qrDataUrl ? (
              <img
                src={qrDataUrl}
                alt={`QR code for ${email}`}
                width={176}
                height={176}
                className="qr-code-img"
              />
            ) : (
              <div className="qr-code-loading">Generating QR...</div>
            )}
          </div>
          <div className="qr-code-info">
            <div className="qr-code-header">
              <strong>Scan on Mobile</strong>
              <button
                type="button"
                className="qr-close-btn"
                onClick={() => setShowQr(false)}
                aria-label="Close QR code"
              >
                <X size={16} aria-hidden="true" />
              </button>
            </div>
            <p>
              Scan this locally generated QR code with your phone camera to copy{" "}
              <code>{email}</code> without sending your address to any external QR service.
            </p>
          </div>
        </div>
      )}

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
