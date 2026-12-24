export const pagesContent = {
  about: {
    badge: "About GetTempMail",
    title: "About Us — Practical Disposable Email & Privacy Education",
    subtitle: "What GetTempMail is, why it exists, and our commitment to transparent operation.",
    lastUpdated: "December 21, 2026",
    metaTitle: "About Us | GetTempMail (gettempmail.in)",
    metaDescription:
      "Learn about GetTempMail, our mission to reduce inbox clutter, how the tool is built, and our commitment to honest privacy practices.",
    sections: [
      {
        type: "h2",
        text: "Why GetTempMail Exists"
      },
      {
        type: "p",
        text: "GetTempMail (gettempmail.in) is a web utility built to solve a common everyday problem: protecting your primary email inbox from unnecessary marketing lists, one-time signup gates, and low-trust web forms. Instead of sharing the personal email tied to your banking, work, and family accounts, you can generate a disposable address for short-term tasks."
      },
      {
        type: "p",
        text: "Alongside the temporary inbox tool, we publish practical, plain-language guides covering spam prevention, phishing awareness, and digital hygiene so visitors understand both the benefits and the real limitations of disposable addresses."
      },
      {
        type: "h2",
        text: "How the Platform Is Built"
      },
      {
        type: "p",
        text: "GetTempMail runs on a modern web stack using React on the frontend and Node.js, Express, and MongoDB on the backend. Disposable addresses generated on supported domains receive incoming mail via external receiving APIs and standard SMTP routing, while stored records in our database are scheduled for automated cleanup after 24 hours."
      },
      {
        type: "h2",
        text: "Our Operating Principles"
      },
      {
        type: "p",
        text: "1. Clarity Over Hype: We do not claim total anonymity or unbreakable security. Disposable inboxes are unauthenticated tools meant for non-sensitive, short-lived tasks—never for banking, government, or recovery accounts."
      },
      {
        type: "p",
        text: "2. Practical Utility: No account creation is required to generate an address, copy it, or check incoming messages. Developers and QA teams can also use the tool to test basic registration and verification flows."
      },
      {
        type: "p",
        text: "3. Continuous Improvement: We review user feedback, refine educational content, and enforce rate limits to prevent abuse of our outbound and contact endpoints."
      },
      {
        type: "h2",
        text: "Publisher & Contact Details"
      },
      {
        type: "p",
        text: "Questions, bug reports, or compliance inquiries can be sent directly through our Contact page. (Website operator: please confirm your legal entity name, location, and configure a dedicated support mailbox with MX records if you wish to display a direct email address.)"
      }
    ]
  },

  contact: {
    badge: "Support & Inquiries",
    title: "Contact Us — Questions, Feedback & Abuse Reports",
    subtitle: "Reach the GetTempMail site administrator for technical help, feedback, or policy inquiries.",
    lastUpdated: "December 21, 2026",
    metaTitle: "Contact Us | GetTempMail Support",
    metaDescription:
      "Contact GetTempMail for technical questions, feedback, privacy inquiries, or abuse reports via our contact form or support email.",
    sections: [
      {
        type: "h2",
        text: "How to Reach Us"
      },
      {
        type: "p",
        text: "If you have feedback about GetTempMail, notice a broken feature, have a privacy question, or need to report misuse of our platform, please submit the contact form below."
      },
      {
        type: "p",
        text: "When reporting a technical issue or abuse incident, include relevant details such as the page URL, approximate time, and any non-sensitive error message you observed. Please do not submit passwords, financial details, or confidential personal documents through the contact form."
      },
      {
        type: "h2",
        text: "Before You Write"
      },
      {
        type: "p",
        text: "Please note that expired or replaced temporary email addresses and messages cannot be recovered once purged from the database. For common usage questions, you may also check our FAQ page."
      }
    ]
  },

  "privacy-policy": {
    badge: "Privacy Policy",
    title: "Privacy Policy — Accurate Data & Storage Practices",
    subtitle: "Transparent disclosure of what data GetTempMail processes, how long it is kept, and which third-party services are involved.",
    lastUpdated: "December 21, 2026",
    metaTitle: "Privacy Policy | GetTempMail",
    metaDescription:
      "Read the GetTempMail Privacy Policy explaining actual data storage, 24-hour cleanup, browser storage, cookies, Google AdSense advertising, and third-party services.",
    sections: [
      {
        type: "h2",
        text: "1. Overview and Scope"
      },
      {
        type: "p",
        text: "This Privacy Policy explains how GetTempMail (https://gettempmail.in) handles data when you visit the website, generate a temporary email address, check messages, send test emails, or submit the contact form. Note to site owner: please confirm and insert your legal operator/business name and jurisdiction if required in your region."
      },
      {
        type: "h2",
        text: "2. Data Processed by the Service"
      },
      {
        type: "p",
        text: "A. Temporary Email Addresses and Messages: When you generate a temporary email address, that generated address, a random session access token, and any incoming messages synced for it are stored in our MongoDB database so your browser can display them. Messages are sanitized into plain text before storage. We do not ask you to register with your real name, phone number, or password."
      },
      {
        type: "p",
        text: "B. Contact Form Submissions: When you submit the Contact Us form, your name, email address, subject, and message are saved in our MongoDB database and, when SMTP forwarding is configured, transmitted to the site administrator solely to read and reply to your inquiry."
      },
      {
        type: "p",
        text: "C. Technical Server and Proxy Logs: Like most websites, our hosting infrastructure and web server (such as Nginx) may automatically record standard request metadata—including IP addresses, browser user-agent strings, timestamps, and requested URLs—for operational security, rate limiting, and troubleshooting."
      },
      {
        type: "h2",
        text: "3. Data Retention and Deletion"
      },
      {
        type: "p",
        text: "Our backend runs a scheduled cleanup process (defaulting to a 24-hour retention window) that deletes generated temporary email addresses and stored messages older than the configured retention period from our MongoDB database. Once purged, those records cannot be restored. Note to site owner: confirm that your production environment keeps EMAIL_RETENTION_HOURS at 24 (or update this section to match your chosen setting)."
      },
      {
        type: "h2",
        text: "4. Third-Party Services"
      },
      {
        type: "p",
        text: "A. Upstream Disposable Mail Providers: Generated disposable addresses route incoming mail primarily through Temp-Mail.io's public disposable mailbox API (and Maildrop's public API @maildrop.cc when fallback is active). Messages received through upstream domains are processed and temporarily retained according to those third-party providers' infrastructure, availability, and retention policies, which GetTempMail does not control."
      },
      {
        type: "p",
        text: "B. Google AdSense & Advertising Partners: We use Google AdSense to display advertisements. Google and its partners may use cookies or similar identifiers to serve ads based on your prior visits to this website or other websites. You can learn how Google uses data from partner sites at https://policies.google.com/technologies/partner-sites and manage ad personalization at https://adssettings.google.com/."
      },
      {
        type: "p",
        text: "C. Google Fonts: Our site loads typography stylesheets from Google Fonts, which receives standard browser HTTP request data (such as IP address and browser headers) when fetching font files."
      },
      {
        type: "h2",
        text: "5. Cookies and Browser Local Storage"
      },
      {
        type: "p",
        text: "GetTempMail uses browser localStorage to remember your currently active temporary email session (gettempmail_active_session) and to save your cookie banner choice (gettempmail_cookie_consent). Third-party advertising scripts such as Google AdSense may set cookies subject to your consent preferences and browser settings. See our Cookie Policy for more details."
      },
      {
        type: "h2",
        text: "6. Security Limitations and User Responsibility"
      },
      {
        type: "p",
        text: "Temporary email addresses are not protected by user accounts or passwords. Do not use GetTempMail for confidential, financial, medical, legal, or sensitive personal communications. While HTTPS encrypts traffic between your browser and our server, standard email transport between external mail servers is not end-to-end encrypted."
      },
      {
        type: "h2",
        text: "7. Your Rights and Contact Information"
      },
      {
        type: "p",
        text: "Depending on your jurisdiction (such as the EEA, UK, or California), you may have rights regarding access, deletion, or objection to data processing, as well as the right to withdraw advertising cookie consent via the Cookie Preferences control in our footer. To contact us about privacy matters, please use our Contact Us form."
      }
    ]
  },

  "terms-and-conditions": {
    badge: "Terms & Conditions",
    title: "Terms and Conditions — Acceptable Use & Service Terms",
    subtitle: "Rules governing your access to and use of GetTempMail.",
    lastUpdated: "December 21, 2026",
    metaTitle: "Terms and Conditions | GetTempMail",
    metaDescription:
      "Read the GetTempMail Terms and Conditions covering acceptable use, rate limits, temporary inbox lifespan, and limitation of liability.",
    sections: [
      {
        type: "h2",
        text: "1. Acceptance of Terms"
      },
      {
        type: "p",
        text: "By accessing or using GetTempMail (https://gettempmail.in), you agree to comply with these Terms and Conditions. If you do not agree with these terms, please stop using the website."
      },
      {
        type: "h2",
        text: "2. Acceptable Use Policy"
      },
      {
        type: "p",
        text: "GetTempMail is provided for personal privacy hygiene, non-sensitive signups, and software QA testing. You agree NOT to use the website or its outbound messaging feature to send spam, unsolicited bulk mail, phishing lures, malware, abusive or harassing messages, or to engage in fraud or illegal activity."
      },
      {
        type: "h2",
        text: "3. Rate Limits and Abuse Prevention"
      },
      {
        type: "p",
        text: "To keep the service reliable for all users, automated rate limits apply to email generation, outbound sending, and contact form submissions. Excessive requests or suspected abuse may result in temporary or permanent blocking."
      },
      {
        type: "h2",
        text: "4. Temporary Nature of Mailboxes"
      },
      {
        type: "p",
        text: "Generated addresses and stored messages are temporary and automatically deleted after the retention window (24 hours by default in our database). GetTempMail is not responsible for missed verification emails, blocked third-party domains, or loss of access to accounts registered with a disposable address."
      },
      {
        type: "h2",
        text: "5. Service Availability and Changes"
      },
      {
        type: "p",
        text: "The service is provided on an 'as is' and 'as available' basis. We may update, modify, or discontinue features or supported domains at any time without prior notice."
      },
      {
        type: "h2",
        text: "6. Contact"
      },
      {
        type: "p",
        text: "If you have questions about these Terms and Conditions, please contact us via our Contact page."
      }
    ]
  },

  "cookie-policy": {
    badge: "Cookie Policy",
    title: "Cookie Policy — Storage & Advertising Disclosures",
    subtitle: "How GetTempMail and third-party partners use browser storage and cookies.",
    lastUpdated: "December 21, 2026",
    metaTitle: "Cookie Policy | GetTempMail",
    metaDescription:
      "Understand how GetTempMail uses essential browser storage and how third-party advertising partners like Google AdSense use cookies.",
    sections: [
      {
        type: "h2",
        text: "1. What Are Cookies and Local Storage?"
      },
      {
        type: "p",
        text: "Cookies are small text files placed on your device by a website or its third-party scripts. Browser localStorage is a similar mechanism that lets a webpage store simple key-value preferences locally in your browser."
      },
      {
        type: "h2",
        text: "2. Essential Storage Used by GetTempMail"
      },
      {
        type: "p",
        text: "GetTempMail stores two functional items in browser localStorage: gettempmail_active_email (to preserve your current disposable email address if you reload the page) and gettempmail_cookie_consent (to remember your cookie banner preference)."
      },
      {
        type: "h2",
        text: "3. Advertising Cookies (Google AdSense)"
      },
      {
        type: "p",
        text: "We partner with Google AdSense to help fund server and maintenance costs. Google and third-party vendors may use cookies (including the DoubleClick/advertising cookie) to display ads based on your visits to this and other websites. Users in regions requiring explicit consent can manage preferences using our Cookie Preferences control or Google's Ad Settings."
      },
      {
        type: "h2",
        text: "4. Managing Cookies in Your Browser"
      },
      {
        type: "p",
        text: "You can clear or block cookies and site storage at any time in your browser settings, or reopen our consent banner using the Cookie Preferences link in the footer."
      }
    ]
  },

  disclaimer: {
    badge: "Disclaimer",
    title: "Disclaimer — Important Limitations & Liability Notice",
    subtitle: "Read these important notices before using disposable email addresses on external websites.",
    lastUpdated: "December 21, 2026",
    metaTitle: "Disclaimer | GetTempMail",
    metaDescription:
      "Read the GetTempMail disclaimer regarding public/unauthenticated inbox risks, non-recovery of expired mail, and third-party services.",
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
        text: "We cannot guarantee that every external website will accept a disposable domain or that all emails will arrive without delay. Once an address or message expires and is purged, it cannot be recovered by our support team."
      },
      {
        type: "h2",
        text: "3. External Links and Educational Content"
      },
      {
        type: "p",
        text: "Articles and guides on GetTempMail are published for general educational and informational purposes. While we strive for accuracy, cybersecurity practices evolve continuously and readers should verify guidance appropriate to their own threat model."
      },
      {
        type: "h2",
        text: "4. Limitation of Liability"
      },
      {
        type: "p",
        text: "To the maximum extent permitted by applicable law, GetTempMail and its operator shall not be liable for any direct, indirect, or incidental damages arising from the use of, or inability to use, this service."
      }
    ]
  },

  "how-it-works": {
    badge: "How It Works",
    title: "How Temporary Email Works — Step by Step",
    subtitle: "A clear explanation of address generation, DNS/SMTP delivery, inbox polling, and automated cleanup.",
    lastUpdated: "December 21, 2026",
    metaTitle: "How Temporary Email Works | GetTempMail",
    metaDescription:
      "Learn how GetTempMail generates disposable email addresses, receives incoming messages via MX/SMTP routing, refreshes live, and purges expired data.",
    sections: [
      {
        type: "h2",
        text: "Step 1: Instant Address Generation"
      },
      {
        type: "p",
        text: "When you open the Home page or click Generate New Address, the frontend calls our /api/email/generate endpoint. The backend generates a randomized 6-character identifier paired with a receiving domain, saves the address record in MongoDB, and returns it to your browser."
      },
      {
        type: "h2",
        text: "Step 2: DNS MX Lookup & Mail Delivery"
      },
      {
        type: "p",
        text: "When you paste that address into an external signup form, the sending website looks up the domain's Mail Exchanger (MX) records in DNS and delivers the email over SMTP to the receiving mail server."
      },
      {
        type: "h2",
        text: "Step 3: Live Inbox Polling & Manual Refresh"
      },
      {
        type: "p",
        text: "Your browser checks /api/messages/:email every 5 seconds while the tab is visible (or whenever you click Refresh). Incoming messages are synced, stored in MongoDB for the active window, and rendered safely as plain text in your inbox list."
      },
      {
        type: "h2",
        text: "Step 4: Automated 24-Hour Cleanup"
      },
      {
        type: "p",
        text: "To prevent stale data buildup, our server periodically deletes generated addresses and stored messages older than 24 hours from our MongoDB database. Because expired messages cannot be restored, copy any verification code or confirmation link you need right away."
      }
    ]
  },

  features: {
    badge: "Platform Features",
    title: "GetTempMail Features — Built for Speed & Clarity",
    subtitle: "Everything included in the GetTempMail workspace without registration barriers.",
    lastUpdated: "December 21, 2026",
    metaTitle: "Features | GetTempMail",
    metaDescription:
      "Explore GetTempMail features including instant disposable email generation, 5-second auto-refresh, manual refresh, outbound test mail, and 24h cleanup.",
    sections: [
      {
        type: "h2",
        text: "1. One-Click Generation & Copy"
      },
      {
        type: "p",
        text: "A fresh address is ready the moment you visit the Home page, with dedicated Copy and Generate New Address buttons and clean keyboard accessibility."
      },
      {
        type: "h2",
        text: "2. Live Auto-Refresh & Manual Refresh"
      },
      {
        type: "p",
        text: "The inbox automatically polls for incoming emails every 5 seconds while your tab is active and includes a manual Refresh button when you want an immediate check."
      },
      {
        type: "h2",
        text: "3. Outbound Test Composer"
      },
      {
        type: "p",
        text: "Use the Compose & Send panel to send rate-limited test emails from your active temporary address for workflow verification."
      },
      {
        type: "h2",
        text: "4. Automated Database Cleanup"
      },
      {
        type: "p",
        text: "Stored addresses and messages older than 24 hours are automatically purged from our MongoDB database."
      }
    ]
  },

  "privacy-guide": {
    badge: "Privacy Guide",
    title: "Email Privacy Guide — Practical Habits for Everyday Users",
    subtitle: "Actionable steps to minimize tracking, reduce spam, and keep your primary email safe.",
    lastUpdated: "December 21, 2026",
    metaTitle: "Email Privacy Guide | GetTempMail",
    metaDescription:
      "Learn practical email privacy habits: separating disposable signups, blocking tracking pixels, auditing account permissions, and using unique passwords.",
    sections: [
      {
        type: "h2",
        text: "1. Separate High-Trust and Low-Trust Accounts"
      },
      {
        type: "p",
        text: "Reserve your primary personal email for banking, healthcare, work, and family. Use a disposable address or an email alias for one-off downloads, surveys, and unfamiliar trial sites."
      },
      {
        type: "h2",
        text: "2. Disable Automatic Remote Image Loading"
      },
      {
        type: "p",
        text: "Many promotional emails include hidden 1x1 remote images that tell the sender when you opened the message. Setting your main email client to ask before loading remote images stops most passive open tracking."
      },
      {
        type: "h2",
        text: "3. Use a Password Manager & MFA"
      },
      {
        type: "p",
        text: "Because an email address is often the username for dozens of services, reusing passwords creates severe risk if any single website is breached. Always pair unique passwords with multi-factor authentication on critical accounts."
      }
    ]
  },

  "use-cases": {
    badge: "Use Cases",
    title: "Common Use Cases for Disposable Email Addresses",
    subtitle: "Where temporary mailboxes help—and where permanent email remains essential.",
    lastUpdated: "December 21, 2026",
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
        text: "Engineers and QA analysts need unique email addresses to test account verification, welcome templates, and notification flows without filling company inboxes with test data."
      },
      {
        type: "h2",
        text: "2. Gated Ebooks, Checklists, and Coupons"
      },
      {
        type: "p",
        text: "When a site requires email confirmation just to send a single PDF link or one-time coupon, a disposable inbox lets you receive the link without ongoing newsletter follow-ups."
      },
      {
        type: "h2",
        text: "3. Public Wi-Fi & Short-Term Trials"
      },
      {
        type: "p",
        text: "Use a temporary address for guest Wi-Fi portals or brief product trials where you do not want long-term marketing communications."
      }
    ]
  },

  "email-security-guide": {
    badge: "Security Guide",
    title: "Email Security Guide — Spotting Phishing & Protecting Accounts",
    subtitle: "How to recognize suspicious messages, avoid malicious attachments, and harden your primary inbox.",
    lastUpdated: "December 21, 2026",
    metaTitle: "Email Security Guide | GetTempMail",
    metaDescription:
      "Learn how to spot phishing emails, inspect sender domains, handle suspicious attachments safely, and protect your primary email account.",
    sections: [
      {
        type: "h2",
        text: "1. Inspect the Actual Sender Domain"
      },
      {
        type: "p",
        text: "Phishing campaigns frequently set a familiar brand name as the display name while sending from an unrelated domain. Always check the full email address after the '@' symbol before trusting a message."
      },
      {
        type: "h2",
        text: "2. Verify Urgent Requests Independently"
      },
      {
        type: "p",
        text: "Attackers create artificial urgency—claiming an account is suspended or a payment failed—to push you into clicking a spoofed login page. Instead of clicking links in an unexpected alert, type the service's official address directly into your browser."
      },
      {
        type: "h2",
        text: "3. Treat Unexpected Attachments with Caution"
      },
      {
        type: "p",
        text: "Never open unexpected archive files, executables, or macro-enabled documents claiming to be invoices or shipping notices from unfamiliar senders."
      }
    ]
  }
};
