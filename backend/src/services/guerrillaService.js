const BASE_URL = "https://api.guerrillamail.com/ajax.php";

async function fetchWithRetry(url, retries = 1) {
  let lastError;
  for (let attempt = 0; attempt <= retries; attempt++) {
    try {
      const res = await fetch(url, {
        headers: {
          "User-Agent": "GetTempMail/1.0 (+https://gettempmail.in)"
        },
        signal: AbortSignal.timeout(6000)
      });
      if (!res.ok) {
        throw new Error(`Upstream HTTP ${res.status}`);
      }
      return await res.json();
    } catch (err) {
      lastError = err;
    }
  }
  throw lastError;
}

export async function createGuerrillaMailbox() {
  const data = await fetchWithRetry(`${BASE_URL}?f=get_email_address`, 1);
  if (!data?.email_addr || !data?.sid_token) {
    throw new Error("Upstream provider returned an invalid mailbox response");
  }
  return {
    address: String(data.email_addr).toLowerCase(),
    sidToken: String(data.sid_token)
  };
}

export async function fetchGuerrillaMessages(sidToken) {
  if (!sidToken) {
    throw new Error("Missing upstream session token");
  }
  const listData = await fetchWithRetry(
    `${BASE_URL}?f=get_email_list&offset=0&sid_token=${encodeURIComponent(sidToken)}`,
    1
  );
  const items = Array.isArray(listData?.list) ? listData.list : [];
  return items;
}

export async function fetchGuerrillaMessageDetail(sidToken, mailId) {
  const detail = await fetchWithRetry(
    `${BASE_URL}?f=fetch_email&email_id=${encodeURIComponent(String(mailId))}&sid_token=${encodeURIComponent(sidToken)}`,
    1
  );
  return detail;
}
