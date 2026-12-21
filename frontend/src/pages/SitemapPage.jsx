import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import { blogPosts } from "../data/blogPosts";
import { pagesContent } from "../data/pagesContent";
import { applyPageSeo } from "../utils/seo";
import { Compass, BookOpen, FileText, ShieldCheck, ChevronRight } from "lucide-react";

export default function SitemapPage() {
  useEffect(() => {
    return applyPageSeo({
      title: "HTML Sitemap | GetTempMail",
      description:
        "Browse the HTML sitemap for GetTempMail (gettempmail.in) to access our temporary email tool, guides, legal pages, and blog articles.",
      path: "/sitemap"
    });
  }, []);

  return (
    <main className="dashboard-layout">
      <nav className="breadcrumb-nav" aria-label="Breadcrumb">
        <Link to="/">Home</Link>
        <ChevronRight size={12} className="breadcrumb-sep" aria-hidden="true" />
        <span aria-current="page">Sitemap</span>
      </nav>

      <section className="card-container premium-email-card">
        <span className="logo-badge" style={{ marginBottom: "12px", display: "inline-block" }}>
          Directory Map
        </span>
        <h1 className="page-hero-title">
          Visual <span className="text-highlight">HTML Sitemap</span>
        </h1>
        <p className="page-hero-subtitle">
          Quickly navigate all public informational pages, privacy resources, and blog articles on
          GetTempMail.
        </p>
      </section>

      <div className="dashboard-grid">
        <div className="dashboard-main">
          <div className="card-container">
            <h2 className="card-title-inline" style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "15px" }}>
              <Compass className="text-highlight-icon" size={20} aria-hidden="true" /> Core Pages
            </h2>
            <div className="sitemap-links-grid">
              <Link to="/" className="sitemap-link-item"><ChevronRight size={14} aria-hidden="true" /> Home &amp; Email Generator</Link>
              <Link to="/how-it-works" className="sitemap-link-item"><ChevronRight size={14} aria-hidden="true" /> How It Works</Link>
              <Link to="/blog" className="sitemap-link-item"><ChevronRight size={14} aria-hidden="true" /> Privacy &amp; Security Blog</Link>
              <Link to="/about" className="sitemap-link-item"><ChevronRight size={14} aria-hidden="true" /> About Us</Link>
              <Link to="/faq" className="sitemap-link-item"><ChevronRight size={14} aria-hidden="true" /> Frequently Asked Questions</Link>
              <Link to="/contact" className="sitemap-link-item"><ChevronRight size={14} aria-hidden="true" /> Contact Us</Link>
              <Link to="/api-docs" className="sitemap-link-item"><ChevronRight size={14} aria-hidden="true" /> Developer API Docs</Link>
            </div>
          </div>

          <div className="card-container">
            <h2 className="card-title-inline" style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "15px" }}>
              <FileText className="text-highlight-icon" size={20} aria-hidden="true" /> Guides &amp; Legal Policies
            </h2>
            <div className="two-col-card-grid">
              {Object.keys(pagesContent).map((slug) => (
                <div key={slug} className="sitemap-resource-item">
                  <Link to={`/${slug}`} className="sitemap-resource-title">
                    {pagesContent[slug].title.split(" — ")[0]}
                  </Link>
                  <span className="sitemap-resource-sub">{pagesContent[slug].subtitle}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="card-container">
            <h2 className="card-title-inline" style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "15px" }}>
              <BookOpen className="text-highlight-icon" size={20} aria-hidden="true" /> Blog Articles ({blogPosts.length})
            </h2>
            <div className="two-col-card-grid">
              {blogPosts.map((post, idx) => (
                <div key={post.slug} className="sitemap-blog-item">
                  <span className="sitemap-index-num">{String(idx + 1).padStart(2, "0")}.</span>
                  <div>
                    <Link to={`/blog/${post.slug}`} className="sitemap-resource-title">
                      {post.title}
                    </Link>
                    <span className="sitemap-resource-sub">{post.category}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <aside className="dashboard-sidebar">
          <div className="info-card">
            <h2 className="sidebar-title">
              <ShieldCheck size={18} className="text-highlight-icon" aria-hidden="true" />
              Index Policy
            </h2>
            <p className="privacy-note">
              Only public informational pages and articles are included in our XML and HTML sitemaps.
              Private inbox APIs and generated user messages are excluded from search indexing.
            </p>
          </div>
        </aside>
      </div>
    </main>
  );
}
