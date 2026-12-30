import React from "react";
import { Link } from "react-router-dom";
import { Mail, Scale, BookOpen, Compass } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const handleOpenConsent = () => {
    if (typeof window !== "undefined") {
      window.dispatchEvent(new CustomEvent("gettempmail:open-consent"));
    }
  };

  return (
    <footer className="main-footer">
      <div className="footer-content">
        <div className="footer-brand">
          <Link to="/" className="footer-brand-link" aria-label="GetTempMail Home">
            <div className="logo-icon-wrapper-footer">
              <Mail size={20} aria-hidden="true" />
            </div>
            <span className="footer-brand-name">GetTempMail</span>
          </Link>
          <p>
            A practical temporary email generator and privacy education resource designed to help
            you reduce spam, protect your primary inbox during one-time signups, and build safer
            email habits online.
          </p>
          <div className="footer-support-row">
            Operated by <strong>Main Dot</strong> (Surat, Gujarat, India) &bull; Support:{" "}
            <a href="mailto:support@maindot.tech" className="footer-support-link">
              support@maindot.tech
            </a>{" "}
            &bull;{" "}
            <Link to="/contact" className="footer-support-link">
              Contact Form
            </Link>
          </div>
        </div>

        <div className="footer-links-grid">
          <div className="footer-col">
            <h4>
              <Compass size={15} className="footer-col-icon" aria-hidden="true" />
              Quick Links
            </h4>
            <ul>
              <li><Link to="/">Home</Link></li>
              <li><Link to="/how-it-works">How It Works</Link></li>
              <li><Link to="/blog">Blog</Link></li>
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/faq">FAQ</Link></li>
              <li><Link to="/contact">Contact Us</Link></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>
              <BookOpen size={15} className="footer-col-icon" aria-hidden="true" />
              Useful Resources
            </h4>
            <ul>
              <li><Link to="/privacy-guide">Privacy Guide</Link></li>
              <li><Link to="/email-security-guide">Email Security Guide</Link></li>
              <li><Link to="/use-cases">Common Use Cases</Link></li>
              <li><Link to="/features">Platform Features</Link></li>
              <li><Link to="/api-docs">Developer API Docs</Link></li>
              <li><Link to="/sitemap">HTML Sitemap</Link></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>
              <Scale size={15} className="footer-col-icon" aria-hidden="true" />
              Legal &amp; Compliance
            </h4>
            <ul>
              <li><Link to="/privacy-policy">Privacy Policy</Link></li>
              <li><Link to="/terms-and-conditions">Terms &amp; Conditions</Link></li>
              <li><Link to="/cookie-policy">Cookie Policy</Link></li>
              <li><Link to="/disclaimer">Disclaimer</Link></li>
              <li>
                <button
                  type="button"
                  onClick={handleOpenConsent}
                  className="footer-link-button"
                >
                  Cookie Preferences
                </button>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; {currentYear} GetTempMail (gettempmail.in). All rights reserved.</p>
        <div className="footer-badges">
          <span className="badge-item">HTTPS Encrypted</span>
          <span className="badge-item">Disposable Inbox Utility</span>
        </div>
      </div>
    </footer>
  );
}
