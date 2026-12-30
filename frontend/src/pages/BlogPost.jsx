import React, { useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { blogPosts } from "../data/blogPosts";
import { applyPageSeo } from "../utils/seo";
import {
  Calendar,
  Clock,
  ChevronLeft,
  ArrowRight,
  BookOpen,
  User,
  ChevronRight,
  Compass
} from "lucide-react";

export default function BlogPost() {
  const { slug } = useParams();
  const post = blogPosts.find((p) => p.slug === slug);

  useEffect(() => {
    if (!post) {
      return applyPageSeo({
        title: "Article Not Found | GetTempMail Blog",
        description: "The requested blog article could not be found.",
        path: `/blog/${slug || ""}`,
        robots: "noindex, nofollow"
      });
    }

    return applyPageSeo({
      title: post.metaTitle || `${post.title} | GetTempMail Blog`,
      description: post.metaDescription || post.summary,
      path: `/blog/${post.slug}`,
      ogType: "article",
      image: `https://gettempmail.in${post.featuredImage}`,
      schemaId: "blog-post-schema",
      schema: {
        "@context": "https://schema.org",
        "@type": "Article",
        headline: post.title,
        description: post.metaDescription || post.summary,
        image: `https://gettempmail.in${post.featuredImage}`,
        author: {
          "@type": "Person",
          name: post.author,
          jobTitle: "Backend Developer"
        },
        publisher: {
          "@type": "Organization",
          name: "Main Dot",
          url: "https://gettempmail.in",
          logo: {
            "@type": "ImageObject",
            url: "https://gettempmail.in/favicon.svg"
          }
        },
        datePublished: post.publishedIso,
        dateModified: post.updatedIso,
        mainEntityOfPage: `https://gettempmail.in/blog/${post.slug}`,
        breadcrumb: {
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: "https://gettempmail.in/" },
            { "@type": "ListItem", position: 2, name: "Blog", item: "https://gettempmail.in/blog" },
            {
              "@type": "ListItem",
              position: 3,
              name: post.title,
              item: `https://gettempmail.in/blog/${post.slug}`
            }
          ]
        }
      }
    });
  }, [post, slug]);

  if (!post) {
    return (
      <main className="dashboard-layout">
        <div className="card-container empty-state-premium" style={{ margin: "40px auto", maxWidth: "600px", padding: "60px 20px" }}>
          <div className="empty-state-icon-decor">
            <BookOpen className="empty-icon-animated" size={36} aria-hidden="true" />
          </div>
          <h1>Article Not Found</h1>
          <p>We could not find the article you are looking for. It may have been moved or renamed.</p>
          <Link to="/blog" className="btn-action-generate" style={{ marginTop: "12px", textDecoration: "none" }}>
            Return to Blog
          </Link>
        </div>
      </main>
    );
  }

  const relatedArticles = (post.relatedSlugs || [])
    .map((relSlug) => blogPosts.find((p) => p.slug === relSlug))
    .filter(Boolean);

  const recommendations =
    relatedArticles.length > 0
      ? relatedArticles
      : blogPosts.filter((p) => p.slug !== slug).slice(0, 3);

  return (
    <main className="dashboard-layout">
      <nav className="breadcrumb-nav" aria-label="Breadcrumb">
        <Link to="/">Home</Link>
        <ChevronRight size={12} className="breadcrumb-sep" aria-hidden="true" />
        <Link to="/blog">Blog</Link>
        <ChevronRight size={12} className="breadcrumb-sep" aria-hidden="true" />
        <span aria-current="page">{post.title}</span>
      </nav>

      <div style={{ marginBottom: "6px" }}>
        <Link to="/blog" className="back-link-btn" style={{ display: "inline-flex", alignItems: "center", gap: "6px" }}>
          <ChevronLeft size={16} aria-hidden="true" /> Back to All Articles
        </Link>
      </div>

      <div className="dashboard-grid">
        <div className="dashboard-main">
          <article className="card-container blog-full-post">
            <div className="blog-card-meta" style={{ marginBottom: "16px", flexWrap: "wrap", gap: "10px" }}>
              <span className="blog-badge-category">{post.category}</span>
              <div className="blog-meta-details" style={{ flexWrap: "wrap" }}>
                <span className="meta-text-item">
                  <Calendar size={13} style={{ marginRight: "4px" }} aria-hidden="true" />
                  Published: {post.date}
                </span>
                <span className="meta-text-item">
                  Updated: {post.updatedDate}
                </span>
                <span className="meta-text-item">
                  <Clock size={13} style={{ marginRight: "4px" }} aria-hidden="true" />
                  {post.readTime}
                </span>
              </div>
            </div>

            <h1 className="article-title">{post.title}</h1>

            <div className="article-author-info">
              <span>By <strong>{post.author}</strong></span>
              <span className="bullet-dot" aria-hidden="true">&bull;</span>
              <span>{post.authorRole || "Backend Developer, Main Dot"}</span>
            </div>

            <figure className="blog-featured-figure">
              <img
                src={post.featuredImage}
                alt={post.featuredAlt}
                width={800}
                height={420}
                className="blog-featured-img"
              />
            </figure>

            {/* Introduction */}
            <p className="article-intro-lead">{post.introduction}</p>

            {/* Structured H2 / H3 Sections */}
            <div className="article-body-content">
              {post.sections.map((section, index) => {
                if (section.type === "h2") {
                  return (
                    <h2 key={index} className="article-h2-heading">
                      {section.text}
                    </h2>
                  );
                }
                if (section.type === "h3") {
                  return (
                    <h3 key={index} className="article-h3-heading">
                      {section.text}
                    </h3>
                  );
                }
                if (section.type === "p") {
                  return (
                    <p key={index} className="article-p-paragraph">
                      {section.text}
                    </p>
                  );
                }
                if (section.type === "code") {
                  return (
                    <pre key={index} className="code-snippet-pre blog-code-block">
                      <code>{section.text}</code>
                    </pre>
                  );
                }
                if (section.type === "ul" && Array.isArray(section.items)) {
                  return (
                    <ul key={index} className="article-checklist">
                      {section.items.map((item, itemIdx) => (
                        <li key={itemIdx}>{item}</li>
                      ))}
                    </ul>
                  );
                }
                return null;
              })}

              {post.screenshotImage && (
                <figure className="blog-screenshot-figure">
                  <img
                    src={post.screenshotImage}
                    alt={post.screenshotAlt || post.title}
                    loading="lazy"
                    className="blog-screenshot-img"
                  />
                  {post.screenshotCaption && (
                    <figcaption className="blog-screenshot-caption">
                      {post.screenshotCaption}
                    </figcaption>
                  )}
                </figure>
              )}

              {/* Conclusion */}
              <h2 className="article-h2-heading">Conclusion</h2>
              <p className="article-p-paragraph">{post.conclusion}</p>
            </div>

            {post.references && post.references.length > 0 && (
              <div className="article-references-box">
                <h3>Verified References &amp; Standards</h3>
                <ul>
                  {post.references.map((ref) => (
                    <li key={ref.url}>
                      <a href={ref.url} target="_blank" rel="noopener noreferrer">
                        {ref.title}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Internal Links Box */}
            {post.internalLinks && post.internalLinks.length > 0 && (
              <div className="article-internal-links-box">
                <h3>
                  <Compass size={18} className="text-highlight-icon" aria-hidden="true" />
                  Next Steps &amp; Related Pages
                </h3>
                <ul>
                  {post.internalLinks.map((link) => (
                    <li key={link.to}>
                      <Link to={link.to}>{link.label}</Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Author Bio */}
            <div className="author-bio-card">
              <div className="author-avatar-circle">
                <User size={22} aria-hidden="true" />
              </div>
              <div>
                <h4>{post.author} &mdash; {post.authorRole || "Backend Developer, Main Dot"}</h4>
                <p>
                  Published on GetTempMail (gettempmail.in), operated by Main Dot in Surat, Gujarat,
                  India. Questions or technical corrections:{" "}
                  <a href="mailto:support@maindot.tech">support@maindot.tech</a>.
                </p>
              </div>
            </div>
          </article>
        </div>

        <aside className="dashboard-sidebar">
          <div className="info-card">
            <h2 className="sidebar-title">
              <BookOpen size={18} className="text-highlight-icon" aria-hidden="true" />
              Related Articles
            </h2>
            <div className="sidebar-articles-list">
              {recommendations.map((rec) => (
                <div key={rec.slug} className="sidebar-article-item">
                  <span className="sidebar-article-category">{rec.category}</span>
                  <Link to={`/blog/${rec.slug}`} className="sidebar-article-title">
                    {rec.title}
                  </Link>
                  <Link to={`/blog/${rec.slug}`} className="sidebar-article-link">
                    Read Article <ArrowRight size={12} style={{ marginLeft: "4px" }} aria-hidden="true" />
                  </Link>
                </div>
              ))}
            </div>
          </div>

          <div className="info-card info-card-compact">
            <h4>Try the Disposable Inbox</h4>
            <p className="privacy-note" style={{ marginBottom: "10px" }}>
              Need a temporary email for a one-time signup or QA test?
            </p>
            <Link to="/" className="read-more-link">
              Open Email Generator <ArrowRight size={14} style={{ marginLeft: "4px" }} aria-hidden="true" />
            </Link>
          </div>
        </aside>
      </div>
    </main>
  );
}
