import React, { useEffect, useState, useCallback, useRef, useMemo } from "react";
import API from "../services/api";
import MailItem from "./MailItem";
import {
  Inbox as InboxIcon,
  Radio,
  RefreshCw,
  AlertTriangle,
  Trash2,
  Search,
  Volume2,
  VolumeX,
  Bell,
  BellOff,
  X
} from "lucide-react";
import { analyzeEmailSafety, playNewEmailChime } from "../utils/emailSafety";

const SOUND_PREF_KEY = "gettempmail_sound_enabled";
const NOTIFY_PREF_KEY = "gettempmail_notify_enabled";

function readBoolPref(key, fallback) {
  if (typeof window === "undefined") return fallback;
  try {
    const val = window.localStorage.getItem(key);
    if (val === null) return fallback;
    return val === "true";
  } catch {
    return fallback;
  }
}

export default function Inbox({ email, accessToken, onSessionExpired }) {
  const [messages, setMessages] = useState([]);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [isClearing, setIsClearing] = useState(false);
  const [confirmClear, setConfirmClear] = useState(false);
  const [providerError, setProviderError] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [activeFilter, setActiveFilter] = useState("all"); // "all" | "otp" | "links" | "flagged"
  const [soundEnabled, setSoundEnabled] = useState(() => readBoolPref(SOUND_PREF_KEY, true));
  const [notifyEnabled, setNotifyEnabled] = useState(() => readBoolPref(NOTIFY_PREF_KEY, false));

  const isFetchingRef = useRef(false);
  const knownIdsRef = useRef(new Set());
  const initialLoadedForRef = useRef("");

  const notifyOnNewMessages = useCallback(
    (incomingList) => {
      if (!Array.isArray(incomingList)) return;

      const isInitialForAddress = initialLoadedForRef.current !== email;
      if (isInitialForAddress) {
        initialLoadedForRef.current = email;
        knownIdsRef.current = new Set(incomingList.map((m) => String(m._id || m.externalId || "")));
        return;
      }

      const newlyArrived = [];
      for (const item of incomingList) {
        const key = String(item._id || item.externalId || "");
        if (key && !knownIdsRef.current.has(key)) {
          knownIdsRef.current.add(key);
          newlyArrived.push(item);
        }
      }

      if (newlyArrived.length === 0) return;

      if (soundEnabled) {
        playNewEmailChime();
      }

      if (
        notifyEnabled &&
        typeof window !== "undefined" &&
        "Notification" in window &&
        window.Notification.permission === "granted"
      ) {
        const latest = newlyArrived[0];
        try {
          new window.Notification(latest.subject || "New Temporary Email", {
            body: `From: ${latest.from || "Unknown Sender"}`,
            icon: "/favicon.svg",
            tag: `gettempmail-${latest._id || Date.now()}`
          });
        } catch {
          // Ignore notification construction errors in restricted contexts
        }
      }
    },
    [email, soundEnabled, notifyEnabled]
  );

  const fetchInbox = useCallback(
    async (showSpinner = false) => {
      if (!email || !accessToken) return;
      if (isFetchingRef.current) return;

      isFetchingRef.current = true;
      if (showSpinner) setIsRefreshing(true);

      try {
        const res = await API.get(`/messages/${encodeURIComponent(email)}`, {
          headers: { "x-inbox-token": accessToken }
        });
        const list = Array.isArray(res.data) ? res.data : [];
        setMessages(list);
        notifyOnNewMessages(list);
        setProviderError("");
      } catch (err) {
        const status = err?.response?.status;
        if (status === 401 || status === 403) {
          setProviderError("Inbox session expired. Generating a fresh temporary address...");
          if (typeof onSessionExpired === "function") {
            onSessionExpired();
          }
        } else if (status === 503 || err?.response?.data?.providerUnavailable) {
          setProviderError(
            err?.response?.data?.error ||
              "Upstream email provider is temporarily unreachable. Please try refreshing shortly."
          );
        } else {
          setProviderError("Unable to check incoming messages right now.");
        }
      } finally {
        isFetchingRef.current = false;
        if (showSpinner) setIsRefreshing(false);
      }
    },
    [email, accessToken, onSessionExpired, notifyOnNewMessages]
  );

  useEffect(() => {
    if (!email || !accessToken) return;

    let isMounted = true;
    const loadInitial = async () => {
      if (isFetchingRef.current) return;
      isFetchingRef.current = true;
      try {
        const res = await API.get(`/messages/${encodeURIComponent(email)}`, {
          headers: { "x-inbox-token": accessToken }
        });
        if (isMounted) {
          const list = Array.isArray(res.data) ? res.data : [];
          setMessages(list);
          setConfirmClear(false);
          notifyOnNewMessages(list);
          setProviderError("");
        }
      } catch (err) {
        if (!isMounted) return;
        const status = err?.response?.status;
        if (status === 401 || status === 403) {
          if (typeof onSessionExpired === "function") {
            onSessionExpired();
          }
        } else {
          setProviderError(
            err?.response?.data?.error ||
              "Upstream email provider is temporarily unreachable. Please try refreshing shortly."
          );
        }
      } finally {
        isFetchingRef.current = false;
      }
    };

    loadInitial();

    const interval = setInterval(() => {
      if (typeof document !== "undefined" && document.hidden) return;
      fetchInbox(false);
    }, 5000);

    const handleVisibilityChange = () => {
      if (!document.hidden) {
        fetchInbox(false);
      }
    };

    document.addEventListener("visibilitychange", handleVisibilityChange);

    return () => {
      isMounted = false;
      clearInterval(interval);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, [email, accessToken, fetchInbox, onSessionExpired, notifyOnNewMessages]);

  const handleToggleSound = () => {
    setSoundEnabled((prev) => {
      const next = !prev;
      try {
        window.localStorage.setItem(SOUND_PREF_KEY, String(next));
      } catch {
        // Ignore storage errors
      }
      if (next) playNewEmailChime();
      return next;
    });
  };

  const handleToggleNotifications = async () => {
    if (typeof window === "undefined" || !("Notification" in window)) return;

    if (!notifyEnabled) {
      let perm = window.Notification.permission;
      if (perm === "default") {
        perm = await window.Notification.requestPermission().catch(() => "denied");
      }
      const allowed = perm === "granted";
      setNotifyEnabled(allowed);
      try {
        window.localStorage.setItem(NOTIFY_PREF_KEY, String(allowed));
      } catch {
        // Ignore storage errors
      }
    } else {
      setNotifyEnabled(false);
      try {
        window.localStorage.setItem(NOTIFY_PREF_KEY, "false");
      } catch {
        // Ignore storage errors
      }
    }
  };

  const handleDeleteMessage = async (id) => {
    if (!email || !accessToken || !id) return;
    try {
      await API.delete(`/messages/${encodeURIComponent(email)}/${encodeURIComponent(id)}`, {
        headers: { "x-inbox-token": accessToken }
      });
      setMessages((prev) => prev.filter((m) => m._id !== id));
    } catch {
      setProviderError("Unable to delete the selected message right now.");
    }
  };

  const handleClearInbox = async () => {
    if (!email || !accessToken || messages.length === 0) return;
    if (!confirmClear) {
      setConfirmClear(true);
      setTimeout(() => setConfirmClear(false), 4000);
      return;
    }

    setIsClearing(true);
    try {
      await API.delete(`/messages/${encodeURIComponent(email)}`, {
        headers: { "x-inbox-token": accessToken }
      });
      setMessages([]);
      setConfirmClear(false);
    } catch {
      setProviderError("Unable to clear the inbox right now.");
    } finally {
      setIsClearing(false);
    }
  };

  const filteredMessages = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return messages.filter((msg) => {
      if (q) {
        const hay = `${msg.from || ""} ${msg.subject || ""} ${msg.body || ""}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }

      if (activeFilter !== "all") {
        const safety = analyzeEmailSafety(msg);
        if (activeFilter === "otp" && safety.otpCodes.length === 0) return false;
        if (activeFilter === "links" && safety.links.length === 0) return false;
        if (activeFilter === "flagged" && safety.riskLevel === "low") return false;
      }

      return true;
    });
  }, [messages, searchQuery, activeFilter]);

  return (
    <div className="card-container premium-inbox-card">
      <div className="card-header-flex mb-4">
        <div className="header-title-wrapper">
          <div className="title-icon-pill">
            <InboxIcon size={18} className="text-highlight-icon" aria-hidden="true" />
          </div>
          <div>
            <h3 className="card-title-inline">
              Incoming Messages
              {messages.length > 0 && (
                <span className="count-badge">{messages.length}</span>
              )}
            </h3>
            <p className="card-subtitle">Received mails appear automatically or on manual refresh</p>
          </div>
        </div>

        <div className="inbox-header-controls">
          <button
            type="button"
            className={`btn-inbox-icon-toggle ${soundEnabled ? "toggle-active" : ""}`}
            onClick={handleToggleSound}
            title={soundEnabled ? "Mute new email chime" : "Enable new email chime"}
            aria-pressed={soundEnabled}
            aria-label={soundEnabled ? "Mute new email sound" : "Enable new email sound"}
          >
            {soundEnabled ? <Volume2 size={14} aria-hidden="true" /> : <VolumeX size={14} aria-hidden="true" />}
          </button>

          <button
            type="button"
            className={`btn-inbox-icon-toggle ${notifyEnabled ? "toggle-active" : ""}`}
            onClick={handleToggleNotifications}
            title={notifyEnabled ? "Disable browser notifications" : "Enable browser notifications"}
            aria-pressed={notifyEnabled}
            aria-label={notifyEnabled ? "Disable browser notifications" : "Enable browser notifications"}
          >
            {notifyEnabled ? <Bell size={14} aria-hidden="true" /> : <BellOff size={14} aria-hidden="true" />}
          </button>

          {messages.length > 0 && (
            <button
              type="button"
              className={`btn-inbox-clear ${confirmClear ? "btn-inbox-clear-confirm" : ""}`}
              onClick={handleClearInbox}
              disabled={isClearing}
              title="Delete all messages in this inbox"
            >
              <Trash2 size={14} aria-hidden="true" />
              <span>{isClearing ? "Clearing..." : confirmClear ? "Confirm Clear" : "Clear"}</span>
            </button>
          )}

          <button
            type="button"
            className="btn-inbox-refresh"
            onClick={() => fetchInbox(true)}
            disabled={!email || !accessToken || isRefreshing}
            title="Refresh inbox now"
          >
            <RefreshCw size={14} className={isRefreshing ? "spin-animation" : ""} aria-hidden="true" />
            <span>{isRefreshing ? "Checking..." : "Refresh"}</span>
          </button>
          <div className="live-listener-pill">
            <Radio size={14} className="pulse-network" aria-hidden="true" />
            <span>Live</span>
          </div>
        </div>
      </div>

      {/* Inbox Search & Filter */}
      {messages.length > 0 && (
        <div className="inbox-filter-bar">
          <div className="inbox-search-wrap">
            <Search size={14} className="inbox-search-icon" aria-hidden="true" />
            <label htmlFor="inbox-search-input" className="sr-only">
              Search incoming emails
            </label>
            <input
              id="inbox-search-input"
              type="text"
              className="inbox-search-input"
              placeholder="Search sender, subject, or content..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            {searchQuery && (
              <button
                type="button"
                className="inbox-search-clear"
                onClick={() => setSearchQuery("")}
                aria-label="Clear inbox search"
              >
                <X size={13} aria-hidden="true" />
              </button>
            )}
          </div>

          <div className="inbox-filter-pills" role="group" aria-label="Filter inbox messages">
            {[
              { id: "all", label: "All" },
              { id: "otp", label: "OTP / Codes" },
              { id: "links", label: "Has Links" },
              { id: "flagged", label: "Flagged" }
            ].map((pill) => (
              <button
                key={pill.id}
                type="button"
                className={`inbox-filter-pill ${activeFilter === pill.id ? "inbox-filter-pill-active" : ""}`}
                onClick={() => setActiveFilter(pill.id)}
              >
                {pill.label}
              </button>
            ))}
          </div>
        </div>
      )}

      {providerError && (
        <div className="inline-error-banner" role="alert" style={{ display: "flex", alignItems: "center", gap: "8px" }}>
          <AlertTriangle size={16} style={{ flexShrink: 0 }} aria-hidden="true" />
          <span>{providerError}</span>
        </div>
      )}

      <div className="inbox-messages-list">
        {messages.length === 0 ? (
          <div className="empty-state-premium">
            <div className="empty-state-icon-decor">
              <InboxIcon className="empty-icon-animated" size={32} aria-hidden="true" />
            </div>
            <h4>{providerError ? "Inbox temporarily unavailable" : "Your inbox is empty"}</h4>
            <p>
              {providerError
                ? "We could not reach the upstream mail service. Click Refresh to try again."
                : "Waiting for incoming emails. Paste your generated address into a signup or verification form and keep this tab open."}
            </p>
            {!providerError && (
              <div className="loading-bar-simulation">
                <div className="loading-bar-fill"></div>
              </div>
            )}
          </div>
        ) : filteredMessages.length === 0 ? (
          <div className="empty-state-premium" style={{ padding: "28px 16px" }}>
            <h4>No Matching Messages</h4>
            <p>Try clearing your search term or switching back to the All filter.</p>
            <button
              type="button"
              className="mail-tool-btn"
              style={{ marginTop: "8px" }}
              onClick={() => {
                setSearchQuery("");
                setActiveFilter("all");
              }}
            >
              Reset Filter
            </button>
          </div>
        ) : (
          filteredMessages.map((msg, idx) => (
            <MailItem
              key={msg._id || msg.externalId || idx}
              msg={msg}
              onDelete={handleDeleteMessage}
            />
          ))
        )}
      </div>
    </div>
  );
}
