import React from "react";
import { renderToString } from "react-dom/server";
import { StaticRouter, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import BlogList from "./pages/BlogList";
import BlogPost from "./pages/BlogPost";
import FaqPage from "./pages/FaqPage";
import ApiDocs from "./pages/ApiDocs";
import DynamicContentPage from "./pages/DynamicContentPage";
import SitemapPage from "./pages/SitemapPage";
import NotFound from "./pages/NotFound";
import { blogPosts } from "./data/blogPosts";
import { pagesContent } from "./data/pagesContent";
import { homepageContent } from "./data/homepageContent";

const SITE_URL = "https://gettempmail.in";

export function getPrerenderRoutes() {
  const staticRoutes = [
    "/",
    "/how-it-works",
    "/blog",
    "/about",
    "/faq",
    "/contact",
    "/privacy-policy",
    "/terms-and-conditions",
    "/cookie-policy",
    "/disclaimer",
    "/features",
    "/privacy-guide",
    "/use-cases",
    "/email-security-guide",
    "/api-docs",
    "/sitemap"
  ];

  const blogRoutes = blogPosts.map((post) => `/blog/${post.slug}`);
  return [...staticRoutes, ...blogRoutes, "/404"];
}

export function getRouteMetadata(url) {
  if (url === "/") {
    return {
      title: "GetTempMail — Instant Temporary Email Generator & Privacy Guides",
      description:
        "Generate a free temporary email address instantly with GetTempMail. Receive verification codes in real time, reduce spam, and learn practical email privacy habits.",
      canonical: `${SITE_URL}/`,
      robots: "index, follow",
      ogType: "website",
      image: `${SITE_URL}/og-cover.svg`,
      schema: {
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "WebSite",
            "@id": `${SITE_URL}/#website`,
            url: `${SITE_URL}/`,
            name: "GetTempMail",
            description:
              "Free temporary email generator and educational resource for reducing spam and protecting your primary inbox."
          },
          {
            "@type": "FAQPage",
            "@id": `${SITE_URL}/#faq`,
            mainEntity: homepageContent.faqs.map((faq) => ({
              "@type": "Question",
              name: faq.q,
              acceptedAnswer: { "@type": "Answer", text: faq.a }
            }))
          }
        ]
      }
    };
  }

  if (url === "/blog") {
    return {
      title: "Email Privacy & Security Blog | GetTempMail",
      description:
        "Read practical, human-reviewed guides on temporary email, spam prevention, phishing awareness, and protecting your personal inbox.",
      canonical: `${SITE_URL}/blog`,
      robots: "index, follow",
      ogType: "website",
      image: `${SITE_URL}/og-cover.svg`
    };
  }

  if (url.startsWith("/blog/")) {
    const slug = url.replace("/blog/", "");
    const post = blogPosts.find((p) => p.slug === slug);
    if (post) {
      return {
        title: post.metaTitle || `${post.title} | GetTempMail Blog`,
        description: post.metaDescription || post.summary,
        canonical: `${SITE_URL}/blog/${post.slug}`,
        robots: "index, follow",
        ogType: "article",
        image: `${SITE_URL}${post.featuredImage}`,
        schema: {
          "@context": "https://schema.org",
          "@type": "Article",
          headline: post.title,
          description: post.metaDescription || post.summary,
          image: `${SITE_URL}${post.featuredImage}`,
          author: {
            "@type": "Person",
            name: post.author,
            jobTitle: "Backend Developer"
          },
          publisher: {
            "@type": "Organization",
            name: "Main Dot",
            url: SITE_URL
          },
          datePublished: post.publishedIso,
          dateModified: post.updatedIso,
          mainEntityOfPage: `${SITE_URL}/blog/${post.slug}`
        }
      };
    }
  }

  if (url === "/faq") {
    return {
      title: "Frequently Asked Questions (FAQ) | GetTempMail",
      description:
        "Find honest answers about GetTempMail: how temporary email works, 24-hour database cleanup, receiving OTP codes, limitations, and safe usage.",
      canonical: `${SITE_URL}/faq`,
      robots: "index, follow",
      ogType: "website",
      image: `${SITE_URL}/og-cover.svg`
    };
  }

  if (url === "/api-docs") {
    return {
      title: "API Documentation | GetTempMail",
      description:
        "Reference documentation for GetTempMail REST endpoints: generate temporary email addresses and fetch inbox messages in QA and test workflows.",
      canonical: `${SITE_URL}/api-docs`,
      robots: "index, follow",
      ogType: "website",
      image: `${SITE_URL}/og-cover.svg`
    };
  }

  if (url === "/sitemap") {
    return {
      title: "HTML Sitemap | GetTempMail",
      description:
        "Browse the HTML sitemap for GetTempMail (gettempmail.in) to access our temporary email tool, guides, legal pages, and blog articles.",
      canonical: `${SITE_URL}/sitemap`,
      robots: "index, follow",
      ogType: "website",
      image: `${SITE_URL}/og-cover.svg`
    };
  }

  const pageKey = url.replace(/^\//, "");
  if (pagesContent[pageKey]) {
    const page = pagesContent[pageKey];
    return {
      title: page.metaTitle,
      description: page.metaDescription,
      canonical: `${SITE_URL}/${pageKey}`,
      robots: "index, follow",
      ogType: "website",
      image: `${SITE_URL}/og-cover.svg`
    };
  }

  return {
    title: "Page Not Found (404) | GetTempMail",
    description: "The requested page could not be found on GetTempMail.",
    canonical: `${SITE_URL}/404`,
    robots: "noindex, nofollow",
    ogType: "website",
    image: `${SITE_URL}/og-cover.svg`
  };
}

export function render(url) {
  const html = renderToString(
    <StaticRouter location={url}>
      <div className="app-container">
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/how-it-works" element={<DynamicContentPage pageKey="how-it-works" canonicalPath="/how-it-works" />} />
          <Route path="/blog" element={<BlogList />} />
          <Route path="/blog/:slug" element={<BlogPost />} />
          <Route path="/about" element={<DynamicContentPage pageKey="about" canonicalPath="/about" />} />
          <Route path="/faq" element={<FaqPage />} />
          <Route path="/contact" element={<DynamicContentPage pageKey="contact" canonicalPath="/contact" />} />
          <Route path="/privacy-policy" element={<DynamicContentPage pageKey="privacy-policy" canonicalPath="/privacy-policy" />} />
          <Route path="/terms-and-conditions" element={<DynamicContentPage pageKey="terms-and-conditions" canonicalPath="/terms-and-conditions" />} />
          <Route path="/cookie-policy" element={<DynamicContentPage pageKey="cookie-policy" canonicalPath="/cookie-policy" />} />
          <Route path="/disclaimer" element={<DynamicContentPage pageKey="disclaimer" canonicalPath="/disclaimer" />} />
          <Route path="/features" element={<DynamicContentPage pageKey="features" canonicalPath="/features" />} />
          <Route path="/privacy-guide" element={<DynamicContentPage pageKey="privacy-guide" canonicalPath="/privacy-guide" />} />
          <Route path="/use-cases" element={<DynamicContentPage pageKey="use-cases" canonicalPath="/use-cases" />} />
          <Route path="/email-security-guide" element={<DynamicContentPage pageKey="email-security-guide" canonicalPath="/email-security-guide" />} />
          <Route path="/api-docs" element={<ApiDocs />} />
          <Route path="/sitemap" element={<SitemapPage />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
        <Footer />
      </div>
    </StaticRouter>
  );

  return {
    html,
    meta: getRouteMetadata(url)
  };
}
