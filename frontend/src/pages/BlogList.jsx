import React, { useState, useEffect, useMemo } from "react";
import { Link } from "react-router-dom";
import { blogPosts } from "../data/blogPosts";
import { applyPageSeo } from "../utils/seo";
import { Calendar, Clock, BookOpen, ArrowRight, Search, ChevronRight } from "lucide-react";

export default function BlogList() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  useEffect(() => {
    return applyPageSeo({
      title: "Email Privacy & Security Blog | GetTempMail",
      description:
        "Read practical, human-reviewed guides on temporary email, spam prevention, phishing awareness, and protecting your personal inbox.",
      path: "/blog",
      schemaId: "blog-list-schema",
      schema: {
        "@context": "https://schema.org",
        "@type": "Blog",
        name: "GetTempMail Privacy & Security Blog",
        url: "https://gettempmail.in/blog",
        blogPost: blogPosts.map((post) => ({
          "@type": "BlogPosting",
          headline: post.title,
          url: `https://gettempmail.in/blog/${post.slug}`,
          datePublished: post.publishedIso,
          dateModified: post.updatedIso
        }))
      }
    });
  }, []);

  const categories = useMemo(
    () => ["All", ...new Set(blogPosts.map((post) => post.category))],
    []
  );

  const filteredPosts = blogPosts.filter((post) => {
    const matchesCategory = selectedCategory === "All" || post.category === selectedCategory;
    const q = searchQuery.trim().toLowerCase();
    const matchesSearch =
      !q ||
      post.title.toLowerCase().includes(q) ||
      post.summary.toLowerCase().includes(q) ||
      post.category.toLowerCase().includes(q);
    return matchesCategory && matchesSearch;
  });

  return (
    <main className="dashboard-layout">
      <nav className="breadcrumb-nav" aria-label="Breadcrumb">
        <Link to="/">Home</Link>
        <ChevronRight size={12} className="breadcrumb-sep" aria-hidden="true" />
        <span aria-current="page">Blog</span>
      </nav>

      <section className="blog-hero-section card-container premium-email-card">
        <span className="logo-badge" style={{ marginBottom: "12px", display: "inline-block" }}>
          Knowledge Hub
        </span>
        <h1 className="page-hero-title">
          Email Privacy &amp; <span className="text-highlight">Security Blog</span>
        </h1>
        <p className="page-hero-subtitle" style={{ marginBottom: "20px" }}>
          Practical, human-readable articles on disposable email workflows, reducing marketing spam,
          recognizing phishing attempts, and protecting your primary inbox.
        </p>

        <div className="blog-filter-toolbar">
          <div className="search-bar-wrapper">
            <Search className="search-icon" size={18} aria-hidden="true" />
            <label htmlFor="blog-search-input" className="sr-only">
              Search articles
            </label>
            <input
              id="blog-search-input"
              type="text"
              placeholder="Search articles or topics..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="search-input"
            />
          </div>

          <div className="category-pills-row" role="group" aria-label="Filter articles by category">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                className={`category-filter-pill ${
                  selectedCategory === cat ? "category-filter-pill-active" : ""
                }`}
                onClick={() => setSelectedCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="blog-grid-layout" aria-label="Blog articles">
        {filteredPosts.length > 0 ? (
          <div className="blog-posts-grid">
            {filteredPosts.map((post) => (
              <article key={post.slug} className="card-container blog-card-item">
                <Link to={`/blog/${post.slug}`} className="blog-card-thumb-link">
                  <img
                    src={post.featuredImage}
                    alt={post.featuredAlt}
                    width={800}
                    height={420}
                    loading="lazy"
                    className="blog-card-thumb-img"
                  />
                </Link>

                <div className="blog-card-body-wrap">
                  <div className="blog-card-meta">
                    <span className="blog-badge-category">{post.category}</span>
                    <div className="blog-meta-details">
                      <span className="meta-text-item">
                        <Calendar size={13} style={{ marginRight: "4px" }} aria-hidden="true" />
                        {post.date}
                      </span>
                      <span className="meta-text-item">
                        <Clock size={13} style={{ marginRight: "4px" }} aria-hidden="true" />
                        {post.readTime}
                      </span>
                    </div>
                  </div>

                  <h2 className="blog-card-title">
                    <Link to={`/blog/${post.slug}`} style={{ color: "inherit" }}>
                      {post.title}
                    </Link>
                  </h2>

                  <p className="blog-card-summary">{post.summary}</p>

                  <div className="blog-card-footer">
                    <span className="author-text">{post.author}</span>
                    <Link to={`/blog/${post.slug}`} className="read-more-link">
                      Read Article <ArrowRight size={14} style={{ marginLeft: "4px" }} aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="card-container empty-state-premium" style={{ width: "100%", padding: "60px 20px" }}>
            <div className="empty-state-icon-decor">
              <BookOpen className="empty-icon-animated" size={36} aria-hidden="true" />
            </div>
            <h2>No Matching Articles</h2>
            <p>
              No guides matched "{searchQuery}". Try clearing the search or choosing another category.
            </p>
            <button
              type="button"
              className="btn-action-generate"
              style={{ marginTop: "12px" }}
              onClick={() => {
                setSearchQuery("");
                setSelectedCategory("All");
              }}
            >
              Reset Filters
            </button>
          </div>
        )}
      </section>
    </main>
  );
}
