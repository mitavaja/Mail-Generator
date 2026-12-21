import React, { Suspense, lazy, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import CookieConsent from "./components/CookieConsent";
import Home from "./pages/Home";

const BlogList = lazy(() => import("./pages/BlogList"));
const BlogPost = lazy(() => import("./pages/BlogPost"));
const FaqPage = lazy(() => import("./pages/FaqPage"));
const ApiDocs = lazy(() => import("./pages/ApiDocs"));
const DynamicContentPage = lazy(() => import("./pages/DynamicContentPage"));
const SitemapPage = lazy(() => import("./pages/SitemapPage"));
const NotFound = lazy(() => import("./pages/NotFound"));

function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);
  return null;
}

function PageFallback() {
  return (
    <main className="dashboard-layout">
      <div className="card-container page-loading-fallback">
        <p>Loading page...</p>
      </div>
    </main>
  );
}

export function AppRoutes() {
  return (
    <div className="app-container">
      <Header />

      <Suspense fallback={<PageFallback />}>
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

          {/* Clean canonical redirects for legacy URLs */}
          <Route path="/about-us" element={<Navigate to="/about" replace />} />
          <Route path="/contact-us" element={<Navigate to="/contact" replace />} />
          <Route path="/privacy" element={<Navigate to="/privacy-policy" replace />} />
          <Route path="/terms" element={<Navigate to="/terms-and-conditions" replace />} />
          <Route path="/security-center" element={<Navigate to="/email-security-guide" replace />} />

          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>

      <Footer />
      <CookieConsent />
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <ScrollToTop />
      <AppRoutes />
    </Router>
  );
}
