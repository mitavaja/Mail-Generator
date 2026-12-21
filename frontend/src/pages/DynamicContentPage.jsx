import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { pagesContent } from "../data/pagesContent";
import { applyPageSeo } from "../utils/seo";
import {
  ShieldCheck,
  ChevronRight,
  Send,
  CheckCircle,
  BookOpen,
  AlertTriangle
} from "lucide-react";
import API from "../services/api";

export default function DynamicContentPage({ pageKey: propPageKey, canonicalPath }) {
  const { pageKey: routePageKey } = useParams();
  const pageKey = propPageKey || routePageKey;
  const page = pagesContent[pageKey];
  const resolvedPath = canonicalPath || `/${pageKey}`;

  const [formSubmitted, setFormSubmitted] = useState(false);
  const [submitNotice, setSubmitNotice] = useState("");
  const [deliveredByEmail, setDeliveredByEmail] = useState(true);
  const [contactData, setContactData] = useState({ name: "", email: "", subject: "", message: "" });
  const [isSending, setIsSending] = useState(false);
  const [formError, setFormError] = useState("");

  useEffect(() => {
    if (!page) return undefined;

    const shortTitle = page.title.split(" — ")[0];
    return applyPageSeo({
      title: page.metaTitle,
      description: page.metaDescription,
      path: resolvedPath,
      schemaId: "dynamic-page-schema",
      schema: {
        "@context": "https://schema.org",
        "@type": "WebPage",
        name: page.title,
        description: page.metaDescription,
        url: `https://gettempmail.in${resolvedPath}`,
        breadcrumb: {
          "@type": "BreadcrumbList",
          itemListElement: [
            {
              "@type": "ListItem",
              position: 1,
              name: "Home",
              item: "https://gettempmail.in/"
            },
            {
              "@type": "ListItem",
              position: 2,
              name: shortTitle,
              item: `https://gettempmail.in${resolvedPath}`
            }
          ]
        }
      }
    });
  }, [page, resolvedPath]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setContactData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    setFormError("");
    if (contactData.name.trim() && contactData.email.trim() && contactData.message.trim()) {
      setIsSending(true);
      try {
        const res = await API.post("/contact", contactData);
        setDeliveredByEmail(res.data?.deliveredByEmail !== false);
        setSubmitNotice(
          res.data?.message ||
            "Thank you for reaching out. Your inquiry has been received."
        );
        setFormSubmitted(true);
        setContactData({ name: "", email: "", subject: "", message: "" });
      } catch (err) {
        setFormError(
          err?.response?.data?.error ||
            "Unable to send your message right now. Please try again shortly."
        );
      } finally {
        setIsSending(false);
      }
    }
  };

  if (!page) {
    return (
      <main className="dashboard-layout">
        <div className="card-container empty-state-premium" style={{ margin: "40px auto", maxWidth: "600px", padding: "60px 20px" }}>
          <div className="empty-state-icon-decor">
            <BookOpen className="empty-icon-animated" size={36} aria-hidden="true" />
          </div>
          <h1>Page Not Found</h1>
          <p>We could not find the page you requested. It may have been moved or removed.</p>
          <Link to="/" className="btn-action-generate" style={{ marginTop: "12px", textDecoration: "none" }}>
            Return to Home
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="dashboard-layout">
      <nav className="breadcrumb-nav" aria-label="Breadcrumb">
        <Link to="/">Home</Link>
        <ChevronRight size={12} className="breadcrumb-sep" aria-hidden="true" />
        <span aria-current="page">{page.title.split(" — ")[0]}</span>
      </nav>

      <div className="dashboard-grid">
        <div className="dashboard-main">
          <article className="card-container blog-full-post">
            <div className="page-meta-bar">
              <span className="blog-badge-category">{page.badge || "Information"}</span>
              <span className="meta-updated-text">
                Last Updated: <strong>{page.lastUpdated}</strong>
              </span>
            </div>

            <h1 className="article-title" style={{ marginBottom: "8px" }}>{page.title}</h1>
            <p className="card-subtitle" style={{ fontSize: "1.05rem", color: "var(--navy-700)", marginBottom: "24px" }}>
              {page.subtitle}
            </p>

            <hr className="content-divider" />

            <div className="article-body-content">
              {page.sections.map((section, idx) => {
                if (section.type === "h2") {
                  return (
                    <h2 key={idx} className="article-h2-heading">
                      {section.text}
                    </h2>
                  );
                }
                if (section.type === "h3") {
                  return (
                    <h3 key={idx} className="article-h3-heading">
                      {section.text}
                    </h3>
                  );
                }
                if (section.type === "p") {
                  return (
                    <p key={idx} className="article-p-paragraph">
                      {section.text}
                    </p>
                  );
                }
                return null;
              })}
            </div>

            {pageKey === "contact" && (
              <div style={{ marginTop: "32px" }}>
                <h2 className="article-h2-heading" style={{ marginBottom: "15px" }}>
                  Send a Message
                </h2>
                {formSubmitted ? (
                  <div className="card-container empty-state-premium" style={{ border: `2px solid ${deliveredByEmail ? "var(--success)" : "var(--warning)"}`, padding: "40px 20px" }}>
                    <div className="empty-state-icon-decor" style={{ backgroundColor: deliveredByEmail ? "var(--success-glow)" : "#FEF3C7" }}>
                      {deliveredByEmail ? (
                        <CheckCircle size={36} style={{ color: "var(--success)" }} aria-hidden="true" />
                      ) : (
                        <AlertTriangle size={36} style={{ color: "var(--warning)" }} aria-hidden="true" />
                      )}
                    </div>
                    <h3 style={{ color: deliveredByEmail ? "var(--success)" : "#92400E" }}>
                      {deliveredByEmail ? "Message Sent Successfully" : "Inquiry Saved (Email Forwarding Pending)"}
                    </h3>
                    <p>{submitNotice}</p>
                    <button
                      type="button"
                      className="btn-action-generate"
                      style={{ marginTop: "12px" }}
                      onClick={() => setFormSubmitted(false)}
                    >
                      Send Another Message
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleFormSubmit} className="card-container premium-composer-card" style={{ background: "var(--navy-100)", border: "1px solid var(--navy-200)" }}>
                    {formError && (
                      <div className="inline-error-banner" role="alert" style={{ marginBottom: "16px" }}>
                        {formError}
                      </div>
                    )}
                    <div className="composer-fields">
                      <div className="input-group-premium">
                        <label htmlFor="contact-name" className="input-label-premium">Full Name</label>
                        <input
                          id="contact-name"
                          type="text"
                          name="name"
                          value={contactData.name}
                          onChange={handleInputChange}
                          required
                          maxLength={100}
                          placeholder="Your name"
                          className="form-input-premium"
                          style={{ paddingLeft: "16px" }}
                        />
                      </div>
                      <div className="input-group-premium">
                        <label htmlFor="contact-email" className="input-label-premium">Email Address</label>
                        <input
                          id="contact-email"
                          type="email"
                          name="email"
                          value={contactData.email}
                          onChange={handleInputChange}
                          required
                          maxLength={150}
                          placeholder="you@example.com"
                          className="form-input-premium"
                          style={{ paddingLeft: "16px" }}
                        />
                      </div>
                      <div className="input-group-premium">
                        <label htmlFor="contact-subject" className="input-label-premium">Subject</label>
                        <input
                          id="contact-subject"
                          type="text"
                          name="subject"
                          value={contactData.subject}
                          onChange={handleInputChange}
                          maxLength={200}
                          placeholder="e.g. Support inquiry or feedback"
                          className="form-input-premium"
                          style={{ paddingLeft: "16px" }}
                        />
                      </div>
                      <div className="input-group-premium">
                        <label htmlFor="contact-message" className="input-label-premium">Message</label>
                        <textarea
                          id="contact-message"
                          name="message"
                          value={contactData.message}
                          onChange={handleInputChange}
                          required
                          maxLength={5000}
                          placeholder="Describe your question, feedback, or report..."
                          className="form-textarea-premium"
                          style={{ paddingLeft: "16px", minHeight: "150px" }}
                        />
                      </div>
                    </div>
                    <button type="submit" className="btn-composer-send" disabled={isSending}>
                      <Send size={18} aria-hidden="true" /> {isSending ? "Sending Message..." : "Send Message"}
                    </button>
                  </form>
                )}
              </div>
            )}
          </article>
        </div>

        <aside className="dashboard-sidebar">
          <div className="info-card">
            <h2 className="sidebar-title">
              <ShieldCheck size={18} className="text-highlight-icon" aria-hidden="true" />
              Service Summary
            </h2>
            <ul className="feature-list">
              <li>
                <span className="feature-marker">&#10003;</span>
                <div>
                  <strong>HTTPS Transport</strong>
                  <p>Browser traffic to gettempmail.in is served over encrypted HTTPS.</p>
                </div>
              </li>
              <li>
                <span className="feature-marker">&#10003;</span>
                <div>
                  <strong>24-Hour Scheduled Cleanup</strong>
                  <p>Stored addresses and messages are periodically purged after 24 hours.</p>
                </div>
              </li>
              <li>
                <span className="feature-marker">&#10003;</span>
                <div>
                  <strong>Session Access Token</strong>
                  <p>Generated inboxes require your browser session token to read messages.</p>
                </div>
              </li>
            </ul>
          </div>

          <div className="info-card info-card-compact" style={{ borderLeft: "4px solid var(--warning)" }}>
            <h4>
              <AlertTriangle size={16} style={{ color: "var(--warning)" }} aria-hidden="true" /> Reminder
            </h4>
            <p className="privacy-note">
              Disposable mailboxes are not password-protected. Never use them for banking, legal,
              or account-recovery emails.
            </p>
          </div>
        </aside>
      </div>
    </main>
  );
}
