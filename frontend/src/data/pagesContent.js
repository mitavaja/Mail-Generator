export const pagesContent = {
  about: {
    badge: "About GetTempMail",
    title: "About Us — Practical Disposable Email & Privacy Education",
    subtitle: "Operated by Main Dot in Surat, Gujarat, India — built for fast disposable inboxes and honest privacy education.",
    lastUpdated: "December 30, 2026",
    metaTitle: "About Us | GetTempMail (gettempmail.in)",
    metaDescription:
      "Learn about GetTempMail, operated by Main Dot in Surat, Gujarat, India and maintained by Backend Developer Mita Vaja. Discover our mission, architecture, and support details.",
    sections: [
      {
        type: "h2",
        text: "Why GetTempMail Exists"
      },
      {
        type: "p",
        text: "GetTempMail (https://gettempmail.in) is a receive-only disposable email utility and privacy education resource operated by Main Dot in Surat, Gujarat, India. It was created to solve a practical everyday problem: keeping your primary personal or work inbox separated from one-time download gates, unfamiliar trial signups, and automated promotional mailing lists."
      },
      {
        type: "p",
        text: "Instead of exposing the permanent email address tied to your banking, cloud storage, and personal correspondence, you can generate a short-lived address in one click, receive confirmation links or verification codes in real time, inspect incoming messages safely, and discard the mailbox when you are done."
      },
      {
        type: "h2",
        text: "Editorial & Engineering Ownership"
      },
      {
        type: "p",
        text: "GetTempMail is developed and maintained by Mita Vaja (Backend Developer) at Main Dot. All technical guides, security checklists, and platform documentation are written from hands-on experience building and operating the service—focusing on verifiable behavior rather than exaggerated anonymity promises."
      },
      {
        type: "h2",
        text: "How the Platform Is Built"
      },
      {
        type: "p",
        text: "The application runs on a React frontend with static pre-rendering for fast public documentation and a Node.js, Express, and MongoDB backend. When you request a temporary address, the backend provisions a mailbox through our upstream receiving providers (Temp-Mail.io as primary and Maildrop as fallback), issues a 48-character cryptographic session token to your browser, sanitizes incoming HTML to strip scripts and block tracking pixels, and purges stored database records automatically after 24 hours."
      },
      {
        type: "h2",
        text: "Our Operating Principles"
      },
      {
        type: "p",
        text: "1. Transparency Over Hype: Disposable mailboxes are unauthenticated and short-lived. We clearly state their limitations and advise against using them for banking, government, medical, or long-term account recovery."
      },
      {
        type: "p",
        text: "2. Abuse Prevention First: Public outbound email relaying is intentionally disabled so GetTempMail cannot be used to send spam, spoofed messages, or phishing lures."
      },
      {
        type: "p",
        text: "3. Reader-First Privacy: Incoming HTML emails are rendered inside an isolated sandbox with external tracking images neutralized so third-party senders cannot silently log your IP address or open timestamp."
      },
      {
        type: "h2",
        text: "Publisher & Contact Details"
      },
      {
        type: "p",
        text: "Operator: Main Dot | Location: Surat, Gujarat, India | Author & Maintainer: Mita Vaja (Backend Developer) | Support Email: support@maindot.tech. For technical questions, bug reports, or compliance inquiries, email support@maindot.tech or use our Contact Us form."
      }
    ]
  },

  contact: {
    badge: "Support & Inquiries",
    title: "Contact Us — Questions, Feedback & Abuse Reports",
    subtitle: "Reach Main Dot support for technical help, privacy inquiries, or abuse reports.",
    lastUpdated: "December 30, 2026",
    metaTitle: "Contact Us | GetTempMail Support",
    metaDescription:
      "Contact GetTempMail (operated by Main Dot, Surat, Gujarat, India) via support@maindot.tech or our online contact form for support, feedback, and abuse reports.",
    sections: [
      {
        type: "h2",
        text: "Direct Support Channels"
      },
      {
        type: "p",
        text: "GetTempMail is operated by Main Dot (Surat, Gujarat, India). You can reach our team directly by emailing support@maindot.tech or by submitting the contact form below."
      },
      {
        type: "p",
        text: "When reporting a bug, broken page, or abuse incident, please include the page URL, approximate UTC/IST timestamp, browser or device details, and any non-sensitive error message you observed. Never send passwords, financial account numbers, or confidential documents through the contact form."
      },
      {
        type: "h2",
        text: "What We Can and Cannot Help With"
      },
      {
        type: "p",
        text: "We can assist with website issues, broken links, privacy requests, DMCA or abuse notices, and API documentation questions. Please note that expired or manually deleted temporary email addresses and messages cannot be recovered once purged from the database. For common questions about mailbox lifespan or verification codes, check our FAQ page first."
      }
    ]
  },

  "privacy-policy": {
    badge: "Privacy Policy",
    title: "Privacy Policy — Accurate Data & Storage Practices",
    subtitle: "Transparent disclosure of what data GetTempMail processes, how long it is kept, and which third-party services are involved.",
    lastUpdated: "December 30, 2026",
    metaTitle: "Privacy Policy | GetTempMail",
    metaDescription:
      "Read the GetTempMail Privacy Policy by Main Dot explaining actual data storage, 24-hour cleanup, browser storage, cookies, Google AdSense advertising, and third-party services.",
    sections: [
      {
        type: "h2",
        text: "1. Operator & Scope"
      },
      {
        type: "p",
        text: "This Privacy Policy explains how Main Dot (Surat, Gujarat, India), operator of GetTempMail (https://gettempmail.in), handles data when you visit the website, generate a temporary email address, read incoming messages, or submit a support inquiry. For privacy questions, contact support@maindot.tech."
      },
      {
        type: "h2",
        text: "2. Data Processed by the Service"
      },
      {
        type: "p",
        text: "A. Temporary Email Addresses and Messages: When you generate a temporary email address, that generated address, a random session access token, and any incoming messages synced for it are stored in our MongoDB database so your browser can display them. Incoming HTML is sanitized to strip scripts and neutralize external tracking images before storage and rendering. We do not ask you to register with your real name, phone number, or password."
      },
      {
        type: "p",
        text: "B. Contact Form Submissions: When you submit the Contact Us form, your name, email address, subject, and message are saved in our MongoDB database and, when SMTP forwarding is active, forwarded to support@maindot.tech solely to read and respond to your inquiry."
      },
      {
        type: "p",
        text: "C. Technical Server and Proxy Logs: Like most web services, our hosting infrastructure and Nginx reverse proxy automatically record standard request metadata—such as IP addresses, user-agent headers, timestamps, and requested paths—for rate limiting, security monitoring, and troubleshooting."
      },
      {
        type: "h2",
        text: "3. Data Retention and Deletion"
      },
      {
        type: "p",
        text: "Our backend runs a scheduled cleanup job every hour (configured with EMAIL_RETENTION_HOURS=24) alongside MongoDB TTL indexes to delete generated temporary email addresses and stored messages older than 24 hours. You can also delete individual messages or clear your active inbox immediately from the Inbox toolbar. Once purged, records cannot be restored."
      },
      {
        type: "h2",
        text: "4. Third-Party Services"
      },
      {
        type: "p",
        text: "A. Upstream Disposable Mail Providers: Generated disposable addresses route incoming mail primarily through Temp-Mail.io's disposable mailbox API (and Maildrop's @maildrop.cc API when fallback is active). Messages received through upstream domains pass through those providers' mail servers according to their own retention and handling practices."
      },
      {
        type: "p",
        text: "B. Google AdSense & Advertising Partners: We use Google AdSense to display advertisements that fund hosting and maintenance. Google and its partners may use cookies or similar identifiers to serve ads based on your visits to this and other websites. You can review Google's partner data practices at https://policies.google.com/technologies/partner-sites and manage ad personalization at https://adssettings.google.com/."
      },
      {
        type: "p",
        text: "C. Google Fonts: Our pages load Outfit and Inter font stylesheets from Google Fonts, which receives standard HTTP request headers (such as IP address and browser user-agent) when serving font files."
      },
      {
        type: "h2",
        text: "5. Cookies and Browser Local Storage"
      },
      {
        type: "p",
        text: "GetTempMail uses browser localStorage solely for functional preferences: gettempmail_active_session (preserves your active temporary mailbox and session token across reloads), gettempmail_cookie_consent (stores your consent choice), gettempmail_sound_enabled, and gettempmail_notify_enabled. Advertising cookies are governed by your consent selection and browser settings."
      },
      {
        type: "h2",
        text: "6. Security Limitations and User Responsibility"
      },
      {
        type: "p",
        text: "Temporary email addresses are not protected by user accounts or passwords. Do not use GetTempMail for confidential, financial, medical, legal, or sensitive personal communications. While HTTPS encrypts traffic between your browser and our server, standard SMTP email transport between external mail servers is not end-to-end encrypted."
      },
      {
        type: "h2",
        text: "7. Your Rights and Contact Information"
      },
      {
        type: "p",
        text: "Depending on your jurisdiction (such as the EEA, UK, India, or California), you may have rights regarding access, deletion, or objection to data processing, as well as the right to withdraw advertising cookie consent via the Cookie Preferences control in our footer. Contact Main Dot at support@maindot.tech or through our Contact Us page."
      }
    ]
  },

  "terms-and-conditions": {
    badge: "Terms & Conditions",
    title: "Terms and Conditions — Acceptable Use & Service Terms",
    subtitle: "Rules governing your access to and use of GetTempMail, operated by Main Dot.",
    lastUpdated: "December 30, 2026",
    metaTitle: "Terms and Conditions | GetTempMail",
    metaDescription:
      "Read the GetTempMail Terms and Conditions covering acceptable use, receive-only operation, rate limits, 24-hour inbox lifespan, and limitation of liability.",
    sections: [
      {
        type: "h2",
        text: "1. Acceptance of Terms"
      },
      {
        type: "p",
        text: "By accessing or using GetTempMail (https://gettempmail.in), operated by Main Dot (Surat, Gujarat, India), you agree to comply with these Terms and Conditions. If you do not agree with these terms, please discontinue use of the website."
      },
      {
        type: "h2",
        text: "2. Receive-Only Service & Acceptable Use"
      },
      {
        type: "p",
        text: "GetTempMail is a receive-only disposable inbox utility provided for personal privacy hygiene, non-sensitive signups, and software QA testing. Public outbound email sending is disabled. You agree NOT to use the website or its APIs to facilitate fraud, unauthorized account creation, automated scraping, denial-of-service attempts, or illegal activity."
      },
      {
        type: "h2",
        text: "3. Rate Limits and Abuse Prevention"
      },
      {
        type: "p",
        text: "To keep the service reliable for all visitors, automated rate limits apply to address generation, inbox polling, and contact form submissions. Excessive automated traffic or suspected abuse may result in temporary or permanent IP blocking."
      },
      {
        type: "h2",
        text: "4. Temporary Nature of Mailboxes"
      },
      {
        type: "p",
        text: "Generated addresses and stored messages are temporary and automatically purged after 24 hours in our database. Main Dot is not responsible for missed verification emails, websites that block disposable domains, or loss of access to external accounts registered with a temporary address."
      },
      {
        type: "h2",
        text: "5. Service Availability and Changes"
      },
      {
        type: "p",
        text: "The service is provided on an 'as is' and 'as available' basis. We may update, modify, or discontinue features or upstream receiving providers at any time without prior notice."
      },
      {
        type: "h2",
        text: "6. Contact"
      },
      {
        type: "p",
        text: "If you have questions about these Terms and Conditions, please email support@maindot.tech or use our Contact Us page."
      }
    ]
  },

  "cookie-policy": {
    badge: "Cookie Policy",
    title: "Cookie Policy — Storage & Advertising Disclosures",
    subtitle: "How GetTempMail and third-party partners use browser storage and cookies.",
    lastUpdated: "December 30, 2026",
    metaTitle: "Cookie Policy | GetTempMail",
    metaDescription:
      "Understand how GetTempMail uses essential browser localStorage and how Google AdSense uses cookies with Consent Mode v2 controls.",
    sections: [
      {
        type: "h2",
        text: "1. What Are Cookies and Local Storage?"
      },
      {
        type: "p",
        text: "Cookies are small text files placed on your device by a website or its third-party scripts. Browser localStorage is a client-side key-value store that lets a web application remember functional preferences locally without sending them on every HTTP request."
      },
      {
        type: "h2",
        text: "2. Essential Storage Used by GetTempMail"
      },
      {
        type: "p",
        text: "GetTempMail stores four functional items in browser localStorage: gettempmail_active_session (preserves your active disposable address and session access token across page reloads for up to 23 hours), gettempmail_cookie_consent (remembers your cookie banner choice), gettempmail_sound_enabled (new email chime preference), and gettempmail_notify_enabled (browser notification preference)."
      },
      {
        type: "h2",
        text: "3. Advertising Cookies (Google AdSense)"
      },
      {
        type: "p",
        text: "We partner with Google AdSense to help fund server and maintenance costs. Google and third-party vendors may use cookies to serve ads based on your visits to this and other websites. For visitors in the EEA, UK, and Switzerland, Google Consent Mode v2 defaults ad storage and personalization to denied until you grant consent."
      },
      {
        type: "h2",
        text: "4. Managing Cookies in Your Browser"
      },
      {
        type: "p",
        text: "You can clear or block cookies and site storage at any time in your browser settings, or reopen our consent banner using the Cookie Preferences link in the footer. Questions can be sent to support@maindot.tech."
      }
    ]
  },

  disclaimer: {
    badge: "Disclaimer",
    title: "Disclaimer — Important Limitations & Liability Notice",
    subtitle: "Read these important notices before using disposable email addresses on external websites.",
    lastUpdated: "December 30, 2026",
    metaTitle: "Disclaimer | GetTempMail",
    metaDescription:
      "Read the GetTempMail disclaimer by Main Dot regarding unauthenticated inbox risks, non-recovery of expired mail, and third-party services.",
    sections: [
      {
        type: "h2",
        text: "1. Not for Sensitive or Critical Accounts"
      },
      {
        type: "p",
        text: "GetTempMail must not be used for banking, cryptocurrency wallets, government portals, healthcare records, primary social media, or any account requiring long-term password recovery. Temporary inboxes do not have password protection and expire automatically."
      },
      {
        type: "h2",
        text: "2. No Guarantee of Delivery or Recovery"
      },
      {
        type: "p",
        text: "We cannot guarantee that every external website will accept a disposable domain or that all emails will arrive without delay. Once an address or message expires and is purged, or is manually deleted, it cannot be recovered by our support team."
      },
      {
        type: "h2",
        text: "3. Phishing Analyzer & Educational Content"
      },
      {
        type: "p",
        text: "Our built-in Phishing & Email Safety Analyzer performs heuristic client-side checks (such as sender domain mismatches, IP-based URLs, punycode domains, and urgency keywords) to help you spot common red flags, but no automated check catches every threat. Articles and guides on GetTempMail are for general educational purposes."
      },
      {
        type: "h2",
        text: "4. Limitation of Liability"
      },
      {
        type: "p",
        text: "To the maximum extent permitted by applicable law, Main Dot and GetTempMail shall not be liable for any direct, indirect, or incidental damages arising from the use of, or inability to use, this service. For inquiries, contact support@maindot.tech."
      }
    ]
  },

  "how-it-works": {
    badge: "How It Works",
    title: "How Temporary Email Works — Step by Step",
    subtitle: "A technical walkthrough of address provisioning, DNS MX routing, session-token authentication, HTML sanitization, and 24-hour cleanup.",
    lastUpdated: "December 30, 2026",
    metaTitle: "How Temporary Email Works | GetTempMail",
    metaDescription:
      "Learn how GetTempMail provisions disposable email addresses, receives mail via MX/SMTP routing, sanitizes HTML against tracking pixels, and purges data after 24 hours.",
    sections: [
      {
        type: "h2",
        text: "Step 1: Address Provisioning & Session Token"
      },
      {
        type: "p",
        text: "When you open the Home page or click Generate New Address, the frontend calls GET /api/email/generate. The backend requests a fresh mailbox from our primary receiving provider (Temp-Mail.io) or falls back to a randomized @maildrop.cc address if the primary upstream is unavailable. It also generates a 48-character cryptographic accessToken stored with the address in MongoDB so only your browser session can query or delete messages for that mailbox."
      },
      {
        type: "h2",
        text: "Step 2: DNS MX Lookup & SMTP Delivery"
      },
      {
        type: "p",
        text: "When you paste that disposable address into an external signup or verification form, the sender's mail server queries DNS Mail Exchanger (MX) records for the receiving domain and transmits the message over SMTP (RFC 5321). Because the receiving domain's MX servers accept mail for dynamically provisioned local-parts, no prior account registration is needed."
      },
      {
        type: "h2",
        text: "Step 3: Live Polling, Sanitization & Tracker Blocking"
      },
      {
        type: "p",
        text: "While the Home tab is active, your browser polls GET /api/messages/:email every 5 seconds with your x-inbox-token header (and pauses automatically when the tab is hidden to save bandwidth). On the server, incoming messages are decoded (including RFC 2047 MIME subjects), stripped into safe plain text, and sanitized for HTML viewing by removing scripts, event handlers, and external tracking pixel URLs."
      },
      {
        type: "h2",
        text: "Step 4: Inspect, Download, or Delete"
      },
      {
        type: "p",
        text: "Inside the Incoming Messages panel, you can switch between Plain Text, sandboxed Safe HTML, and Raw RFC 5322 views, run the client-side Phishing & Email Safety Analyzer, download messages as .txt or .eml files, or delete individual emails and clear the entire inbox immediately."
      },
      {
        type: "h2",
        text: "Step 5: Automated 24-Hour Cleanup"
      },
      {
        type: "p",
        text: "To prevent stale data accumulation, MongoDB TTL indexes and an hourly backend cleanup task delete stored addresses and messages older than 24 hours. Because expired records cannot be restored, copy any verification code or confirmation link you need right away."
      }
    ]
  },

  features: {
    badge: "Platform Features",
    title: "GetTempMail Features — Built for Speed, Safety & Privacy",
    subtitle: "Everything included in the GetTempMail workspace—with honest explanations of what each tool does.",
    lastUpdated: "December 30, 2026",
    metaTitle: "Features | GetTempMail",
    metaDescription:
      "Explore GetTempMail features: one-click disposable addresses, offline QR codes, Safe HTML/Plain/Raw views, tracker blocking, phishing analyzer, .txt/.eml export, and inbox search.",
    sections: [
      {
        type: "h2",
        text: "1. Instant Generation, One-Click Copy & Local QR Code"
      },
      {
        type: "p",
        text: "A disposable address is provisioned automatically when you visit the Home page, paired with a dedicated Copy button and a locally rendered QR code. Generating the QR code directly in your browser means your temporary email address is never sent to a third-party QR image API."
      },
      {
        type: "h2",
        text: "2. Live Auto-Refresh, Sound Chime & Browser Notifications"
      },
      {
        type: "p",
        text: "The Incoming Messages panel checks for new mail every 5 seconds while the tab is visible and supports instant manual refresh. Optional sound chimes (synthesized locally via Web Audio API) and desktop browser notifications alert you the moment a verification code arrives."
      },
      {
        type: "h2",
        text: "3. Safe HTML, Plain Text & Raw RFC 5322 Views"
      },
      {
        type: "p",
        text: "Read messages as clean plain text, inspect formatted HTML inside an isolated sandboxed iframe with scripts disabled and remote tracking pixels blocked, or switch to the Raw view to inspect headers and source text."
      },
      {
        type: "h2",
        text: "4. Phishing & Email Safety Analyzer"
      },
      {
        type: "p",
        text: "Every incoming message is evaluated locally in your browser for common phishing indicators—including sender display-name spoofing, mismatched anchor link destinations, raw IP URLs, punycode (xn--) domains, URL shorteners, and high-urgency social-engineering phrases—alongside automatic OTP code detection."
      },
      {
        type: "h2",
        text: "5. Inbox Search, Filters, Export & Immediate Deletion"
      },
      {
        type: "p",
        text: "Filter messages by sender, subject, body text, OTP codes, links, or flagged safety risks. Download any email as a .txt or .eml file for QA records, or delete individual messages and clear the entire inbox at any time. Public outbound sending remains disabled to prevent spam and relay abuse."
      }
    ]
  },

  "privacy-guide": {
    badge: "Privacy Guide",
    title: "Email Privacy Guide — Practical Habits for Everyday Users",
    subtitle: "Actionable steps to minimize tracking, reduce spam, and keep your primary email safe.",
    lastUpdated: "December 30, 2026",
    metaTitle: "Email Privacy Guide | GetTempMail",
    metaDescription:
      "Learn practical email privacy habits: separating disposable signups, blocking tracking pixels, auditing account permissions, and using unique passwords.",
    sections: [
      {
        type: "h2",
        text: "1. Compartmentalize High-Trust and Low-Trust Accounts"
      },
      {
        type: "p",
        text: "Your primary email address is often the single recovery key for your bank, tax portal, cloud storage, and phone carrier. Keep it strictly for high-trust relationships. For one-time downloads, event check-ins, or unfamiliar web tools, use a disposable address or a provider-native alias so marketing lists and data-broker leaks never reach your main inbox."
      },
      {
        type: "h2",
        text: "2. Block Remote Images & Tracking Pixels"
      },
      {
        type: "p",
        text: "Commercial newsletters and cold-outreach tools routinely embed invisible 1x1 remote images or CSS background URLs. When your email client fetches that image, the sender logs your open timestamp, approximate IP location, and device type. Disable automatic remote image loading in your primary email client—and on GetTempMail, our HTML sanitizer strips remote image sources automatically."
      },
      {
        type: "h2",
        text: "3. Strip Tracking Parameters from Links"
      },
      {
        type: "p",
        text: "Links inside promotional emails often carry query parameters such as utm_source, mc_eid, or hubspot tokens that tie a web visit back to your email address. Before sharing or bookmarking a URL from an email, remove unnecessary tracking parameters or open it in a private browser container."
      },
      {
        type: "h2",
        text: "4. Pair Unique Passwords with App-Based MFA"
      },
      {
        type: "p",
        text: "If a low-trust forum or coupon site suffers a database breach, attackers test leaked email-and-password pairs against major services (credential stuffing). Use a password manager to generate unique passwords for every signup—even throwaway ones—and enable authenticator-app or hardware-key MFA on your permanent email account."
      }
    ]
  },

  "use-cases": {
    badge: "Use Cases",
    title: "Common Use Cases for Disposable Email Addresses",
    subtitle: "Where temporary mailboxes help—and where permanent email remains essential.",
    lastUpdated: "December 30, 2026",
    metaTitle: "Common Use Cases | GetTempMail",
    metaDescription:
      "See practical use cases for temporary email: QA testing, gated PDF downloads, one-time trials, public Wi-Fi portals, and forum signups.",
    sections: [
      {
        type: "h2",
        text: "1. Software & QA Registration Testing"
      },
      {
        type: "p",
        text: "Developers and QA engineers regularly need fresh recipient mailboxes to verify signup confirmations, OTP delivery latency, HTML template rendering, and MIME subject decoding across staging environments. Using GetTempMail avoids polluting team inboxes and lets testers export .eml files for bug reports."
      },
      {
        type: "h2",
        text: "2. Gated Ebooks, Checklists, and Coupons"
      },
      {
        type: "p",
        text: "Many blogs and SaaS landing pages require email confirmation before emailing a PDF whitepaper or one-time discount code. Routing that single confirmation through a temporary inbox lets you download the resource without subscribing to months of automated drip campaigns."
      },
      {
        type: "h2",
        text: "3. Evaluating Short-Term SaaS Trials"
      },
      {
        type: "p",
        text: "When you only want to inspect a tool's dashboard for ten minutes to see if it fits your workflow, a disposable address prevents persistent sales follow-ups if you decide not to adopt the product. If you do commit long term, update your account to a permanent email address."
      },
      {
        type: "h2",
        text: "4. Public Wi-Fi Portals & Community Forums"
      },
      {
        type: "p",
        text: "Guest Wi-Fi captive portals at cafes, hotels, and airports—as well as one-off technical forums—often require an email field before granting access. A temporary mailbox keeps those local portals isolated from your personal identity."
      }
    ]
  },

  "email-security-guide": {
    badge: "Security Guide",
    title: "Email Security Guide — Spotting Phishing & Protecting Accounts",
    subtitle: "How to recognize suspicious messages, inspect links and headers, and harden your primary inbox.",
    lastUpdated: "December 30, 2026",
    metaTitle: "Email Security Guide | GetTempMail",
    metaDescription:
      "Learn how to spot phishing emails, inspect sender domains, detect deceptive links and punycode spoofing, and protect your primary email account.",
    sections: [
      {
        type: "h2",
        text: "1. Inspect the Actual Sender Domain"
      },
      {
        type: "p",
        text: "Phishing campaigns frequently set a trusted brand name as the display name (for example, 'PayPal Security') while sending from an unrelated domain. Always inspect the full address after the '@' symbol—and remember that even legitimate-looking domains can be lookalikes using subtle spelling swaps or punycode (xn--) characters."
      },
      {
        type: "h2",
        text: "2. Check Link Destinations Before Clicking"
      },
      {
        type: "p",
        text: "HTML emails can display a legitimate URL as clickable text while pointing the underlying href attribute to a completely different server. Hover over links to preview the real destination domain, watch for raw IP addresses or URL shorteners, and use GetTempMail's Phishing & Email Safety Analyzer to surface mismatched links automatically."
      },
      {
        type: "h2",
        text: "3. Verify Urgent Account Alerts Independently"
      },
      {
        type: "p",
        text: "Attackers rely on artificial urgency—claiming your account will be suspended in 24 hours or an unauthorized wire transfer is pending—to rush you past normal scrutiny. Instead of clicking links inside an unexpected alert, open a new browser tab and navigate to the service's official domain manually."
      },
      {
        type: "h2",
        text: "4. Understand Email Authentication (SPF, DKIM, DMARC)"
      },
      {
        type: "p",
        text: "Modern mail servers rely on SPF (RFC 7208), DKIM (RFC 6376), and DMARC (RFC 7489) to verify that a sender is authorized to use a domain. In your primary email provider, pay attention to warnings about unauthenticated senders or messages routed through unknown relays, and never open unexpected executable or macro-enabled attachments."
      }
    ]
  }
};
