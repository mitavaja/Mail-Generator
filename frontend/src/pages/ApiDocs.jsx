import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Code, Server, Cpu, Copy, Check, ChevronRight, ShieldAlert } from "lucide-react";
import { applyPageSeo } from "../utils/seo";

const CODE_SNIPPETS = {
  curl: `# 1. Generate a new temporary email address + session token
curl -X GET "https://gettempmail.in/api/email/generate"

# Example response:
# { "_id": "...", "address": "...", "accessToken": "...", "createdAt": "..." }

# 2. Check the inbox using your x-inbox-token header
curl -X GET "https://gettempmail.in/api/messages/YOUR_ADDRESS" \\
  -H "x-inbox-token: YOUR_ACCESS_TOKEN"

# 3. Clear all messages in the active inbox
curl -X DELETE "https://gettempmail.in/api/messages/YOUR_ADDRESS" \\
  -H "x-inbox-token: YOUR_ACCESS_TOKEN"`,

  js: `// 1. Generate a temporary email address
const genRes = await fetch("https://gettempmail.in/api/email/generate");
const { address, accessToken } = await genRes.json();
console.log("Temporary email:", address);

// 2. Fetch inbox messages with session token
const msgRes = await fetch(\`https://gettempmail.in/api/messages/\${encodeURIComponent(address)}\`, {
  headers: { "x-inbox-token": accessToken }
});
const messages = await msgRes.json();
console.log("Messages:", messages);

// 3. Delete a single message by ID
if (messages[0]?._id) {
  await fetch(\`https://gettempmail.in/api/messages/\${encodeURIComponent(address)}/\${messages[0]._id}\`, {
    method: "DELETE",
    headers: { "x-inbox-token": accessToken }
  });
}`,

  node: `import axios from "axios";

async function checkTempInbox() {
  const { data } = await axios.get("https://gettempmail.in/api/email/generate");
  const { address, accessToken } = data;
  console.log("Generated address:", address);

  const inbox = await axios.get(
    \`https://gettempmail.in/api/messages/\${encodeURIComponent(address)}\`,
    { headers: { "x-inbox-token": accessToken } }
  );
  console.log("Message count:", inbox.data.length);
}

checkTempInbox();`,

  python: `import requests
from urllib.parse import quote

base_url = "https://gettempmail.in/api"

# 1. Generate address
res = requests.get(f"{base_url}/email/generate", timeout=10)
payload = res.json()
address = payload["address"]
token = payload["accessToken"]

# 2. Fetch messages
inbox = requests.get(
    f"{base_url}/messages/{quote(address)}",
    headers={"x-inbox-token": token},
    timeout=10,
)
print("Inbox messages:", inbox.json())`
};

