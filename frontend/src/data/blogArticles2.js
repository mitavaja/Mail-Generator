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
    readTime: "5 min read",
    featuredImage: "/images/blog/privacy-mistakes.svg",
    featuredAlt: "Checklist illustration highlighting common email privacy mistakes to avoid",
    summary:
      "Five everyday email habits that quietly expose your primary inbox—from reusing passwords on throwaway signups to loading remote images automatically.",
    metaTitle: "Common Email Privacy Mistakes to Avoid | GetTempMail",
    metaDescription:
      "Avoid the most common email privacy mistakes: password reuse, auto-loading tracking pixels, posting raw emails publicly, and ignoring MFA.",
    introduction:
      "Even security-conscious users often undermine their email privacy through small, repetitive habits. Recognizing these common mistakes takes minutes and prevents years of unwanted spam and account takeover risk.",
    sections: [
      { type: "h2", text: "1. Reusing Passwords on Low-Trust Signups" },
      {
        type: "p",
        text: "Using a temporary email does not protect you if you pair it with the same password you use on your bank or primary Gmail account. Automated credential-stuffing bots test leaked passwords across major sites within hours of a breach."
      },
      { type: "h2", text: "2. Leaving Remote Image Auto-Load Enabled" },
      {
        type: "p",
        text: "Many mail apps load external images by default. Every hidden 1x1 tracking pixel fires an HTTP request to the sender's server, revealing when you opened the message and your approximate IP location."
      },
      { type: "h2", text: "3. Using a Disposable Address for Recovery Accounts" },
      {
        type: "p",
        text: "Registering a domain, cloud account, or shopping order with a 24-hour disposable mailbox guarantees you will lose access to future password resets and warranty receipts."
      },
      { type: "h2", text: "4. Posting Your Primary Address in Plain Text Online" },
      {
        type: "p",
        text: "Leaving your personal email in public forum signatures, GitHub commits, or comment sections invites automated harvesting bots that continuously scrape the web for mailto: links."
      }
    ],
    conclusion:
      "Fixing these four habits—unique passwords, blocked remote images, proper account separation, and keeping your primary address off public pages—delivers an immediate boost in inbox security.",
    references: [
      { title: "CISA — Protecting Your Privacy and Personal Data", url: "https://www.cisa.gov/secure-our-world" }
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
    readTime: "6 min read",
    featuredImage: "/images/blog/phishing-detection.svg",
    featuredAlt: "Illustration of phishing inspection: checking sender domain, link mismatch, and urgency cues",
    screenshotImage: "/images/blog/screen-phishing-analyzer.png",
    screenshotAlt: "GetTempMail Phishing & Email Safety Analyzer showing risk score and link domain breakdown",
    screenshotCaption: "GetTempMail's Phishing & Email Safety Analyzer highlights sender mismatches, deceptive links, and urgency lures.",
    summary:
      "Learn how to spot phishing emails with real examples of display-name spoofing, deceptive HTML links, punycode domains, and how GetTempMail's Safety Analyzer flags them.",
    metaTitle: "How to Identify Phishing Emails: Practical Checklist | GetTempMail",
    metaDescription:
      "Spot phishing emails using a practical checklist: inspect sender domains, detect mismatched HTML links, watch for punycode/IP URLs, and verify urgent alerts independently.",
    introduction:
      "Modern phishing emails rarely contain obvious spelling errors. Attackers copy brand templates pixel-for-pixel and rely on urgency and subtle technical tricks to deceive recipients into entering credentials on lookalike domains.",
    sections: [
      { type: "h2", text: "1. Display-Name Spoofing vs Actual Sender Domain" },
      {
        type: "p",
        text: "An email header can display any friendly name before the angle brackets. A classic phishing header looks like 'PayPal Security <alerts@billing-verify-99.xyz>'. Always inspect the domain after the '@' symbol."
      },
      { type: "h2", text: "2. Deceptive HTML Anchor Links" },
      {
        type: "p",
        text: "In HTML emails, the visible link text does not have to match the actual destination URL. Attackers write a trusted URL as the text while pointing the href attribute elsewhere:"
      },
      {
        type: "code",
        text: '<!-- Deceptive link example -->\n<a href="http://198.51.100.42/login">https://accounts.google.com/security</a>'
      },
      {
        type: "p",
        text: "GetTempMail's Phishing & Email Safety Analyzer automatically compares anchor text against href targets, flags raw IP URLs, detects punycode (xn--) lookalikes, and warns on URL shorteners."
      },
      { type: "h2", text: "3. Artificial Urgency and Credential Prompts" },
      {
        type: "p",
        text: "Phrases like 'your account will be suspended within 24 hours' or 'confirm your banking details immediately' are designed to bypass critical thinking. Never log in through a link in an unexpected warning—open a fresh tab and type the official domain yourself."
      }
    ],
    conclusion:
      "Slowing down to verify the real sender domain, inspecting link destinations, and navigating independently to official websites defeats the vast majority of phishing attempts.",
    references: [
      { title: "CISA — Phishing Guidance: Recognizing and Reporting Phishing", url: "https://www.cisa.gov/news-events/news/avoiding-social-engineering-and-phishing-attacks" },
      { title: "RFC 7489 — DMARC (Domain-based Message Authentication)", url: "https://datatracker.ietf.org/doc/html/rfc7489" }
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
    readTime: "4 min read",
    featuredImage: "/images/blog/when-to-use-temp-mail.svg",
    featuredAlt: "Decision matrix showing appropriate and inappropriate uses for temporary email",
    summary:
      "A clear decision guide covering the best scenarios for disposable email—and the critical accounts where you must always use a permanent mailbox.",
    metaTitle: "When You Should and Should Not Use Temporary Email | GetTempMail",
    metaDescription:
      "Know when temporary email is ideal (QA testing, one-time downloads, Wi-Fi portals) and when to avoid it (banking, healthcare, long-term recovery).",
    introduction:
      "Disposable email is most useful when you know exactly where it fits. Using it for the right tasks saves hours of inbox cleanup; using it for the wrong accounts can lock you out permanently.",
    sections: [
      { type: "h2", text: "When Temporary Email Is Ideal" },
      {
        type: "p",
        text: "Use GetTempMail for one-time PDF or template downloads, public Wi-Fi captive portals, short-term SaaS trial evaluations, and automated QA testing of signup and OTP verification flows."
      },
      { type: "h2", text: "When You Must Use a Permanent Email" },
      {
        type: "p",
        text: "Never use a temporary address for banking, payment processors, tax or government portals, healthcare records, domain registrars, or primary social accounts. Because temporary mailboxes expire after 24 hours and have no password recovery, you will lose access to future security alerts and resets."
      },
      { type: "h2", text: "Transitioning From Trial to Long-Term Use" },
      {
        type: "p",
        text: "If you evaluate a software tool using a temporary address and decide to adopt it long term, update your account email in the app's settings to a permanent address (or dedicated alias) before your 24-hour mailbox expires."
      }
    ],
    conclusion:
      "Match the lifespan of the email address to the lifespan of the account. Short-lived tasks belong in a disposable inbox; long-term commitments belong in a secured permanent mailbox.",
    references: [
      { title: "NCSC — Email Security and Account Protection Guidance", url: "https://www.ncsc.gov.uk/collection/top-tips-for-staying-secure-online" }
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
    readTime: "4 min read",
    featuredImage: "/images/blog/reduce-marketing-mail.svg",
    featuredAlt: "Illustration of filtering promotional newsletters and keeping a clean personal inbox",
    summary:
      "Actionable steps to stop promotional inbox overload—combining checkout opt-out habits, email filters, and disposable addresses for coupon gates.",
    metaTitle: "How to Reduce Unwanted Marketing Emails | GetTempMail",
    metaDescription:
      "Cut down unwanted marketing emails with smart checkout habits, mail-client filters, and disposable addresses for single-use coupons and downloads.",
    introduction:
      "Marketing automation tools make it effortless for companies to send dozens of follow-up sequences after a single signup. Reclaiming your inbox requires both cleaning up existing subscriptions and stopping new ones at the door.",
    sections: [
      { type: "h2", text: "1. Watch for Pre-Checked Marketing Boxes" },
      {
        type: "p",
        text: "During e-commerce checkouts and free trial signups, look carefully for pre-checked boxes labeled 'Send me product updates and partner offers.' Unchecking them before submitting prevents most legitimate marketing lists."
      },
      { type: "h2", text: "2. Route Single-Use Coupons to a Disposable Inbox" },
      {
        type: "p",
        text: "When a site offers a 10% welcome code or free checklist only in exchange for your email, enter a GetTempMail address, copy the code from the live inbox, and let the mailbox expire after 24 hours."
      },
      { type: "h2", text: "3. Automate Filtering for Receipts vs Newsletters" },
      {
        type: "p",
        text: "In your permanent email client, create a filter matching the word 'Unsubscribe' in message bodies and route those messages into a separate 'Promotions' or 'Reading' folder so they never interrupt important personal or work mail."
      }
    ],
    conclusion:
      "Combining careful opt-out habits, automated mail filters, and a disposable inbox for one-off offers keeps your primary inbox focused on messages that actually matter.",
    references: [
      { title: "FTC — CAN-SPAM Act: A Compliance Guide", url: "https://www.ftc.gov/business-guidance/resources/can-spam-act-compliance-guide-business" }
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
    readTime: "5 min read",
    featuredImage: "/images/blog/data-privacy-lifecycle.svg",
    featuredAlt: "Diagram of temporary email data lifecycle from creation to 24-hour deletion",
    summary:
      "What actually happens to data in a temporary email system—covering TLS transport, upstream mail providers, MongoDB TTL cleanup, and honest privacy boundaries.",
    metaTitle: "Understanding Disposable Email and Data Privacy | GetTempMail",
    metaDescription:
      "Learn how data flows through a disposable email service, including HTTPS transport, upstream providers, HTML tracker stripping, and 24-hour database deletion.",
    introduction:
      "Many websites market temporary email as '100% anonymous.' As developers, we believe users deserve an accurate explanation of what data is processed, where it travels, and when it is deleted.",
    sections: [
      { type: "h2", text: "1. Transport Encryption vs End-to-End Encryption" },
      {
        type: "p",
        text: "Traffic between your browser and GetTempMail is encrypted with HTTPS (TLS). However, standard email sent across the internet over SMTP is not end-to-end encrypted—external mail servers and upstream disposable providers process the message in transit."
      },
      { type: "h2", text: "2. Session Tokens and Inbox Isolation" },
      {
        type: "p",
        text: "GetTempMail issues a random 48-character x-inbox-token when you generate an address. API requests to read or delete messages in our database require that token, preventing casual enumeration of other visitors' active sessions."
      },
      { type: "h2", text: "3. Blocking Tracking Pixels & Active Content" },
      {
        type: "p",
        text: "To protect your browser privacy when reading HTML mail, our backend strips scripts, event handlers, and external image sources before returning htmlBody, and the frontend renders HTML inside a sandboxed iframe with no network image access."
      },
      { type: "h2", text: "4. 24-Hour Automated Database Deletion" },
      {
        type: "p",
        text: "Our backend runs a scheduled cleanup job every hour and enforces MongoDB TTL expiration so generated addresses and synced messages are removed after 24 hours. You can also delete individual messages or clear your inbox immediately."
      }
    ],
    conclusion:
      "Real privacy comes from accurate expectations and sound engineering: minimal data collection, active tracker blocking, session isolation, and automatic 24-hour deletion.",
    references: [
      { title: "RFC 8446 — The Transport Layer Security (TLS) Protocol Version 1.3", url: "https://datatracker.ietf.org/doc/html/rfc8446" },
      { title: "MongoDB Documentation — Expire Data from Collections by Setting TTL", url: "https://www.mongodb.com/docs/manual/core/index-ttl/" }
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
