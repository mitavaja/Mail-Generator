import React, { useState } from "react";
import API from "../services/api";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { Send, User, Type, MessageSquare, AtSign } from "lucide-react";

const toastBaseStyle = {
  background: "#0b132b",
  color: "#ffffff",
  boxShadow: "0 10px 25px -5px rgba(10, 25, 47, 0.2)",
  borderRadius: "8px",
  fontFamily: "Inter, sans-serif"
};

export default function SendMail({ fromEmail }) {
  const [form, setForm] = useState({
    to: "",
    subject: "",
    body: ""
  });
  const [isSending, setIsSending] = useState(false);

  const handleSend = async (e) => {
    e.preventDefault();
    if (!form.to.trim()) {
      toast.warn("Recipient email is required", {
        position: "top-right",
        style: { ...toastBaseStyle, borderLeft: "5px solid #f59e0b" }
      });
      return;
    }

    setIsSending(true);
    try {
      await API.post("/messages/send", { ...form, from: fromEmail });

      toast.success("Email sent successfully", {
        position: "top-right",
        autoClose: 3000,
        style: { ...toastBaseStyle, borderLeft: "5px solid #10b981" }
      });

      setForm({ to: "", subject: "", body: "" });
    } catch (err) {
      const errorMsg = err?.response?.data?.error || "Failed to send mail";
      toast.error(errorMsg, {
        position: "top-right",
        style: { ...toastBaseStyle, borderLeft: "5px solid #ef4444" }
      });
    } finally {
      setIsSending(false);
    }
  };

  return (
    <form className="card-container premium-composer-card" onSubmit={handleSend}>
      <div className="card-header-flex mb-4">
        <div className="header-title-wrapper">
          <div className="title-icon-pill">
            <Send size={18} className="text-highlight-icon" aria-hidden="true" />
          </div>
          <div>
            <h3 className="card-title-inline">Compose &amp; Send</h3>
            <p className="card-subtitle">Send a test email using your current temporary address</p>
          </div>
        </div>
      </div>

      <div className="composer-fields">
        <div className="input-group-premium">
          <label htmlFor="compose-from" className="input-label-premium">
            Sender Address (Your Temp Email)
          </label>
          <div className="input-icon-wrapper-premium">
            <AtSign className="input-icon-premium" size={18} aria-hidden="true" />
            <input
              id="compose-from"
              type="email"
              value={fromEmail || "Generating email..."}
              readOnly
              className="form-input-premium"
              style={{ opacity: 0.85, cursor: "not-allowed" }}
            />
          </div>
        </div>

        <div className="input-group-premium">
          <label htmlFor="compose-to" className="input-label-premium">
            Recipient Address
          </label>
          <div className="input-icon-wrapper-premium">
            <User className="input-icon-premium" size={18} aria-hidden="true" />
            <input
              id="compose-to"
              type="email"
              placeholder="e.g. user@example.com"
              value={form.to}
              onChange={(e) => setForm({ ...form, to: e.target.value })}
              className="form-input-premium"
            />
          </div>
        </div>

        <div className="input-group-premium">
          <label htmlFor="compose-subject" className="input-label-premium">
            Subject Line
          </label>
          <div className="input-icon-wrapper-premium">
            <Type className="input-icon-premium" size={18} aria-hidden="true" />
            <input
              id="compose-subject"
              type="text"
              placeholder="Enter subject"
              value={form.subject}
              onChange={(e) => setForm({ ...form, subject: e.target.value })}
              className="form-input-premium"
            />
          </div>
        </div>

        <div className="input-group-premium">
          <label htmlFor="compose-body" className="input-label-premium">
            Message Body
          </label>
          <div className="input-icon-wrapper-premium align-start">
            <MessageSquare className="input-icon-premium mt-3" size={18} aria-hidden="true" />
            <textarea
              id="compose-body"
              placeholder="Type your message here..."
              value={form.body}
              onChange={(e) => setForm({ ...form, body: e.target.value })}
              className="form-textarea-premium"
            />
          </div>
        </div>
      </div>

      <button
        type="submit"
        className="btn-composer-send"
        disabled={isSending}
      >
        <Send size={18} aria-hidden="true" />
        <span>{isSending ? "Sending Message..." : "Send Message"}</span>
      </button>

      <ToastContainer toastStyle={{ borderRadius: "10px" }} />
    </form>
  );
}