export default function ApiDocs() {
  const [activeTab, setActiveTab] = useState("curl");
  const [copiedCode, setCopiedCode] = useState(false);

  useEffect(() => {
    return applyPageSeo({
      title: "API Documentation | GetTempMail",
      description:
        "Reference documentation for GetTempMail REST endpoints: generate temporary email addresses, fetch inbox messages, and delete or clear test inboxes in QA workflows.",
      path: "/api-docs"
    });
  }, []);

  const handleCopyCode = async (text) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedCode(true);
      setTimeout(() => setCopiedCode(false), 2000);
    } catch {
      setCopiedCode(false);
    }
  };

  return (
    <main className="dashboard-layout">
      <nav className="breadcrumb-nav" aria-label="Breadcrumb">
        <Link to="/">Home</Link>
        <ChevronRight size={12} className="breadcrumb-sep" aria-hidden="true" />
        <span aria-current="page">API Docs</span>
      </nav>

      <section className="blog-hero-section card-container premium-email-card">
        <span className="logo-badge" style={{ marginBottom: "12px", display: "inline-block" }}>
          Developer Reference
        </span>
        <h1 className="page-hero-title">
          GetTempMail <span className="text-highlight">API Docs</span>
        </h1>
        <p className="page-hero-subtitle">
          Reference endpoints for generating disposable test addresses, reading sanitized incoming
          messages, and clearing test inboxes in automated QA scripts. Rate limits apply.
        </p>
      </section>

      <div className="dashboard-grid">
        <div className="dashboard-main">
          <div className="card-container mb-4">
            <h2 className="card-title-inline" style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "12px" }}>
              <Server size={20} className="text-highlight-icon" aria-hidden="true" /> Endpoint Reference
            </h2>
            <p className="article-p-paragraph" style={{ marginBottom: "16px" }}>
              All endpoints return JSON over HTTPS and include{" "}
              <code>X-Robots-Tag: noindex, nofollow</code> headers so test payloads are never indexed.
              Inbox endpoints require the <code>x-inbox-token</code> header returned when the address
              was generated.
            </p>

            <div className="endpoint-box">
              <div className="endpoint-row">
                <span className="http-method-badge">GET</span>
                <code>/api/email/generate</code>
              </div>
              <p>
                Provisions a temporary email address and returns <code>address</code>,{" "}
                <code>accessToken</code>, and <code>createdAt</code> (rate limit: 60 requests / 15 min).
              </p>
            </div>

            <div className="endpoint-box">
              <div className="endpoint-row">
                <span className="http-method-badge">GET</span>
                <code>/api/messages/:email</code>
              </div>
              <p>
                Syncs and returns stored messages (<code>body</code>, sanitized <code>htmlBody</code>,{" "}
                <code>rawSource</code>, and <code>blockedTrackers</code>) for the authenticated{" "}
                <code>x-inbox-token</code> session (rate limit: 30 requests / min).
              </p>
            </div>

            <div className="endpoint-box">
              <div className="endpoint-row">
                <span className="http-method-badge http-delete">DELETE</span>
                <code>/api/messages/:email/:id</code>
              </div>
              <p>
                Deletes a single message by MongoDB ID for the authenticated inbox session and
                prevents re-syncing it from upstream.
              </p>
            </div>

            <div className="endpoint-box" style={{ marginBottom: 0 }}>
              <div className="endpoint-row">
                <span className="http-method-badge http-delete">DELETE</span>
                <code>/api/messages/:email</code>
              </div>
              <p>
                Clears all messages in the authenticated inbox session and returns{" "}
                <code>deletedCount</code>.
              </p>
            </div>
          </div>

          <div className="card-container mb-4">
            <h2 className="card-title-inline" style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "12px" }}>
              <Code size={20} className="text-highlight-icon" aria-hidden="true" /> Code Examples
            </h2>

            <div className="code-tabs-list">
              <button type="button" onClick={() => setActiveTab("curl")} className={`code-tab-btn ${activeTab === "curl" ? "code-tab-btn-active" : ""}`}>cURL</button>
              <button type="button" onClick={() => setActiveTab("js")} className={`code-tab-btn ${activeTab === "js" ? "code-tab-btn-active" : ""}`}>JavaScript</button>
              <button type="button" onClick={() => setActiveTab("node")} className={`code-tab-btn ${activeTab === "node" ? "code-tab-btn-active" : ""}`}>Node.js</button>
              <button type="button" onClick={() => setActiveTab("python")} className={`code-tab-btn ${activeTab === "python" ? "code-tab-btn-active" : ""}`}>Python</button>
            </div>

            <div style={{ position: "relative" }}>
              <button
                type="button"
                onClick={() => handleCopyCode(CODE_SNIPPETS[activeTab])}
                className="copy-code-btn"
              >
                {copiedCode ? <Check size={14} style={{ color: "var(--success)" }} aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}
                {copiedCode ? "Copied" : "Copy"}
              </button>
              <pre className="code-snippet-pre">
                <code>{CODE_SNIPPETS[activeTab]}</code>
              </pre>
            </div>
          </div>
        </div>

        <aside className="dashboard-sidebar">
          <div className="info-card">
            <h2 className="sidebar-title">
              <Cpu size={18} className="text-highlight-icon" aria-hidden="true" />
              QA Use Cases
            </h2>
            <ul className="feature-list">
              <li>
                <span className="feature-marker">&#10003;</span>
                <div>
                  <strong>Signup Verification Tests</strong>
                  <p>Check activation emails in staging environments without cluttering team accounts.</p>
                </div>
              </li>
              <li>
                <span className="feature-marker">&#10003;</span>
                <div>
                  <strong>HTML &amp; MIME Inspection</strong>
                  <p>Verify sanitized HTML output, subject decoding, and raw RFC 5322 headers.</p>
                </div>
              </li>
            </ul>
          </div>

          <div className="info-card info-card-compact" style={{ borderLeft: "4px solid var(--warning)" }}>
            <h4>
              <ShieldAlert size={16} style={{ color: "var(--warning)" }} aria-hidden="true" /> Receive-Only Policy
            </h4>
            <p className="privacy-note">
              Public outbound sending (<code>POST /api/messages/send</code>) is disabled and returns
              HTTP 403 to prevent spam and relay abuse.
            </p>
          </div>
        </aside>
      </div>
    </main>
  );
}
