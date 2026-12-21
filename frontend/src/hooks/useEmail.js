import { useState, useCallback } from "react";
import API from "../services/api";

const STORAGE_KEY = "gettempmail_active_email";

function readSavedEmail() {
  if (typeof window === "undefined") return "";
  try {
    return window.localStorage.getItem(STORAGE_KEY) || "";
  } catch {
    return "";
  }
}

export default function useEmail() {
  const [email, setEmail] = useState(() => readSavedEmail());
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState("");

  const generateEmail = useCallback(async () => {
    setIsGenerating(true);
    setError("");
    try {
      const res = await API.get("/email/generate");
      const address = res.data?.address || "";
      setEmail(address);
      if (typeof window !== "undefined" && address) {
        try {
          window.localStorage.setItem(STORAGE_KEY, address);
        } catch {
          // Ignore storage quota or privacy mode errors
        }
      }
      return address;
    } catch (err) {
      setError(err?.response?.data?.error || "Unable to generate a temporary email right now.");
      return "";
    } finally {
      setIsGenerating(false);
    }
  }, []);

  const ensureEmail = useCallback(async () => {
    const existing = readSavedEmail();
    if (existing) {
      setEmail(existing);
      return existing;
    }
    return generateEmail();
  }, [generateEmail]);

  return { email, generateEmail, ensureEmail, isGenerating, error };
}
