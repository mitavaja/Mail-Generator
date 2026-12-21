import React, { useState } from "react";
import { ChevronDown, ChevronUp, Clock, MailOpen, Mail } from "lucide-react";

function formatTime(dateStr) {
  if (!dateStr) return "Just now";
  const d = new Date(dateStr);
  if (Number.isNaN(d.getTime())) return "Just now";
  return d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

export default function MailItem({ msg }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div
      className={`mail-item-premium ${isOpen ? "mail-item-expanded" : "mail-item-collapsed"}`}
    >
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

      {isOpen && (
        <div className="mail-item-body-wrapper">
          <div className="mail-body-divider"></div>
          <div className="mail-body-content">
            {msg.body || <span className="no-content-italic">This email contains no text body.</span>}
          </div>
        </div>
      )}
    </div>
  );
}
