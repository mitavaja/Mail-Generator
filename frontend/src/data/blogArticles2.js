export const blogArticles2 = [
  {
    id: 6,
    title: "Common Email Privacy Mistakes to Avoid",
    slug: "common-email-privacy-mistakes-to-avoid",
    category: "Best Practices",
    date: "December 30, 2026",
    updatedDate: "December 30, 2026",
    publishedIso: "2026-12-30",
    updatedIso: "2026-12-30",
    author: "Mita Vaja",
    authorRole: "Backend Developer, Main Dot",
    featuredImage: "/images/blog/privacy-mistakes.svg",
    featuredAlt: "Checklist illustration highlighting common email privacy mistakes to avoid",
    screenshotImage: "/images/blog/screen-raw-view.png",
    screenshotAlt: "GetTempMail Raw RFC 5322 view showing email headers and plain source",
    screenshotCaption: "Inspecting Raw RFC 5322 headers in GetTempMail helps spot unexpected senders and tracking metadata before trusting a message.",
    summary:
      "Five everyday email habits that quietly expose your primary inbox—from reusing passwords on throwaway signups to loading remote images automatically and posting raw addresses online.",
    metaTitle: "Common Email Privacy Mistakes to Avoid | GetTempMail",
    metaDescription:
      "Avoid the five most common email privacy mistakes: password reuse, auto-loading tracking pixels, using disposable mail for recovery, posting raw emails, and skipping MFA.",
    introduction:
      "Even people who care deeply about online privacy often undermine their own inbox security through small, everyday shortcuts. Most account takeovers and spam waves do not come from sophisticated zero-day exploits—they stem from predictable habits that leave your primary email exposed across dozens of low-trust websites.",
    sections: [
      { type: "h2", text: "1. Reusing Passwords on Throwaway Signups" },
      {
        type: "p",
        text: "A temporary email protects your inbox from follow-up marketing, but it does not protect you if you pair it with the same password you use on your bank, cloud storage, or primary Gmail account. Whenever a small forum or giveaway site suffers a database breach, automated credential-stuffing tools test those leaked email-and-password pairs against major services within hours."
      },
      {
        type: "p",
        text: "Always generate a unique, random password in a password manager for every single signup—even one you only plan to visit for five minutes."
      },
      { type: "h2", text: "2. Leaving Remote Image Auto-Load Enabled" },
      {
        type: "p",
        text: "Many desktop and mobile email apps fetch remote images automatically when you open a message. Marketers and cold-outreach tools embed invisible 1x1 pixel images tied to unique URLs. The moment your email client loads that image, the sender's server logs your open timestamp, device user-agent, and approximate IP location."
      },
      {
        type: "code",
        text: '<!-- Example of a typical 1x1 email tracking pixel -->\n<img src="https://track.example-mailer.com/open?id=948172" width="1" height="1" alt="" />'
      },
      {
        type: "p",
        text: "Disable automatic remote image loading in your primary email client. On GetTempMail, our HTML sanitizer automatically neutralizes remote image sources and CSS url() beacons before rendering Safe HTML."
      },
      { type: "h2", text: "3. Using a Disposable Address for Account Recovery" },
      {
        type: "p",
        text: "Registering a domain name, cloud server, e-commerce warranty, or social media handle with a 24-hour disposable mailbox is a guaranteed path to permanent lockout. Once the address expires or is purged, you cannot receive password reset links or suspicious-login alerts."
      },
      { type: "h2", text: "4. Posting Your Primary Email in Plain Text Online" },
      {
        type: "p",
        text: "Leaving your personal email in public forum profiles, comment sections, or unmasked Git commit histories allows automated scraper bots to harvest your address for bulk spam and phishing lists. Use a contact form, a dedicated public alias, or GitHub's noreply commit address instead."
      },
      { type: "h2", text: "5. Relying on SMS Instead of App-Based MFA" },
      {
        type: "p",
        text: "Because your primary email resets passwords for almost every other account you own, securing it with SMS codes leaves you vulnerable to SIM-swapping attacks. Switch your permanent email to an authenticator app (TOTP) or a hardware security key."
      },
      { type: "h2", text: "Quick Self-Audit Checklist" },
      {
        type: "ul",
        items: [
          "Check your primary email app settings and set remote images to 'Ask before displaying'.",
          "Enable authenticator-app or hardware-key MFA on your permanent email account.",
          "Move one-off downloads and unfamiliar trials to GetTempMail instead of your primary inbox.",
          "Use the Raw view in GetTempMail to inspect headers whenever a message looks unusual."
        ]
      }
    ],
    conclusion:
      "Fixing these five habits—unique passwords, blocked remote images, proper account separation, keeping your real address off public pages, and strong MFA—delivers an immediate, lasting improvement in email privacy.",
    references: [
      { title: "CISA — Secure Our World: Protecting Your Privacy and Personal Data", url: "https://www.cisa.gov/secure-our-world" },
      { title: "NIST SP 800-63B — Multi-Factor Authentication Guidance", url: "https://pages.nist.gov/800-63-3/sp800-63b.html" }
    ],
    relatedSlugs: [
      "how-to-protect-your-personal-email-from-spam",
      "how-to-identify-phishing-emails",
      "when-you-should-and-should-not-use-temporary-email"
    ],
    internalLinks: [
      { label: "Read the Email Privacy Guide", to: "/privacy-guide" },
      { label: "Open the Email Generator", to: "/" }
    ]
  },
  {
    id: 7,
    title: "How to Identify Phishing Emails: A Practical Checklist",
    slug: "how-to-identify-phishing-emails",
    category: "Security",
    date: "December 30, 2026",
    updatedDate: "December 30, 2026",
    publishedIso: "2026-12-30",
    updatedIso: "2026-12-30",
    author: "Mita Vaja",
    authorRole: "Backend Developer, Main Dot",
    featuredImage: "/images/blog/phishing-detection.svg",
    featuredAlt: "Illustration of phishing inspection: checking sender domain, link mismatch, and urgency cues",
    screenshotImage: "/images/blog/screen-phishing-analyzer.png",
    screenshotAlt: "GetTempMail Phishing & Email Safety Analyzer showing risk score and link domain breakdown",
    screenshotCaption: "GetTempMail's Phishing & Email Safety Analyzer highlights sender mismatches, deceptive links, and urgency lures.",
    summary:
      "Learn how to spot phishing emails with concrete examples of display-name spoofing, deceptive HTML links, punycode lookalikes, and how GetTempMail's Safety Analyzer flags them.",
    metaTitle: "How to Identify Phishing Emails: Practical Checklist | GetTempMail",
    metaDescription:
      "Spot phishing emails using a practical checklist: inspect sender domains, detect mismatched HTML links, watch for punycode/IP URLs, and verify urgent alerts independently.",
    introduction:
      "Modern phishing emails rarely look like poorly translated spam. Attackers clone official brand templates pixel-for-pixel and rely on artificial urgency plus subtle technical deceptions to trick recipients into entering credentials on lookalike domains. Learning a repeatable five-step inspection routine helps you catch phishing before clicking anything.",
    sections: [
      { type: "h2", text: "1. Display-Name Spoofing vs Actual Sender Domain" },
      {
        type: "p",
        text: "Email headers allow any sender to set an arbitrary friendly display name before the angle brackets. On mobile mail apps that hide the full address by default, a recipient may only see 'PayPal Security' while the actual sending address is completely unrelated:"
      },
      {
        type: "code",
        text: 'From: "PayPal Security" <alerts@billing-verify-99.xyz>\n      ^^^^^^^^^^^^^^^^^  ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^\n      Friendly Name      Actual Sender Domain (untrusted!)'
      },
      {
        type: "p",
        text: "Always expand the sender details to inspect the domain after the '@' symbol. GetTempMail's Safety Analyzer automatically compares common brand names in the display part against the actual sender domain and flags mismatches as High Risk."
      },
      { type: "h2", text: "2. Deceptive HTML Anchor Links and Raw IP URLs" },
      {
        type: "p",
        text: "In HTML emails, the clickable text shown to the reader does not have to match the underlying href destination. Attackers frequently display a trusted HTTPS URL while pointing the link to a raw IP address or credential-harvesting server:"
      },
      {
        type: "code",
        text: '<!-- Deceptive HTML link: text says Google, href goes to an IP address -->\n<a href="http://198.51.100.42/login">https://accounts.google.com/security</a>'
      },
      {
        type: "p",
        text: "Watch out for three additional URL red flags: unencrypted http:// login links, URL shorteners (such as bit.ly or tinyurl.com) that conceal the final destination, and internationalized punycode domains (starting with xn--) that imitate Latin characters."
      },
      { type: "h2", text: "3. Artificial Urgency and Fear-Based Lures" },
      {
        type: "p",
        text: "Social engineering works by rushing you past normal verification. Phrases like 'Your account will be suspended within 24 hours,' 'Unauthorized wire transfer pending,' or 'Confirm your banking details immediately' are classic indicators. Never log in via an email link when confronted with an unexpected warning—open a new browser tab and type the service's official address manually."
      },
      { type: "h2", text: "4. Email Authentication Basics (SPF, DKIM, DMARC)" },
      {
        type: "p",
        text: "Legitimate organizations authenticate outbound mail using SPF (RFC 7208), DKIM (RFC 6376), and DMARC (RFC 7489). If your primary email provider warns that a message failed authentication or came from an unverified relay, treat any links or attachments inside as hostile."
      },
      { type: "h2", text: "5-Step Phishing Inspection Checklist" },
      {
        type: "ul",
        items: [
          "Verify the full sender domain after '@'—ignore the display name.",
          "Inspect destination domains (GetTempMail's Safety button lists all extracted domains and flags mismatches).",
          "Reject raw IP URLs, unexpected URL shorteners, and xn-- punycode domains.",
          "Never open unexpected .zip, .exe, .html, or macro-enabled Office attachments.",
          "Navigate to sensitive accounts directly via bookmarks rather than email links."
        ]
      }
    ],
    conclusion:
      "Slowing down for ten seconds to check the real sender domain, inspect destination URLs, and navigate independently to official sites defeats the vast majority of phishing attacks.",
    references: [
      { title: "CISA — Avoiding Social Engineering and Phishing Attacks", url: "https://www.cisa.gov/news-events/news/avoiding-social-engineering-and-phishing-attacks" },
      { title: "RFC 7489 — DMARC (Domain-based Message Authentication)", url: "https://datatracker.ietf.org/doc/html/rfc7489" },
      { title: "RFC 7208 — Sender Policy Framework (SPF)", url: "https://datatracker.ietf.org/doc/html/rfc7208" }
    ],
    relatedSlugs: [
      "is-temporary-email-safe-benefits-and-limitations",
      "common-email-privacy-mistakes-to-avoid",
      "understanding-disposable-email-and-data-privacy"
    ],
    internalLinks: [
      { label: "Read the Email Security Guide", to: "/email-security-guide" },
      { label: "Try the Phishing Analyzer in Inbox", to: "/" }
    ]
  },
  {
    id: 8,
    title: "When You Should and Should Not Use Temporary Email",
    slug: "when-you-should-and-should-not-use-temporary-email",
    category: "Guides",
    date: "December 30, 2026",
    updatedDate: "December 30, 2026",
    publishedIso: "2026-12-30",
    updatedIso: "2026-12-30",
    author: "Mita Vaja",
    authorRole: "Backend Developer, Main Dot",
    featuredImage: "/images/blog/when-to-use-temp-mail.svg",
    featuredAlt: "Decision matrix showing appropriate and inappropriate uses for temporary email",
    screenshotImage: "/images/blog/screen-comparison.png",
    screenshotAlt: "GetTempMail comparison table showing Temporary Email vs Permanent Email criteria",
    screenshotCaption: "GetTempMail's side-by-side comparison highlights when disposable mailboxes help and when permanent email is required.",
    summary:
      "A clear decision guide covering the best real-world scenarios for disposable email—and the critical accounts where you must always use a permanent, MFA-protected mailbox.",
    metaTitle: "When You Should and Should Not Use Temporary Email | GetTempMail",
    metaDescription:
      "Know when temporary email is ideal (QA testing, one-time downloads, Wi-Fi portals, brief trials) and when to avoid it (banking, healthcare, tax, long-term recovery).",
    introduction:
      "Disposable email is most effective when you match the lifespan of the email address to the lifespan of the task. Using a temporary mailbox for short-term verifications saves hours of inbox cleanup, whereas using it for long-term accounts can permanently lock you out of important services.",
    sections: [
      { type: "h2", text: "1. Ideal Scenarios for Temporary Email" },
      {
        type: "ul",
        items: [
          "One-Time Ebooks, Templates & Whitepapers: When a website gates a single PDF download behind email confirmation, a temporary address lets you grab the link without joining a multi-month drip sequence.",
          "Software & QA Testing Workflows: Developers and QA engineers can spin up fresh recipient addresses in seconds to verify signup confirmations, OTP timing, and RFC 2047 subject decoding, then export .eml files for bug tickets.",
          "Public Wi-Fi Captive Portals: Guest Wi-Fi at cafes, airports, and conferences frequently asks for an email before unlocking access. A disposable address keeps your real identity off local marketing lists.",
          "Brief Product Evaluations: When you only need ten minutes inside a SaaS demo to check whether its UI fits your team, a temporary address prevents persistent sales follow-ups."
        ]
      },
      { type: "h2", text: "2. Accounts Where You Must Never Use Temporary Email" },
      {
        type: "ul",
        items: [
          "Banking, UPI, Payment Processors & Crypto Wallets: You need permanent access to fraud alerts, statements, and multi-factor recovery.",
          "Government, Tax & Healthcare Portals: Official records and appointment notifications require an authenticated, long-term inbox you exclusively control.",
          "Domain Registrars, Cloud Hosting & Primary Social Accounts: Losing access to a 24-hour mailbox means losing password-reset control over assets you own.",
          "E-Commerce Orders & Warranty Receipts: Return labels, invoices, and warranty claims often arrive days or months after checkout."
        ]
      },
      { type: "h2", text: "3. How to Transition Safely From Trial to Permanent" },
      {
        type: "p",
        text: "If you test a software tool with a GetTempMail address and decide to keep using it, open the app's Account Settings before your 24-hour mailbox expires and update the email address to your permanent inbox (or a permanent alias you control). Most SaaS platforms will send a confirmation link to the new permanent address."
      },
      { type: "h2", text: "4. Handling Websites That Block Disposable Domains" },
      {
        type: "p",
        text: "Some platforms maintain blocklists of known temporary domains to prevent multi-account abuse. If a service you genuinely intend to use rejects a disposable address, do not try to bypass the restriction—instead, use a dedicated alias on your permanent email provider so you retain both privacy separation and account recovery."
      }
    ],
    conclusion:
      "Treat temporary email as a short-lived privacy shield for one-off tasks and QA testing, and reserve permanent, MFA-protected email for everything tied to your finances, identity, and long-term accounts.",
    references: [
      { title: "NCSC — Top Tips for Staying Secure Online", url: "https://www.ncsc.gov.uk/collection/top-tips-for-staying-secure-online" },
      { title: "FTC — Protecting Your Personal Information Online", url: "https://consumer.ftc.gov/articles/how-keep-your-personal-information-secure" }
    ],
    relatedSlugs: [
      "temporary-email-vs-permanent-email",
      "is-temporary-email-safe-benefits-and-limitations",
      "how-to-protect-your-personal-email-from-spam"
    ],
    internalLinks: [
      { label: "Explore Common Use Cases", to: "/use-cases" },
      { label: "Read the FAQ", to: "/faq" }
    ]
  },
  {
    id: 9,
    title: "How to Reduce Unwanted Marketing Emails",
    slug: "how-to-reduce-unwanted-marketing-emails",
    category: "Productivity",
    date: "December 30, 2026",
    updatedDate: "December 30, 2026",
    publishedIso: "2026-12-30",
    updatedIso: "2026-12-30",
    author: "Mita Vaja",
    authorRole: "Backend Developer, Main Dot",
    featuredImage: "/images/blog/reduce-marketing-mail.svg",
    featuredAlt: "Illustration of filtering promotional newsletters and keeping a clean personal inbox",
    screenshotImage: "/images/blog/screen-filter-otp.png",
    screenshotAlt: "GetTempMail inbox search and OTP filter showing fast verification code lookup",
    screenshotCaption: "Use GetTempMail's OTP / Codes filter to grab one-time promo or verification codes without exposing your primary inbox.",
    summary:
      "Actionable steps to stop promotional inbox overload—combining checkout opt-out habits, mail-client filters, RFC 8058 one-click unsubscribe, and disposable addresses for coupon gates.",
    metaTitle: "How to Reduce Unwanted Marketing Emails | GetTempMail",
    metaDescription:
      "Cut down unwanted marketing emails with smart checkout habits, mail-client filters, safe unsubscribe workflows, and disposable addresses for single-use coupon gates.",
    introduction:
      "Modern marketing automation platforms can turn a single website visit into dozens of automated follow-up emails over several months. Reclaiming a calm, focused primary inbox requires two steps: cleaning up existing subscriptions systematically and stopping new promotional lists from ever receiving your personal address.",
    sections: [
      { type: "h2", text: "1. Spot Pre-Checked Opt-In Boxes During Checkout" },
      {
        type: "p",
        text: "During e-commerce checkouts, event registrations, and free-trial signups, look closely just above the submit button for pre-checked boxes such as 'Keep me updated with exclusive offers and partner promotions.' Unchecking those boxes before submitting stops legitimate marketing sequences before they begin."
      },
      { type: "h2", text: "2. Route Single-Use Coupon Gates to a Temporary Inbox" },
      {
        type: "p",
        text: "Many online stores show a pop-up offering a 10% welcome discount code in exchange for your email address. If you are only browsing or do not want weekly promotional blasts, enter a GetTempMail address, click the OTP / Codes filter or copy the promo code from the live inbox, and let the mailbox expire after 24 hours."
      },
      { type: "h2", text: "3. Build an Automated 'Unsubscribe' Filter in Your Main Inbox" },
      {
        type: "p",
        text: "Almost every legitimate marketing email includes the word 'Unsubscribe' or a List-Unsubscribe header so the sender complies with anti-spam regulations such as the CAN-SPAM Act. You can use that requirement to keep your primary view clean:"
      },
      {
        type: "ul",
        items: [
          "Create a mail rule matching messages whose body contains 'Unsubscribe' AND whose sender is not in your contacts or banking list.",
          "Route matching messages to skip the main inbox and land in a dedicated 'Newsletters & Promos' folder.",
          "Review that folder once a week, keeping only brands you genuinely read and using your client's List-Unsubscribe button on the rest."
        ]
      },
      { type: "h2", text: "4. Know When NOT to Click Unsubscribe" },
      {
        type: "p",
        text: "If an email comes from an unfamiliar, suspicious domain or looks like bulk spam, do not click its unsubscribe link. Legitimate senders honor opt-outs; spammers use unsubscribe clicks to confirm your address is live and sell it to additional lists. Mark those messages as spam instead."
      },
      { type: "h2", text: "10-Minute Inbox Declutter Checklist" },
      {
        type: "ul",
        items: [
          "Search your main inbox for 'unsubscribe' and sort by sender frequency.",
          "Unsubscribe from the top 10 highest-volume senders you haven't opened in 30 days.",
          "Set up an automated folder rule for remaining promotional mail.",
          "Use GetTempMail for future one-time coupon popups and gated downloads."
        ]
      }
    ],
    conclusion:
      "Combining careful checkout opt-outs, automated newsletter filtering, and a disposable inbox for one-off offers keeps your primary inbox focused on personal and work messages that actually need your attention.",
    references: [
      { title: "FTC — CAN-SPAM Act: A Compliance Guide for Business", url: "https://www.ftc.gov/business-guidance/resources/can-spam-act-compliance-guide-business" },
      { title: "RFC 8058 — One-Click Unsubscribe Signaling", url: "https://datatracker.ietf.org/doc/html/rfc8058" }
    ],
    relatedSlugs: [
      "how-to-protect-your-personal-email-from-spam",
      "how-disposable-email-helps-protect-online-privacy",
      "common-email-privacy-mistakes-to-avoid"
    ],
    internalLinks: [
      { label: "Read the Email Privacy Guide", to: "/privacy-guide" },
      { label: "Open GetTempMail Home", to: "/" }
    ]
  },
  {
    id: 10,
    title: "Understanding Disposable Email and Data Privacy",
    slug: "understanding-disposable-email-and-data-privacy",
    category: "Privacy",
    date: "December 30, 2026",
    updatedDate: "December 30, 2026",
    publishedIso: "2026-12-30",
    updatedIso: "2026-12-30",
    author: "Mita Vaja",
    authorRole: "Backend Developer, Main Dot",
    featuredImage: "/images/blog/data-privacy-lifecycle.svg",
    featuredAlt: "Diagram of temporary email data lifecycle from creation to 24-hour deletion",
    screenshotImage: "/images/blog/screen-privacy-controls.png",
    screenshotAlt: "GetTempMail Privacy & Security summary showing HTTPS transport, 24-hour cleanup, and session token",
    screenshotCaption: "GetTempMail documents its exact data lifecycle: HTTPS transport, session-token isolation, and 24-hour automated cleanup.",
    summary:
      "What actually happens to data in a temporary email system—covering TLS transport, upstream mail providers, HTML tracker stripping, session tokens, and 24-hour MongoDB TTL deletion.",
    metaTitle: "Understanding Disposable Email and Data Privacy | GetTempMail",
    metaDescription:
      "Learn how data flows through a disposable email service, including HTTPS transport, upstream providers, HTML tracker stripping, session tokens, and 24-hour deletion.",
    introduction:
      "Many websites market disposable email as '100% anonymous and untraceable.' As backend developers, we believe users deserve an accurate, transparent explanation of how data actually flows through a temporary email system—what is encrypted, what third-party servers are involved, and when records are deleted.",
    sections: [
      { type: "h2", text: "1. Transport Encryption (HTTPS/TLS) vs End-to-End Encryption" },
      {
        type: "p",
        text: "All traffic between your browser and GetTempMail (https://gettempmail.in) is encrypted in transit using HTTPS (TLS). That prevents local Wi-Fi eavesdroppers from reading your session token or inbox contents."
      },
      {
        type: "p",
        text: "However, standard email sent across the internet over SMTP is not end-to-end encrypted like Signal or PGP. External senders' mail servers and our upstream receiving providers (Temp-Mail.io or Maildrop) process the message in transit before our backend syncs it."
      },
      { type: "h2", text: "2. Session Tokens and Database Isolation" },
      {
        type: "p",
        text: "When you generate an address on GetTempMail, our server creates a 48-character random accessToken and requires it in the x-inbox-token header for every GET /api/messages/:email and DELETE /api/messages/:email request. Requests without a valid matching token receive HTTP 401 or 403, preventing casual enumeration of other users' active sessions in our database."
      },
      { type: "h2", text: "3. Blocking Tracking Pixels & Active Browser Content" },
      {
        type: "p",
        text: "To protect your browser privacy when reading HTML messages, our backend strips executable tags (<script>, <iframe>, <object>), removes inline event handlers, and neutralizes remote <img> src attributes and CSS url() beacons before storage. On the client, the Safe HTML tab renders inside an isolated <iframe sandbox=\"\" referrerPolicy=\"no-referrer\">."
      },
      { type: "h2", text: "4. 24-Hour Automated Deletion & Immediate Manual Clear" },
      {
        type: "p",
        text: "Our backend runs a scheduled cleanup task every hour (EMAIL_RETENTION_HOURS=24) alongside MongoDB TTL indexes so stored addresses and messages are automatically purged after 24 hours. You can also delete individual emails or wipe your entire active inbox immediately using the Clear button."
      },
      { type: "h2", text: "5. Local Browser Storage Transparency" },
      {
        type: "ul",
        items: [
          "gettempmail_active_session: Stores your current temporary address and session token locally so reloading the page does not lose your inbox.",
          "gettempmail_cookie_consent: Remembers your cookie banner choice (Essential Only or Accept All).",
          "gettempmail_sound_enabled & gettempmail_notify_enabled: Remember your optional new-email chime and notification toggles."
        ]
      }
    ],
    conclusion:
      "Real data privacy comes from honest boundaries and sound engineering: minimal data collection, active tracker blocking, session isolation, and automatic 24-hour deletion rather than marketing buzzwords.",
    references: [
      { title: "RFC 8446 — The Transport Layer Security (TLS) Protocol Version 1.3", url: "https://datatracker.ietf.org/doc/html/rfc8446" },
      { title: "MongoDB Documentation — Expire Data from Collections by Setting TTL", url: "https://www.mongodb.com/docs/manual/core/index-ttl/" },
      { title: "MDN — Window.localStorage", url: "https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage" }
    ],
    relatedSlugs: [
      "what-is-temporary-email-and-how-does-it-work",
      "is-temporary-email-safe-benefits-and-limitations",
      "how-disposable-email-helps-protect-online-privacy"
    ],
    internalLinks: [
      { label: "Read our Privacy Policy", to: "/privacy-policy" },
      { label: "Read the How It Works Guide", to: "/how-it-works" }
    ]
  }
];
