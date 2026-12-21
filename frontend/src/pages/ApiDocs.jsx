import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Code, Server, Cpu, Copy, Check, ChevronRight } from "lucide-react";
import { applyPageSeo } from "../utils/seo";

const CODE_SNIPPETS = {
  curl: `# 1. Generate a new temporary email address + session token
curl -X GET "https://gettempmail.in/api/email/generate"

# Example response:
# { "_id": "...", "address": "abc123@guerrillamailblock.com", "accessToken": "...", "createdAt": "..." }

# 2. Check the inbox using your x-inbox-token header
curl -X GET "https://gettempmail.in/api/messages/abc123@guerrillamailblock.com" \\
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
console.log("Messages:", messages);`,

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
        "Reference documentation for GetTempMail REST endpoints: generate temporary email addresses and fetch inbox messages in QA and test workflows.",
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
          Reference endpoints for generating disposable test addresses and reading incoming messages in
          automated QA scripts. Rate limits apply to prevent abuse.
        </p>
      </section>

      <div className="dashboard-grid">
        <div className="dashboard-main">
          <div className="card-container mb-4">
            <h2 className="card-title-inline" style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "12px" }}>
              <Server size={20} className="text-highlight-icon" aria-hidden="true" /> Endpoint Reference
            </h2>
            <p className="article-p-paragraph" style={{ marginBottom: "16px" }}>
              Endpoints return JSON responses over HTTPS. API paths include{" "}
              <code>X-Robots-Tag: noindex, nofollow</code> headers so private test payloads are never
              indexed by search engines.
            </p>

            <div className="endpoint-box">
              <div className="endpoint-row">
                <span className="http-method-badge">GET</span>
                <code>/api/email/generate</code>
              </div>
              <p>Generates a randomized temporary email address and returns the created address object.</p>
            </div>

            <div className="endpoint-box">
              <div className="endpoint-row">
                <span className="http-method-badge">GET</span>
                <code>/api/messages/:email</code>
              </div>
              <p>Retrieves stored and synced incoming messages for the given email address.</p>
            </div>

            <div className="endpoint-box" style={{ marginBottom: 0 }}>
              <div className="endpoint-row">
                <span className="http-method-badge http-post">POST</span>
                <code>/api/messages/send</code>
              </div>
              <p>
                Sends a rate-limited test email. Expects JSON body with <code>from</code>,{" "}
                <code>to</code>, <code>subject</code>, and <code>body</code>.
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
                  <strong>Password Reset Checks</strong>
                  <p>Verify template formatting and token links during automated runs.</p>
                </div>
              </li>
            </ul>
          </div>
        </aside>
      </div>
    </main>
  );
}
