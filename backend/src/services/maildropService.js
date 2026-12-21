import crypto from "node:crypto";

const GRAPHQL_URL = "https://api.maildrop.cc/graphql";

async function queryMaildrop(query, variables = {}, retries = 1) {
  let lastError;
  for (let attempt = 0; attempt <= retries; attempt++) {
    try {
      const res = await fetch(GRAPHQL_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "User-Agent": "GetTempMail/1.0 (+https://gettempmail.in)"
        },
        body: JSON.stringify({ query, variables }),
        signal: AbortSignal.timeout(6000)
      });
      if (!res.ok) {
        throw new Error(`Maildrop HTTP ${res.status}`);
      }
      const json = await res.json();
      if (json.errors?.length) {
        throw new Error(json.errors[0].message || "Maildrop GraphQL error");
      }
      return json.data;
    } catch (err) {
      lastError = err;
    }
  }
  throw lastError;
}

export function createMaildropAddress() {
  const localPart = "gtm" + crypto.randomBytes(5).toString("hex");
  return `${localPart}@maildrop.cc`;
}

export async function fetchMaildropInbox(mailbox) {
  const data = await queryMaildrop(
    `query ($mailbox: String!) {
      inbox(mailbox: $mailbox) {
        id
        headerfrom
        subject
        date
      }
    }`,
    { mailbox }
  );
  return Array.isArray(data?.inbox) ? data.inbox : [];
}

export async function fetchMaildropMessageDetail(mailbox, id) {
  const data = await queryMaildrop(
    `query ($mailbox: String!, $id: String!) {
      message(mailbox: $mailbox, id: $id) {
        id
        headerfrom
        subject
        date
        html
        data
      }
    }`,
    { mailbox, id }
  );
  return data?.message || null;
}

export function extractBodyFromRawData(rawData) {
  if (!rawData || typeof rawData !== "string") return "";
  const sepIndex = rawData.indexOf("\r\n\r\n");
  if (sepIndex !== -1) {
    return rawData.slice(sepIndex + 4).trim();
  }
  const lfIndex = rawData.indexOf("\n\n");
  if (lfIndex !== -1) {
    return rawData.slice(lfIndex + 2).trim();
  }
  return "";
}
