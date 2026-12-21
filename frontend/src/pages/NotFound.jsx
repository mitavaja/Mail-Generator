import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import { applyPageSeo } from "../utils/seo";
import { Compass, Home, BookOpen, HelpCircle, Mail } from "lucide-react";

export default function NotFound() {
  useEffect(() => {
    return applyPageSeo({
      title: "Page Not Found (404) | GetTempMail",
      description: "The requested page could not be found on GetTempMail.",
      path: "/404",
      robots: "noindex, nofollow"
    });
  }, []);

  return (
    <main className="dashboard-layout">
      <section className="card-container not-found-card">
        <span className="logo-badge">Error 404</span>
        <h1 className="not-found-title">Page Not Found</h1>
        <p className="not-found-copy">
          The page you tried to open does not exist or may have moved. Use one of the verified
          links below to continue exploring GetTempMail.
        </p>

        <div className="not-found-actions">
          <Link to="/" className="btn-action-copy btn-copy-default">
            <Home size={16} aria-hidden="true" />
            <span>Back to Generator</span>
          </Link>
          <Link to="/blog" className="btn-action-generate">
            <BookOpen size={16} aria-hidden="true" />
            <span>Read the Blog</span>
          </Link>
          <Link to="/faq" className="btn-action-generate">
            <HelpCircle size={16} aria-hidden="true" />
            <span>View FAQ</span>
          </Link>
          <Link to="/contact" className="btn-action-generate">
            <Mail size={16} aria-hidden="true" />
            <span>Contact Us</span>
          </Link>
        </div>

        <div className="not-found-footer-note">
          <Compass size={15} aria-hidden="true" />
          <Link to="/sitemap">Browse the full HTML Sitemap</Link>
        </div>
      </section>
    </main>
  );
}
