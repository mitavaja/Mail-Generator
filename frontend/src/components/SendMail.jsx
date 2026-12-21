import React from "react";
import { ShieldCheck, Info, CheckCircle, AlertTriangle } from "lucide-react";

export default function SendMail({ fromEmail }) {
  return (
    <div className="card-container premium-composer-card">
      <div className="card-header-flex mb-4">
        <div className="header-title-wrapper">
          <div className="title-icon-pill">
            <ShieldCheck size={18} className="text-highlight-icon" aria-hidden="true" />
          </div>
          <div>
            <h3 className="card-title-inline">Receive-Only Disposable Inbox</h3>
            <p className="card-subtitle">Protected against spam relaying and sender spoofing</p>
          </div>
        </div>
      </div>

      <div className="soft-blue-card" style={{ marginBottom: "14px" }}>
        <h4 style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "6px", fontSize: "0.96rem" }}>
          <Info size={16} className="text-highlight-icon" aria-hidden="true" />
          How to Test Your Inbox
        </h4>
        <p>
          Copy <strong>{fromEmail || "your generated address"}</strong> above and paste it into any
          newsletter, trial signup, or verification form. Incoming messages are checked every 5
          seconds and sanitized into safe plain text.
        </p>
      </div>

      <ul className="feature-list" style={{ gap: "10px" }}>
        <li>
          <CheckCircle size={16} style={{ color: "var(--success)", flexShrink: 0, marginTop: "2px" }} aria-hidden="true" />
          <div>
            <strong>Public Outbound Relaying Disabled</strong>
            <p>
              Anonymous outbound sending is intentionally disabled so this utility cannot be abused
              for spam or unsolicited mail.
            </p>
          </div>
        </li>
        <li>
          <AlertTriangle size={16} style={{ color: "var(--warning)", flexShrink: 0, marginTop: "2px" }} aria-hidden="true" />
          <div>
            <strong>Session-Scoped Access</strong>
            <p>
              Your browser session stores an access token for this mailbox, and locally cached
              records expire automatically after 24 hours.
            </p>
          </div>
        </li>
      </ul>
    </div>
  );
}
