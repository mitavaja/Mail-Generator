import React, { useEffect, useState, useCallback, useRef } from "react";
import API from "../services/api";
import MailItem from "./MailItem";
import { Inbox as InboxIcon, Radio, RefreshCw, AlertTriangle } from "lucide-react";

export default function Inbox({ email, accessToken, onSessionExpired }) {
  const [messages, setMessages] = useState([]);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [providerError, setProviderError] = useState("");
  const isFetchingRef = useRef(false);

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
        setMessages(Array.isArray(res.data) ? res.data : []);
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
    [email, accessToken, onSessionExpired]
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
          setMessages(Array.isArray(res.data) ? res.data : []);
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
  }, [email, accessToken, fetchInbox, onSessionExpired]);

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
        ) : (
          messages.map((msg, idx) => (
            <MailItem key={msg._id || msg.externalId || idx} msg={msg} />
          ))
        )}
      </div>
    </div>
  );
}
