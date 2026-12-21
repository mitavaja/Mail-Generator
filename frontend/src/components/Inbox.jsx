import React, { useEffect, useState, useCallback } from "react";
import API from "../services/api";
import MailItem from "./MailItem";
import { Inbox as InboxIcon, Radio, RefreshCw } from "lucide-react";

export default function Inbox({ email }) {
  const [messages, setMessages] = useState([]);
  const [isRefreshing, setIsRefreshing] = useState(false);

  const fetchInbox = useCallback(
    async (showSpinner = false) => {
      if (!email) return;
      if (showSpinner) setIsRefreshing(true);
      try {
        const res = await API.get(`/messages/${encodeURIComponent(email)}`);
        setMessages(Array.isArray(res.data) ? res.data : []);
      } catch (err) {
        console.error("Failed to fetch messages", err);
      } finally {
        if (showSpinner) setIsRefreshing(false);
      }
    },
    [email]
  );

  useEffect(() => {
    if (!email) return;

    let isMounted = true;
    const loadInitial = async () => {
      try {
        const res = await API.get(`/messages/${encodeURIComponent(email)}`);
        if (isMounted) {
          setMessages(Array.isArray(res.data) ? res.data : []);
        }
      } catch (err) {
        console.error("Failed to fetch messages", err);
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
  }, [email, fetchInbox]);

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
            disabled={!email || isRefreshing}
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

      <div className="inbox-messages-list">
        {messages.length === 0 ? (
          <div className="empty-state-premium">
            <div className="empty-state-icon-decor">
              <InboxIcon className="empty-icon-animated" size={32} aria-hidden="true" />
            </div>
            <h4>Your inbox is empty</h4>
            <p>Waiting for incoming emails. Send a test email from the Compose panel or paste your address into a signup form.</p>
            <div className="loading-bar-simulation">
              <div className="loading-bar-fill"></div>
            </div>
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
