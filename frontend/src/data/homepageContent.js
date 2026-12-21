export const homepageContent = {
  whatIsTempMail: {
    badge: "Overview",
    title: "What is Temporary Email?",
    lead: "A temporary email address—sometimes called a disposable or throwaway address—is a short-lived mailbox created for one-time or short-term online tasks so you do not have to hand over your primary personal or work email.",
    paragraphs: [
      "Every week, routine online actions ask for an email address: downloading a whitepaper, signing up for a community forum, checking a software demo, or unlocking guest Wi-Fi. When you enter your real address into every form, it often ends up on automated promotional lists, customer data platforms, or third-party breach dumps.",
      "A temporary mailbox separates low-trust or single-use signups from your permanent inbox. You receive the confirmation link, verification code, or attachment you need right away, while your real address stays reserved for banking, work, family, and accounts you intend to keep long term."
    ],
    highlights: [
      {
        title: "No Account Registration",
        description: "Generate an inbox immediately without entering your name, phone number, or password."
      },
      {
        title: "Clean Primary Inbox",
        description: "Keep newsletters, trial follow-ups, and promotional blasts away from your personal email."
      },
      {
        title: "Clear Separation of Identity",
        description: "Avoid linking everyday one-off signups to the primary email tied to your financial and personal accounts."
      }
    ]
  },

  howItWorks: {
    badge: "Architecture",
    title: "How Does Temporary Email Work?",
    lead: "Behind a simple interface, temporary email combines standard Domain Name System (DNS) mail routing with short-lived inbox storage.",
    paragraphs: [
      "When you open GetTempMail, the application requests a newly generated random local-part paired with an active receiving domain. Because that domain publishes Mail Exchanger (MX) records pointing to receiving mail servers, external senders can route standard SMTP messages to it just like any regular email address.",
      "As soon as a website sends a verification email or one-time passcode, our inbox endpoint checks for incoming mail and displays the sender, subject, timestamp, and message text directly in your browser. In our database, generated addresses and stored messages are scheduled for automated cleanup after 24 hours."
    ],
    steps: [
      {
        step: "01",
        title: "Address Provisioning",
        description: "Our generator creates a randomized address on a receiving domain without asking for personal details."
      },
      {
        step: "02",
        title: "SMTP Routing & Sync",
        description: "Incoming messages sent to that domain are accepted by the mail server and retrieved for your active inbox."
      },
      {
        step: "03",
        title: "Scheduled Expiry",
        description: "Stored addresses and messages in our database are automatically purged after 24 hours."
      }
    ]
  },

  howToUse: {
    badge: "Quick Start",
    title: "How to Use GetTempMail?",
    lead: "You can start receiving verification emails in under ten seconds using the workspace at the top of this page.",
    steps: [
      {
        step: "1",
        title: "Copy Your Generated Address",
        description: "A disposable address is created for you as soon as the page loads. Click the Copy button or tap the address field to copy it to your clipboard."
      },
      {
        step: "2",
        title: "Paste It Into the Signup Form",
        description: "Use the copied address on any trial, forum, or download form that requires email verification—never for sensitive accounts."
      },
      {
        step: "3",
        title: "Read Incoming Mail Live",
        description: "Keep this tab open. Incoming Messages checks every 5 seconds automatically, or you can click Refresh to check immediately."
      },
      {
        step: "4",
        title: "Switch or Discard Anytime",
        description: "Click Generate New Address whenever you want a fresh mailbox for a different site or testing run."
      }
    ]
  },

  benefits: {
    badge: "Advantages",
    title: "Benefits of Temporary Email",
    lead: "Using a disposable address selectively is a practical everyday habit for reducing inbox clutter and limiting unnecessary data exposure.",
    items: [
      {
        title: "Reduces Unwanted Marketing Mail",
        description: "Single-use downloads and coupon gates often add your address to drip campaigns. Sending those confirmations to a temporary inbox stops follow-up clutter before it starts."
      },
      {
        title: "Limits Exposure in Third-Party Breaches",
        description: "Smaller forums and promotional sites are frequent targets for credential leaks. If a site you rarely visit is breached, your primary email address is not part of that leaked list."
      },
      {
        title: "Faster QA and Software Testing",
        description: "Developers and testers can spin up fresh recipient addresses in seconds to verify signup flows, password reset templates, and transactional delivery without creating dummy permanent accounts."
      },
      {
        title: "Zero Maintenance Overhead",
        description: "There are no passwords to remember, no folders to organize, and no unsubscribe links to hunt down once you finish your task."
      }
    ]
  },

  comparison: {
    badge: "Comparison",
    title: "Temporary Email vs Permanent Email",
    lead: "Disposable and permanent email services solve very different problems. Knowing when to use each prevents accidental lockouts.",
    rows: [
      {
        feature: "Setup & Registration",
        temp: "Instant; no signup, phone number, or password required",
        permanent: "Requires account creation, password, and often phone verification"
      },
      {
        feature: "Inbox Lifespan",
        temp: "Short-lived (purged automatically after 24 hours in our database)",
        permanent: "Long-term archival storage controlled by your account"
      },
      {
        feature: "Account Recovery",
        temp: "Not suitable; once expired or switched, messages cannot be restored",
        permanent: "Supports long-term password resets, 2FA recovery, and receipts"
      },
      {
        feature: "Access Model",
        temp: "Unauthenticated address-based access; treat inbox contents as non-confidential",
        permanent: "Protected by login credentials, MFA, and account security controls"
      },
      {
        feature: "Best Used For",
        temp: "One-time downloads, UI/QA testing, non-critical trials, public Wi-Fi portals",
        permanent: "Banking, taxes, healthcare, work, cloud storage, and primary social accounts"
      }
    ]
  },

  useCases: {
    badge: "Real-World Scenarios",
    title: "Common Use Cases of Temporary Email",
    lead: "Here are practical situations where a short-lived inbox saves time and protects your primary email address.",
    items: [
      {
        title: "Downloading Ebooks, Templates, and Tools",
        description: "Receive one-time download links for PDFs, whitepapers, or starter templates without subscribing to ongoing sales sequences."
      },
      {
        title: "Software & QA Testing Workflows",
        description: "Verify multi-user registration, onboarding emails, and notification triggers during web or mobile app development."
      },
      {
        title: "Evaluating Free Trials & Demos",
        description: "Try out an unfamiliar SaaS product or online utility before deciding whether it deserves your permanent work or personal address."
      },
      {
        title: "Public Wi-Fi & Event Check-In Forms",
        description: "Complete captive-portal email prompts at cafes, airports, or conferences without adding your main address to local marketing lists."
      },
      {
        title: "Participating in One-Off Forums or Polls",
        description: "Confirm an account to read a thread or post a single question while keeping your personal identity separate."
      }
    ]
  },

  securityTips: {
    badge: "Best Practices",
    title: "Email Privacy and Security Tips",
    lead: "A temporary inbox is only one layer of safer online habits. Combine it with these practical precautions.",
    tips: [
      {
        title: "Disable Automatic Remote Images in Your Main Client",
        description: "Marketing newsletters often embed tiny 1x1 remote images (tracking pixels) that notify senders when and from what IP range a message is opened."
      },
      {
        title: "Use Unique Passwords Everywhere",
        description: "Even when signing up with a disposable email, never reuse a password from your banking, primary email, or work accounts."
      },
      {
        title: "Verify Sender Domains Carefully",
        description: "Phishing emails frequently spoof display names. Always inspect the full sender domain and avoid clicking urgent links without checking the destination URL."
      },
      {
        title: "Turn On MFA on Important Accounts",
        description: "Protect your permanent email and financial accounts with app-based two-factor authentication or hardware security keys."
      }
    ]
  },

  limitations: {
    badge: "Important Caveats",
    title: "Limitations of Temporary Email",
    lead: "Being transparent about what temporary email cannot do is essential for avoiding lost accounts or exposed data.",
    items: [
      {
        title: "Never Use for Banking, Government, or Recovery Accounts",
        description: "Because temporary mailboxes expire automatically and are not backed by long-term credentials, you will lose access to future password resets, tax notices, or security alerts."
      },
      {
        title: "Not Intended for Confidential Information",
        description: "Disposable addresses do not require a user password or end-to-end encryption. Do not receive private legal documents, medical files, or sensitive financial codes here."
      },
      {
        title: "Some Websites Block Disposable Domains",
        description: "Major social networks, payment processors, and some SaaS platforms maintain blocklists of known disposable domains to prevent automated abuse."
      },
      {
        title: "Third-Party Upstream Retention May Differ",
        description: "While GetTempMail purges stored records in its database after 24 hours, addresses routed through external receiving domains are also subject to those upstream providers' technical handling."
      }
    ]
  },

  faqs: [
    {
      q: "What is a temporary email address and why would I use one?",
      a: "A temporary email address is a disposable mailbox you can use for short-term tasks such as verifying a download link or testing an app signup without exposing your personal inbox to follow-up marketing emails."
    },
    {
      q: "How long do generated addresses and emails stay stored?",
      a: "GetTempMail runs an automated cleanup task that deletes generated addresses and stored messages from our database after 24 hours. Because we cannot restore expired records, you should save anything important elsewhere right away."
    },
    {
      q: "Can I manually refresh the inbox or does it update automatically?",
      a: "Both. The Incoming Messages panel checks for new mail every 5 seconds while the browser tab is active, and you can click the Refresh button at any time for an immediate check."
    },
    {
      q: "Can I send emails using GetTempMail?",
      a: "Yes. The Compose & Send panel lets you send test messages from your active temporary address. Outbound sending is rate-limited and must not be used for spam, phishing, or unsolicited bulk messages."
    },
    {
      q: "Should I use temporary email for banking, shopping receipts, or primary accounts?",
      a: "No. Temporary inboxes are short-lived and unauthenticated. Always use a permanent, password- and MFA-protected email account for banking, government services, long-term purchases, and account recovery."
    },
    {
      q: "Why do some websites reject temporary email addresses?",
      a: "Many platforms block disposable email domains to prevent spam signups or multi-account abuse. If a service you genuinely intend to use long term blocks temporary domains, use a dedicated alias on your permanent email provider instead."
    },
    {
      q: "Are temporary inboxes completely anonymous or private?",
      a: "No tool on the web guarantees total anonymity on its own. While GetTempMail does not ask for your name or phone number, standard web server/proxy logs may record technical request metadata, and disposable mailboxes do not have password protection—so never treat them as confidential storage."
    },
    {
      q: "Is GetTempMail free to use?",
      a: "Yes, GetTempMail is free for visitors and supported by advertising (such as Google AdSense) in accordance with our Privacy Policy and Cookie Policy."
    }
  ]
};
