const BASE_URL = "https://api.internal.temp-mail.io/api/v3";

async function fetchJsonWithRetry(url, options = {}, retries = 1) {
  let lastError;
  for (let attempt = 0; attempt <= retries; attempt++) {
    try {
      const res = await fetch(url, {
        ...options,
        headers: {
          "Content-Type": "application/json",
          "User-Agent": "GetTempMail/1.0 (+https://gettempmail.in)",
          ...(options.headers || {})
        },
        signal: AbortSignal.timeout(6000)
      });
      if (!res.ok) {
        throw new Error(`temp-mail.io HTTP ${res.status}`);
      }
      return await res.json();
    } catch (err) {
      lastError = err;
    }
  }
  throw lastError;
}

export async function createTempMailIoAddress() {
  const data = await fetchJsonWithRetry(`${BASE_URL}/email/new`, {
    method: "POST",
    body: JSON.stringify({ min_name_length: 8, max_name_length: 10 })
  });
  if (!data?.email) {
    throw new Error("temp-mail.io returned an invalid mailbox response");
  }
  return {
    address: String(data.email).trim().toLowerCase(),
    token: String(data.token || "")
  };
}

export async function fetchTempMailIoMessages(email) {
  const data = await fetchJsonWithRetry(
    `${BASE_URL}/email/${encodeURIComponent(email)}/messages`,
    { method: "GET" }
  );
  return Array.isArray(data) ? data : [];
}
