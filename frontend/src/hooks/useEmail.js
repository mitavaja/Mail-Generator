import { useState, useCallback } from "react";
import API from "../services/api";

const STORAGE_KEY = "gettempmail_active_session";
const MAX_SESSION_AGE_MS = 23 * 60 * 60 * 1000;

function readSavedSession() {
  if (typeof window === "undefined") return { address: "", accessToken: "" };
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return { address: "", accessToken: "" };
    const parsed = JSON.parse(raw);
    const createdAt = Number(parsed?.createdAt || 0);
    const isFresh = createdAt > 0 && Date.now() - createdAt < MAX_SESSION_AGE_MS;
    if (
      parsed?.address &&
      parsed?.accessToken &&
      !parsed.address.endsWith("@guerrillamailblock.com") &&
      !parsed.address.endsWith("@maildrop.cc") &&
      isFresh
    ) {
      return { address: parsed.address, accessToken: parsed.accessToken };
    }
    return { address: "", accessToken: "" };
  } catch {
    return { address: "", accessToken: "" };
  }
}

export default function useEmail() {
  const [session, setSession] = useState(() => readSavedSession());
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState("");

  const generateEmail = useCallback(async () => {
    setIsGenerating(true);
    setError("");
    try {
      const res = await API.get("/email/generate");
      const address = res.data?.address || "";
      const accessToken = res.data?.accessToken || "";
      const next = { address, accessToken, createdAt: Date.now() };
      setSession({ address, accessToken });
      if (typeof window !== "undefined" && address && accessToken) {
        try {
          window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
        } catch {
          // Ignore storage quota or privacy mode errors
        }
      }
      return address;
    } catch (err) {
      setError(
        err?.response?.data?.error ||
          "Unable to generate a temporary email right now. Please try again."
      );
      return "";
    } finally {
      setIsGenerating(false);
    }
  }, []);

  const ensureEmail = useCallback(async () => {
    const existing = readSavedSession();
    if (existing.address && existing.accessToken) {
      setSession(existing);
      return existing.address;
    }
    return generateEmail();
  }, [generateEmail]);

  return {
    email: session.address,
    accessToken: session.accessToken,
    generateEmail,
    ensureEmail,
    isGenerating,
    error
  };
}
