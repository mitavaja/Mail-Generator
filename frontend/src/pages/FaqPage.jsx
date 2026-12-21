import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  HelpCircle,
  ChevronDown,
  ChevronUp,
  ChevronRight,
  ShieldCheck,
  Mail,
  Key,
  Clock,
  AlertTriangle,
  Send
} from "lucide-react";
import { applyPageSeo } from "../utils/seo";

const faqs = [
  {
    q: "What is a temporary email address?",
    icon: Mail,
    a: "A temporary email address is a short-lived mailbox generated without signing up for a permanent account. You can use it to receive one-time confirmation links or verification codes while keeping your personal inbox separate from promotional mailing lists."
  },
  {
    q: "How long do temporary email addresses and messages stay available?",
    icon: Clock,
    a: "GetTempMail schedules automated cleanup in our MongoDB database for addresses and messages older than 24 hours. Addresses routed through third-party domains (such as 1secmail) are also governed by that upstream provider's retention rules. Because deleted messages cannot be restored, save any important information elsewhere immediately."
  },
  {
    q: "Is temporary email safe to use?",
    icon: ShieldCheck,
    a: "It is helpful for reducing spam and separating low-trust signups from your main email. However, temporary mailboxes are unauthenticated—anyone who knows or guesses the exact address could check it—so never use them for banking, healthcare, government portals, or confidential files."
  },
  {
    q: "Can I receive verification codes and OTP emails?",
    icon: Key,
    a: "Yes, for websites that allow disposable domains. Keep the Home tab open after pasting your generated address; the Incoming Messages panel checks every 5 seconds automatically and includes a manual Refresh button."
  },
  {
    q: "Can I send emails from GetTempMail?",
    icon: Send,
    a: "Yes. The Compose & Send panel lets you send outbound test messages from your generated address via our configured SMTP relay. Outbound sending is rate-limited and strictly for legitimate testing—not bulk mail or spam."
  },
  {
    q: "Do I need to register or pay to use GetTempMail?",
    icon: HelpCircle,
    a: "No account or payment is required. GetTempMail is free to use and supported by advertising (such as Google AdSense) in line with our Privacy Policy and Cookie Policy."
  }
];

export default function FaqPage() {
  const [activeFaq, setActiveFaq] = useState(0);

  useEffect(() => {
    return applyPageSeo({
      title: "Frequently Asked Questions (FAQ) | GetTempMail",
      description:
        "Find honest answers about GetTempMail: how temporary email works, 24-hour database cleanup, receiving OTP codes, limitations, and safe usage.",
      path: "/faq",
      schemaId: "faq-page-schema",
      schema: {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: faqs.map((faq) => ({
          "@type": "Question",
          name: faq.q,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.a
          }
        }))
      }
    });
  }, []);

  const toggleFaq = (index) => {
    setActiveFaq((prev) => (prev === index ? null : index));
  };

  return (
    <main className="dashboard-layout">
      <nav className="breadcrumb-nav" aria-label="Breadcrumb">
        <Link to="/">Home</Link>
        <ChevronRight size={12} className="breadcrumb-sep" aria-hidden="true" />
        <span aria-current="page">FAQ</span>
      </nav>

      <section className="blog-hero-section card-container premium-email-card">
        <span className="logo-badge" style={{ marginBottom: "12px", display: "inline-block" }}>
          Support Center
        </span>
        <h1 className="page-hero-title">
          Frequently Asked <span className="text-highlight">Questions</span>
        </h1>
        <p className="page-hero-subtitle">
          Clear answers on how GetTempMail works, what gets stored, how long messages last, and when
          to use a permanent email account instead.
        </p>
      </section>

      <div className="dashboard-grid">
        <div className="dashboard-main">
          <div className="card-container">
            <div className="accordion-list">
              {faqs.map((faq, index) => {
                const isOpen = activeFaq === index;
                const IconComponent = faq.icon;
                return (
                  <div
                    key={faq.q}
                    className={`accordion-item ${isOpen ? "accordion-item-open" : ""}`}
                  >
                    <button
                      type="button"
                      className="accordion-q-row accordion-trigger-btn"
                      onClick={() => toggleFaq(index)}
                      aria-expanded={isOpen}
                    >
                      <span className="faq-title-with-icon">
                        <span className="title-icon-pill" style={{ padding: "6px" }}>
                          <IconComponent size={18} className="text-highlight-icon" aria-hidden="true" />
                        </span>
                        <span className="accordion-question">{faq.q}</span>
                      </span>
                      <span className="accordion-chevron" aria-hidden="true">
                        {isOpen ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                      </span>
                    </button>

                    {isOpen && (
                      <div className="accordion-a-row">
                        <p>{faq.a}</p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <aside className="dashboard-sidebar">
          <div className="info-card info-card-compact" style={{ borderLeft: "4px solid var(--warning)" }}>
            <h4>
              <AlertTriangle size={16} style={{ color: "var(--warning)" }} aria-hidden="true" /> Safety Reminder
            </h4>
            <p className="privacy-note">
              Temporary mailboxes expire automatically. Never register financial, government, or
              long-term recovery accounts with a disposable email address.
            </p>
          </div>

          <div className="info-card">
            <h2 className="sidebar-title">Helpful Links</h2>
            <ul className="sidebar-link-list">
              <li><Link to="/">Open Email Generator</Link></li>
              <li><Link to="/how-it-works">How It Works</Link></li>
              <li><Link to="/privacy-policy">Privacy Policy</Link></li>
              <li><Link to="/contact">Contact Support</Link></li>
            </ul>
          </div>
        </aside>
      </div>
    </main>
  );
}
