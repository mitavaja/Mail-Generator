import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Cookie, ShieldCheck } from "lucide-react";

const STORAGE_KEY = "gettempmail_cookie_consent";

function applyConsentSignal(choice) {
  if (typeof window === "undefined") return;
  const granted = choice === "accepted" ? "granted" : "denied";

  if (typeof window.gtag === "function") {
    window.gtag("consent", "update", {
      ad_storage: granted,
      ad_user_data: granted,
      ad_personalization: granted,
      analytics_storage: granted
    });
  }
}

function getInitialVisibility() {
  if (typeof window === "undefined") return false;
  try {
    return !window.localStorage.getItem(STORAGE_KEY);
  } catch {
    return true;
  }
}

export default function CookieConsent() {
  const [visible, setVisible] = useState(getInitialVisibility);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        applyConsentSignal(saved);
      }
    } catch {
      // Ignore storage access errors
    }

    const handleOpen = () => setVisible(true);
    window.addEventListener("gettempmail:open-consent", handleOpen);
    return () => window.removeEventListener("gettempmail:open-consent", handleOpen);
  }, []);

  const handleChoice = (choice) => {
    try {
      window.localStorage.setItem(STORAGE_KEY, choice);
    } catch {
      // Ignore storage failures in restricted browsing modes
    }
    applyConsentSignal(choice);
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <aside
      className="cookie-consent-banner"
      role="dialog"
      aria-live="polite"
      aria-label="Cookie and advertising preferences"
    >
      <div className="cookie-consent-inner">
        <div className="cookie-consent-copy">
          <div className="cookie-consent-title">
            <Cookie size={18} className="text-highlight-icon" aria-hidden="true" />
            <strong>Cookie &amp; Privacy Preferences</strong>
          </div>
          <p>
            GetTempMail uses essential browser storage to keep your active temporary email session
            and third-party advertising partners (such as Google AdSense) that may use cookies to
            serve relevant ads. Read our{" "}
            <Link to="/privacy-policy">Privacy Policy</Link> and{" "}
            <Link to="/cookie-policy">Cookie Policy</Link> for details.
          </p>
        </div>

        <div className="cookie-consent-actions">
          <button
            type="button"
            className="btn-consent-secondary"
            onClick={() => handleChoice("essential")}
          >
            Essential Only
          </button>
          <button
            type="button"
            className="btn-consent-primary"
            onClick={() => handleChoice("accepted")}
          >
            <ShieldCheck size={16} aria-hidden="true" />
            Accept All
          </button>
        </div>
      </div>
    </aside>
  );
}
