import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import useEmail from "../hooks/useEmail";
import EmailBox from "../components/EmailBox";
import Inbox from "../components/Inbox";
import SendMail from "../components/SendMail";
import { homepageContent } from "../data/homepageContent";
import { blogPosts } from "../data/blogPosts";
import { applyPageSeo } from "../utils/seo";
import {
  ShieldCheck,
  ArrowRight,
  Lock,
  ChevronDown,
  ChevronUp,
  HelpCircle,
  CheckCircle,
  AlertTriangle,
  Sparkles,
  Server,
  ListChecks,
  Scale,
  Briefcase,
  BookOpen
} from "lucide-react";

export default function Home() {
  const { email, accessToken, ensureEmail, generateEmail, isGenerating, error } = useEmail();
  const [activeFaq, setActiveFaq] = useState(0);

  useEffect(() => {
    ensureEmail();
  }, [ensureEmail]);

  useEffect(() => {
    return applyPageSeo({
      title: "GetTempMail — Instant Temporary Email Generator & Privacy Guides",
      description:
        "Generate a free temporary email address instantly with GetTempMail. Receive verification codes in real time, reduce spam, and learn practical email privacy habits.",
      path: "/",
      schemaId: "homepage-schemas",
      schema: {
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "WebSite",
            "@id": "https://gettempmail.in/#website",
            url: "https://gettempmail.in/",
            name: "GetTempMail",
            description:
              "Free temporary email generator and educational resource for reducing spam and protecting your primary inbox."
          },
          {
            "@type": "FAQPage",
            "@id": "https://gettempmail.in/#faq",
            mainEntity: homepageContent.faqs.map((faq) => ({
              "@type": "Question",
              name: faq.q,
              acceptedAnswer: {
                "@type": "Answer",
                text: faq.a
              }
            }))
          }
        ]
      }
    });
  }, []);

  const toggleFaq = (index) => {
    setActiveFaq((prev) => (prev === index ? null : index));
  };

  const featuredPosts = blogPosts.slice(0, 3);

  return (
    <main className="dashboard-layout">
      {/* Compact Hero Header above the main tool */}
      <section className="hero-intro-banner">
        <div className="hero-intro-copy">
          <span className="logo-badge">Disposable Inbox Utility</span>
          <h1 className="hero-main-title">
            Instant <span className="text-highlight">Temporary Email</span> Generator
          </h1>
          <p className="hero-main-subtitle">
            Generate a disposable email address in one click, receive verification codes live, and
            keep your personal inbox free from unwanted promotional mail.
          </p>
        </div>
        <div className="hero-intro-highlights">
          <div className="hero-stat-pill">
            <ShieldCheck size={16} className="text-highlight-icon" aria-hidden="true" />
            <span>No Registration</span>
          </div>
          <div className="hero-stat-pill">
            <Sparkles size={16} className="text-highlight-icon" aria-hidden="true" />
            <span>Auto-Refresh Every 5s</span>
          </div>
          <div className="hero-stat-pill">
            <Lock size={16} className="text-highlight-icon" aria-hidden="true" />
            <span>24h Auto-Cleanup</span>
          </div>
        </div>
      </section>

      {/* Primary Tool Workspace (Preserved at Top of Home Page) */}
      <section aria-label="Temporary Email Workspace" className="tool-workspace-section">
        <EmailBox
          email={email}
          generateEmail={generateEmail}
          isGenerating={isGenerating}
          error={error}
        />

        <div className="workspace-grid">
          <div className="workspace-column">
            <SendMail fromEmail={email} />
          </div>
          <div className="workspace-column">
            <Inbox email={email} accessToken={accessToken} onSessionExpired={generateEmail} />
          </div>
        </div>
      </section>

      {/* Informative Educational Sections */}
      <div className="home-editorial-stack">
        {/* 1. What is Temporary Email? */}
        <section className="card-container homepage-section-card" id="what-is-temporary-email">
          <span className="section-eyebrow">{homepageContent.whatIsTempMail.badge}</span>
          <h2 className="homepage-section-title">{homepageContent.whatIsTempMail.title}</h2>
          <p className="section-lead">{homepageContent.whatIsTempMail.lead}</p>
          {homepageContent.whatIsTempMail.paragraphs.map((text, idx) => (
            <p key={idx} className="article-p-paragraph">
              {text}
            </p>
          ))}
          <div className="three-col-card-grid">
            {homepageContent.whatIsTempMail.highlights.map((item, idx) => (
              <div key={idx} className="soft-blue-card">
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 2. How Does Temporary Email Work? */}
        <section className="card-container homepage-section-card" id="how-temporary-email-works">
          <div className="section-header-with-icon">
            <div className="title-icon-pill">
              <Server size={20} className="text-highlight-icon" aria-hidden="true" />
            </div>
            <div>
              <span className="section-eyebrow">{homepageContent.howItWorks.badge}</span>
              <h2 className="homepage-section-title">{homepageContent.howItWorks.title}</h2>
            </div>
          </div>
          <p className="section-lead">{homepageContent.howItWorks.lead}</p>
          {homepageContent.howItWorks.paragraphs.map((text, idx) => (
            <p key={idx} className="article-p-paragraph">
              {text}
            </p>
          ))}
          <div className="steps-grid">
            {homepageContent.howItWorks.steps.map((step) => (
              <div key={step.step} className="step-item soft-outline-card">
                <div className="step-number">{step.step}</div>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </div>
            ))}
          </div>
          <div className="section-inline-cta">
            <Link to="/how-it-works" className="read-more-link">
              Read the full technical breakdown <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>
        </section>

        {/* 3. How to Use GetTempMail? */}
        <section className="card-container homepage-section-card" id="how-to-use">
          <div className="section-header-with-icon">
            <div className="title-icon-pill">
              <ListChecks size={20} className="text-highlight-icon" aria-hidden="true" />
            </div>
            <div>
              <span className="section-eyebrow">{homepageContent.howToUse.badge}</span>
              <h2 className="homepage-section-title">{homepageContent.howToUse.title}</h2>
            </div>
          </div>
          <p className="section-lead">{homepageContent.howToUse.lead}</p>
          <div className="four-step-grid">
            {homepageContent.howToUse.steps.map((item) => (
              <div key={item.step} className="numbered-guide-card">
                <span className="numbered-badge">{item.step}</span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 4. Benefits of Temporary Email */}
        <section className="card-container homepage-section-card" id="benefits">
          <span className="section-eyebrow">{homepageContent.benefits.badge}</span>
          <h2 className="homepage-section-title">{homepageContent.benefits.title}</h2>
          <p className="section-lead">{homepageContent.benefits.lead}</p>
          <div className="two-col-card-grid">
            {homepageContent.benefits.items.map((item, idx) => (
              <div key={idx} className="benefit-card-item">
                <div className="benefit-icon-circle">
                  <CheckCircle size={18} aria-hidden="true" />
                </div>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 5. Temporary Email vs Permanent Email */}
        <section className="card-container homepage-section-card" id="temp-vs-permanent">
          <div className="section-header-with-icon">
            <div className="title-icon-pill">
              <Scale size={20} className="text-highlight-icon" aria-hidden="true" />
            </div>
            <div>
              <span className="section-eyebrow">{homepageContent.comparison.badge}</span>
              <h2 className="homepage-section-title">{homepageContent.comparison.title}</h2>
            </div>
          </div>
          <p className="section-lead">{homepageContent.comparison.lead}</p>
          <div className="comparison-table-wrapper">
            <table className="comparison-table">
              <thead>
                <tr>
                  <th scope="col">Criteria</th>
                  <th scope="col">Temporary Email (GetTempMail)</th>
                  <th scope="col">Permanent Email (e.g., Gmail / Outlook)</th>
                </tr>
              </thead>
              <tbody>
                {homepageContent.comparison.rows.map((row) => (
                  <tr key={row.feature}>
                    <th scope="row">{row.feature}</th>
                    <td data-label="Temporary Email">{row.temp}</td>
                    <td data-label="Permanent Email">{row.permanent}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* 6. Common Use Cases of Temporary Email */}
        <section className="card-container homepage-section-card" id="use-cases">
          <div className="section-header-with-icon">
            <div className="title-icon-pill">
              <Briefcase size={20} className="text-highlight-icon" aria-hidden="true" />
            </div>
            <div>
              <span className="section-eyebrow">{homepageContent.useCases.badge}</span>
              <h2 className="homepage-section-title">{homepageContent.useCases.title}</h2>
            </div>
          </div>
          <p className="section-lead">{homepageContent.useCases.lead}</p>
          <div className="use-case-list">
            {homepageContent.useCases.items.map((item, idx) => (
              <div key={idx} className="use-case-row">
                <CheckCircle size={18} className="use-case-check" aria-hidden="true" />
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 7. Email Privacy and Security Tips */}
        <section className="card-container homepage-section-card" id="privacy-security-tips">
          <div className="section-header-with-icon">
            <div className="title-icon-pill">
              <Lock size={20} className="text-highlight-icon" aria-hidden="true" />
            </div>
            <div>
              <span className="section-eyebrow">{homepageContent.securityTips.badge}</span>
              <h2 className="homepage-section-title">{homepageContent.securityTips.title}</h2>
            </div>
          </div>
          <p className="section-lead">{homepageContent.securityTips.lead}</p>
          <div className="two-col-card-grid">
            {homepageContent.securityTips.tips.map((tip, idx) => (
              <div key={idx} className="soft-blue-card">
                <h3>{tip.title}</h3>
                <p>{tip.description}</p>
              </div>
            ))}
          </div>
          <div className="section-inline-cta">
            <Link to="/email-security-guide" className="read-more-link">
              Explore our Email Security Guide <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>
        </section>

        {/* 8. Limitations of Temporary Email */}
        <section className="card-container homepage-section-card limitations-card" id="limitations">
          <div className="section-header-with-icon">
            <div className="title-icon-pill warning-icon-pill">
              <AlertTriangle size={20} aria-hidden="true" />
            </div>
            <div>
              <span className="section-eyebrow">{homepageContent.limitations.badge}</span>
              <h2 className="homepage-section-title">{homepageContent.limitations.title}</h2>
            </div>
          </div>
          <p className="section-lead">{homepageContent.limitations.lead}</p>
          <div className="two-col-card-grid">
            {homepageContent.limitations.items.map((item, idx) => (
              <div key={idx} className="limitation-item-card">
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 9. Frequently Asked Questions */}
        <section className="card-container faq-accordion-card" id="faq">
          <div className="card-header-flex">
            <div className="header-title-wrapper">
              <div className="title-icon-pill">
                <HelpCircle size={20} className="text-highlight-icon" aria-hidden="true" />
              </div>
              <div>
                <h2 className="card-title-inline">Frequently Asked Questions</h2>
                <p className="card-subtitle">
                  Clear answers about how GetTempMail works, retention limits, and safe usage
                </p>
              </div>
            </div>
            <Link to="/faq" className="read-more-link">
              View All FAQs <ArrowRight size={14} aria-hidden="true" />
            </Link>
          </div>

          <div className="accordion-list">
            {homepageContent.faqs.map((faq, index) => {
              const isOpen = activeFaq === index;
              return (
                <div
                  key={index}
                  className={`accordion-item ${isOpen ? "accordion-item-open" : ""}`}
                >
                  <button
                    type="button"
                    className="accordion-q-row accordion-trigger-btn"
                    onClick={() => toggleFaq(index)}
                    aria-expanded={isOpen}
                  >
                    <span className="accordion-question">{faq.q}</span>
                    <span className="accordion-chevron" aria-hidden="true">
                      {isOpen ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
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
        </section>

        {/* Featured Blog Guides */}
        <section className="card-container homepage-section-card" id="featured-articles">
          <div className="card-header-flex">
            <div className="header-title-wrapper">
              <div className="title-icon-pill">
                <BookOpen size={20} className="text-highlight-icon" aria-hidden="true" />
              </div>
              <div>
                <h2 className="card-title-inline">Privacy &amp; Email Guides</h2>
                <p className="card-subtitle">
                  In-depth articles on reducing spam, spotting phishing, and protecting your inbox
                </p>
              </div>
            </div>
            <Link to="/blog" className="read-more-link">
              All Articles <ArrowRight size={14} aria-hidden="true" />
            </Link>
          </div>

          <div className="three-col-card-grid">
            {featuredPosts.map((post) => (
              <article key={post.slug} className="soft-outline-card blog-preview-mini">
                <span className="blog-badge-category">{post.category}</span>
                <h3>
                  <Link to={`/blog/${post.slug}`}>{post.title}</Link>
                </h3>
                <p>{post.summary}</p>
                <Link to={`/blog/${post.slug}`} className="read-more-link">
                  Read Guide <ArrowRight size={14} aria-hidden="true" />
                </Link>
              </article>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
