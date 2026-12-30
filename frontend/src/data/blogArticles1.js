export const blogArticles1 = [
  {
    id: 1,
    title: "What Is Temporary Email and How Does It Work?",
    slug: "what-is-temporary-email-and-how-does-it-work",
    category: "Fundamentals",
    date: "December 30, 2026",
    updatedDate: "December 30, 2026",
    publishedIso: "2026-12-30",
    updatedIso: "2026-12-30",
    author: "Mita Vaja",
    authorRole: "Backend Developer, Main Dot",
    readTime: "5 min read",
    featuredImage: "/images/blog/temp-email-architecture.svg",
    featuredAlt: "Diagram showing temporary email provisioning, DNS MX lookup, SMTP delivery, and 24-hour cleanup",
    screenshotImage: "/images/blog/screen-workspace.png",
    screenshotAlt: "GetTempMail workspace showing generated temporary email address, QR code button, and live inbox",
    screenshotCaption: "GetTempMail workspace: instant address generation, QR code sharing, and 5-second live inbox polling.",
    summary:
      "A behind-the-scenes look at how disposable email addresses are provisioned, how DNS MX records route incoming mail over SMTP, and why session tokens protect your temporary inbox.",
    metaTitle: "What Is Temporary Email and How Does It Work? | GetTempMail",
    metaDescription:
      "Learn how temporary email works under the hood—from DNS MX records and SMTP delivery to session-token authentication, HTML sanitization, and 24-hour cleanup.",
    introduction:
      "When you click onto GetTempMail, a working email address appears in less than a second without a signup form, password, or phone verification. Behind that simple input box is a coordinated chain of DNS Mail Exchanger (MX) routing, SMTP delivery, upstream mailbox APIs, and short-lived database storage.",
    sections: [
      { type: "h2", text: "1. Address Provisioning and Session Ownership" },
      {
        type: "p",
        text: "When your browser loads the Home page, it requests GET /api/email/generate. Our Node.js backend provisions a randomized mailbox from our primary receiving provider (Temp-Mail.io) or falls back to a randomized @maildrop.cc address if the primary upstream is unreachable."
      },
      {
        type: "p",
        text: "At the same time, the server generates a 48-character cryptographic accessToken and stores the pair in MongoDB. Your browser saves this token in localStorage so only your active session can read or delete messages for that address."
      },
      { type: "h2", text: "2. How External Websites Deliver Mail (DNS MX + SMTP)" },
      {
        type: "p",
        text: "When you paste your disposable address into a newsletter or trial form, that website's mail server performs a DNS lookup for the domain's MX (Mail Exchanger) records. For example, querying MX records for a receiving domain returns the mail server hostnames authorized to accept incoming SMTP connections on port 25 or 587."
      },
      {
        type: "code",
        text: "# Example: checking MX records for a receiving domain\ndig +short MX maildrop.cc\n# 10 mail.maildrop.cc."
      },
      {
        type: "p",
        text: "Unlike traditional email providers that reject unknown recipients, disposable receiving servers accept mail for dynamically provisioned local-parts and store the message body temporarily so it can be retrieved over HTTPS."
      },
      { type: "h2", text: "3. Live Polling, Sanitization, and 24-Hour Cleanup" },
      {
        type: "p",
        text: "While your GetTempMail tab is open, the frontend polls GET /api/messages/:email every 5 seconds (pausing automatically when the tab is hidden). Before saving a message, the backend decodes RFC 2047 MIME subjects, extracts plain text, and strips scripts and external tracking pixels from HTML."
      },
      {
        type: "p",
        text: "Finally, MongoDB TTL indexes and an hourly cleanup job purge stored addresses and messages older than 24 hours. Once purged—or deleted manually via the Clear Inbox button—those records cannot be restored."
      }
    ],
    conclusion:
      "Temporary email works by combining standard internet mail protocols (DNS MX and SMTP) with short-lived, receive-only storage. Understanding that lifecycle makes it clear why disposable inboxes are ideal for one-time verifications and QA testing, but unsuitable for permanent accounts.",
    references: [
      { title: "RFC 5321 — Simple Mail Transfer Protocol (SMTP)", url: "https://datatracker.ietf.org/doc/html/rfc5321" },
      { title: "RFC 5322 — Internet Message Format", url: "https://datatracker.ietf.org/doc/html/rfc5322" },
      { title: "RFC 2047 — MIME Encoded-Word Message Header Extensions", url: "https://datatracker.ietf.org/doc/html/rfc2047" }
    ],
    relatedSlugs: [
      "temporary-email-vs-permanent-email",
      "is-temporary-email-safe-benefits-and-limitations",
      "understanding-disposable-email-and-data-privacy"
    ],
    internalLinks: [
      { label: "Read the technical How It Works guide", to: "/how-it-works" },
      { label: "Explore GetTempMail API Docs", to: "/api-docs" },
      { label: "Try the Temporary Email Generator", to: "/" }
    ]
  },
  {
    id: 2,
    title: "How to Protect Your Personal Email from Spam",
    slug: "how-to-protect-your-personal-email-from-spam",
    category: "Privacy",
    date: "December 30, 2026",
    updatedDate: "December 30, 2026",
    publishedIso: "2026-12-30",
    updatedIso: "2026-12-30",
    author: "Mita Vaja",
    authorRole: "Backend Developer, Main Dot",
    readTime: "5 min read",
    featuredImage: "/images/blog/spam-shield-inbox.svg",
    featuredAlt: "Illustration of separating low-trust signups from a primary personal email inbox",
    screenshotImage: "/images/blog/screen-inbox-tools.png",
    screenshotAlt: "GetTempMail inbox showing search bar, filter pills, and delete controls",
    screenshotCaption: "Filtering, searching, and clearing one-time verification messages without cluttering your primary inbox.",
    summary:
      "Practical, layered strategies to stop promotional spam before it reaches your primary inbox—combining disposable addresses, plus-addressing, and tracker blocking.",
    metaTitle: "How to Protect Your Personal Email from Spam | GetTempMail",
    metaDescription:
      "Learn practical ways to protect your personal email from spam using disposable addresses, email aliases, unsubscribe hygiene, and remote image blocking.",
    introduction:
      "Once your primary email address lands on a commercial data broker list, spam filters can only hide the symptoms—your address remains permanently exposed. Preventing spam effectively means controlling where your real address is entered in the first place.",
    sections: [
      { type: "h2", text: "1. Use a Three-Tier Email Strategy" },
      {
        type: "p",
        text: "Instead of using one email for everything, split your online life into three tiers: (1) a private primary address reserved strictly for banking, tax portals, healthcare, and family; (2) provider aliases for ongoing shopping or newsletters you actually want; and (3) a disposable address from GetTempMail for one-time downloads, Wi-Fi portals, and unfamiliar trials."
      },
      { type: "h2", text: "2. Why Plus-Addressing Alone Is Not Enough" },
      {
        type: "p",
        text: "Many users rely on plus-addressing (for example, name+shopping@gmail.com) to track which site leaked their address. While helpful for filtering, automated scrapers trivially strip everything between '+' and '@' to recover your real mailbox. A separate disposable domain completely hides your real local-part and domain."
      },
      { type: "h2", text: "3. Audit Existing Subscriptions Safely" },
      {
        type: "p",
        text: "For legitimate newsletters in your main inbox, use the standard List-Unsubscribe header button provided by your mail client. However, never click 'unsubscribe' links inside obvious phishing or unknown bulk spam—doing so confirms to the spammer that your address is active and monitored."
      },
      { type: "h2", text: "4. Disable Automatic Remote Images" },
      {
        type: "p",
        text: "Promotional emails often embed invisible 1x1 tracking pixels. When your mail client loads remote images automatically, it tells the sender your address is actively read, increasing your value on marketing lists. Disable automatic remote image loading in your primary mail settings."
      }
    ],
    conclusion:
      "The easiest spam to manage is the spam that never receives your real email address. Pairing a disposable inbox for one-off signups with strict alias hygiene keeps your primary inbox quiet and focused.",
    references: [
      { title: "FTC — How to Recognize and Avoid Spam and Phishing", url: "https://consumer.ftc.gov/articles/how-recognize-and-avoid-phishing-scams" },
      { title: "RFC 8058 — Signaling One-Click Functionality for List Email Headers", url: "https://datatracker.ietf.org/doc/html/rfc8058" }
    ],
    relatedSlugs: [
      "how-to-reduce-unwanted-marketing-emails",
      "common-email-privacy-mistakes-to-avoid",
      "how-disposable-email-helps-protect-online-privacy"
    ],
    internalLinks: [
      { label: "Read our Email Privacy Guide", to: "/privacy-guide" },
      { label: "Open the Disposable Email Generator", to: "/" }
    ]
  },
  {
    id: 3,
    title: "Temporary Email vs Permanent Email: Which Should You Use?",
    slug: "temporary-email-vs-permanent-email",
    category: "Comparison",
    date: "December 30, 2026",
    updatedDate: "December 30, 2026",
    publishedIso: "2026-12-30",
    updatedIso: "2026-12-30",
    author: "Mita Vaja",
    authorRole: "Backend Developer, Main Dot",
    readTime: "4 min read",
    featuredImage: "/images/blog/temp-vs-permanent.svg",
    featuredAlt: "Side-by-side comparison of temporary disposable email and permanent authenticated email",
    screenshotImage: "/images/blog/screen-export.png",
    screenshotAlt: "GetTempMail message view showing .txt and .eml download buttons",
    screenshotCaption: "Because temporary inboxes expire after 24 hours, GetTempMail lets you export important messages as .txt or .eml files.",
    summary:
      "A clear comparison of temporary email and permanent email across authentication, retention, recovery, and ideal use cases so you never get locked out of an important account.",
    metaTitle: "Temporary Email vs Permanent Email: Key Differences | GetTempMail",
    metaDescription:
      "Compare temporary email vs permanent email across security, retention, password recovery, and everyday use cases.",
    introduction:
      "Temporary email and permanent email are complementary tools, not replacements for each other. Using a permanent address for every throwaway form invites clutter, while using a disposable address for a long-term account risks permanent lockout.",
    sections: [
      { type: "h2", text: "1. Authentication and Ownership" },
      {
        type: "p",
        text: "A permanent email account (such as Gmail, Outlook, or Fastmail) is protected by a password, multi-factor authentication (MFA), and recovery options. By contrast, a temporary email on GetTempMail is provisioned without registration and protected only by your browser's short-lived session token."
      },
      { type: "h2", text: "2. Retention and Export" },
      {
        type: "p",
        text: "Permanent mailboxes archive years of receipts, contracts, and correspondence. GetTempMail purges addresses and messages after 24 hours. If you receive a software license key or QA test payload you want to keep, use the .txt or .eml download button right away."
      },
      { type: "h2", text: "3. Outbound Sending vs Receive-Only" },
      {
        type: "p",
        text: "Permanent accounts let you compose and reply to messages using your verified identity. GetTempMail is strictly receive-only—outbound relaying is disabled to prevent spam and spoofing abuse."
      },
      { type: "h2", text: "4. Decision Rule of Thumb" },
      {
        type: "p",
        text: "Ask yourself one question before typing an email address: 'Will I ever need to reset a password or prove ownership of this account next month?' If yes, use a permanent email or dedicated alias. If no, a temporary mailbox is the cleaner choice."
      }
    ],
    conclusion:
      "Reserve permanent email for accounts tied to your identity, finances, and long-term recovery. Use temporary email for short-lived verifications, gated downloads, and software testing.",
    references: [
      { title: "NIST SP 800-63B — Digital Identity Guidelines (Authentication)", url: "https://pages.nist.gov/800-63-3/sp800-63b.html" }
    ],
    relatedSlugs: [
      "when-you-should-and-should-not-use-temporary-email",
      "is-temporary-email-safe-benefits-and-limitations",
      "what-is-temporary-email-and-how-does-it-work"
    ],
    internalLinks: [
      { label: "See Common Use Cases", to: "/use-cases" },
      { label: "Read our Frequently Asked Questions", to: "/faq" }
    ]
  },
  {
    id: 4,
    title: "Is Temporary Email Safe? Benefits and Real Limitations",
    slug: "is-temporary-email-safe-benefits-and-limitations",
    category: "Security",
    date: "December 30, 2026",
    updatedDate: "December 30, 2026",
    publishedIso: "2026-12-30",
    updatedIso: "2026-12-30",
    author: "Mita Vaja",
    authorRole: "Backend Developer, Main Dot",
    readTime: "5 min read",
    featuredImage: "/images/blog/safety-balance.svg",
    featuredAlt: "Illustration balancing privacy benefits of temporary email with security limitations",
    screenshotImage: "/images/blog/screen-safe-html.png",
    screenshotAlt: "GetTempMail Safe HTML view showing sandboxed rendering and blocked tracking resources",
    screenshotCaption: "GetTempMail's Safe HTML viewer blocks external tracking pixels and scripts inside an isolated iframe sandbox.",
    summary:
      "An honest security assessment of disposable email: how HTML sanitization and tracker blocking protect you, and why temporary inboxes must never hold confidential data.",
    metaTitle: "Is Temporary Email Safe? Benefits and Limitations | GetTempMail",
    metaDescription:
      "Understand the real safety benefits and limitations of temporary email, including HTML sanitization, tracker blocking, and unauthenticated mailbox risks.",
    introduction:
      "Is temporary email safe? The honest answer depends on what you are protecting against. For shielding your primary inbox from spam and tracking pixels, it is very effective. For receiving confidential documents or securing high-value accounts, it is the wrong tool.",
    sections: [
      { type: "h2", text: "1. What Temporary Email Protects You From" },
      {
        type: "p",
        text: "First, it prevents your real email address from being stored in third-party marketing databases that may later be sold or breached. Second, GetTempMail sanitizes incoming HTML on the server and renders it in a sandboxed iframe with scripts disabled and remote tracking images neutralized—preventing silent IP and open-time tracking."
      },
      { type: "h2", text: "2. Built-In Phishing & Link Inspection" },
      {
        type: "p",
        text: "Every message in GetTempMail is also checked locally by our Phishing & Email Safety Analyzer, which flags sender display-name spoofing, deceptive anchor links, raw IP URLs, and urgency lures before you click anything."
      },
      { type: "h2", text: "3. Real Limitations You Must Respect" },
      {
        type: "p",
        text: "Disposable mailboxes are unauthenticated at the upstream mail-server level and are not end-to-end encrypted. Anyone who knows or guesses a public upstream mailbox address could potentially view mail routed to it. In addition, standard SMTP transport between external mail servers is not confidential storage."
      },
      { type: "h2", text: "4. Domain Blocklists" },
      {
        type: "p",
        text: "Many banks, social networks, and SaaS platforms block known disposable domains to prevent automated abuse. That is another reason to use temporary email only for non-critical signups and QA testing."
      }
    ],
    conclusion:
      "Temporary email is safe when used within its intended boundary: short-lived, non-sensitive tasks. Combine it with HTML tracker blocking and never trust it with financial, legal, or private personal data.",
    references: [
      { title: "OWASP — Cross-Site Scripting (XSS) Prevention Cheat Sheet", url: "https://cheatsheetseries.owasp.org/cheatsheets/Cross_Site_Scripting_Prevention_Cheat_Sheet.html" },
      { title: "MDN — HTML iframe sandbox attribute", url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Element/iframe#sandbox" }
    ],
    relatedSlugs: [
      "how-to-identify-phishing-emails",
      "when-you-should-and-should-not-use-temporary-email",
      "understanding-disposable-email-and-data-privacy"
    ],
    internalLinks: [
      { label: "Read the Email Security Guide", to: "/email-security-guide" },
      { label: "Read our Disclaimer", to: "/disclaimer" }
    ]
  },
  {
    id: 5,
    title: "How Disposable Email Helps Protect Online Privacy",
    slug: "how-disposable-email-helps-protect-online-privacy",
    category: "Privacy",
    date: "December 30, 2026",
    updatedDate: "December 30, 2026",
    publishedIso: "2026-12-30",
    updatedIso: "2026-12-30",
    author: "Mita Vaja",
    authorRole: "Backend Developer, Main Dot",
    readTime: "5 min read",
    featuredImage: "/images/blog/privacy-compartment.svg",
    featuredAlt: "Diagram of identity compartmentalization using disposable email addresses",
    screenshotImage: "/images/blog/screen-qr.png",
    screenshotAlt: "GetTempMail locally generated QR code drawer for transferring a disposable address to mobile",
    screenshotCaption: "GetTempMail generates QR codes locally in your browser so your disposable address is never sent to external QR APIs.",
    summary:
      "How separating your primary email from everyday web forms limits cross-site identity correlation, reduces data-broker exposure, and blocks pixel tracking.",
    metaTitle: "How Disposable Email Helps Protect Online Privacy | GetTempMail",
    metaDescription:
      "Discover how disposable email supports online privacy through identity compartmentalization, breach containment, and local tracker blocking.",
    introduction:
      "Your primary email address functions as a universal cross-site identifier. Marketing platforms, analytics tools, and data brokers frequently hash and match email addresses across websites to link your browsing activity into a single profile.",
    sections: [
      { type: "h2", text: "1. Breaking Cross-Site Email Correlation" },
      {
        type: "p",
        text: "When you enter the same personal email into dozens of unrelated websites, ad-tech and CRM platforms can match those records—even if you use different passwords. Using a fresh disposable address for one-off signups breaks that shared identifier."
      },
      { type: "h2", text: "2. Containing Third-Party Data Breaches" },
      {
        type: "p",
        text: "Smaller forums, giveaway pages, and promotional microsites rarely invest heavily in security. If a site you visited once for a PDF template is breached two years later, a disposable address ensures your primary email is not in the leaked table."
      },
      { type: "h2", text: "3. Privacy-First QR Transfer" },
      {
        type: "p",
        text: "If you need to type a temporary address onto a mobile app or guest Wi-Fi screen, GetTempMail renders a QR code directly inside your browser using client-side canvas/data URLs. Unlike tools that call external QR image APIs, your address never leaves your device to a third-party image server."
      }
    ],
    conclusion:
      "Disposable email is not a cloaking device on its own, but as part of a compartmentalized privacy habit, it significantly shrinks your digital footprint across low-trust websites.",
    references: [
      { title: "EFF — Surveillance Self-Defense: Protecting Your Privacy Online", url: "https://ssd.eff.org/" }
    ],
    relatedSlugs: [
      "common-email-privacy-mistakes-to-avoid",
      "how-to-protect-your-personal-email-from-spam",
      "understanding-disposable-email-and-data-privacy"
    ],
    internalLinks: [
      { label: "Explore Platform Features", to: "/features" },
      { label: "Read the Email Privacy Guide", to: "/privacy-guide" }
    ]
  }
];
