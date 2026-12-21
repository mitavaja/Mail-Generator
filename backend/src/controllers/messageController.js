import Email from "../models/Email.js";
import Message from "../models/Message.js";
import {
  fetchGuerrillaMessages,
  fetchGuerrillaMessageDetail
} from "../services/guerrillaService.js";
import { isPlainString, stripHtmlToText, decodeMimeSubject } from "../utils/sanitize.js";
import logger from "../utils/logger.js";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

async function verifyInboxOwnership(email, token) {
  if (!isPlainString(email) || !EMAIL_REGEX.test(email)) {
    return { ok: false, status: 400, error: "Invalid email address parameter." };
  }
  if (!isPlainString(token) || token.length < 16) {
    return { ok: false, status: 401, error: "Missing or invalid inbox access token." };
  }

  const record = await Email.findOne({ address: email, accessToken: token }).lean();
  if (!record) {
    return { ok: false, status: 403, error: "Inbox access denied or session expired." };
  }

  return { ok: true, record };
}

export function resolveNormalizedSubject(detail, item) {
  const candidates = [
    detail?.mail_subject,
    detail?.subject,
    item?.mail_subject,
    item?.subject
  ];
  for (const candidate of candidates) {
    if (typeof candidate === "string") {
      const decoded = decodeMimeSubject(candidate);
      if (decoded.length > 0) {
        return decoded;
      }
    }
  }
  return "(No Subject)";
}

// Public outbound email relaying is disabled to prevent spam and spoofing abuse
export const sendEmail = async (req, res) => {
  return res.status(403).json({
    success: false,
    disabled: true,
    error: "Public outbound email sending is disabled to prevent spam and relay abuse."
  });
};

// Get inbox messages (authenticated by per-session x-inbox-token)
export const getMessages = async (req, res) => {
  try {
    const email = isPlainString(req.params?.email) ? req.params.email.trim().toLowerCase() : "";
    const token = isPlainString(req.headers["x-inbox-token"])
      ? req.headers["x-inbox-token"].trim()
      : "";

    const auth = await verifyInboxOwnership(email, token);
    if (!auth.ok) {
      return res.status(auth.status).json({ error: auth.error });
    }

    const record = auth.record;
    let providerUnavailable = false;

    if (record.provider === "guerrillamail" && record.providerToken) {
      try {
        const remoteList = await fetchGuerrillaMessages(record.providerToken);
        for (const item of remoteList) {
          const extId = String(item.mail_id || "");
          if (!extId) continue;

          const existing = await Message.findOne({ to: email, externalId: extId });
          if (!existing) {
            const detail = await fetchGuerrillaMessageDetail(record.providerToken, extId);
            const rawBody = detail?.mail_body || item.mail_excerpt || "";
            const safeTextBody = stripHtmlToText(rawBody);
            const normalizedSubject = resolveNormalizedSubject(detail, item);
            const createdAt = detail?.mail_timestamp
              ? new Date(Number(detail.mail_timestamp) * 1000)
              : new Date();

            await Message.create({
              to: email,
              from: String(detail?.mail_from || item.mail_from || "Unknown Sender"),
              subject: normalizedSubject,
              body: safeTextBody,
              externalId: extId,
              createdAt: Number.isNaN(createdAt.getTime()) ? new Date() : createdAt
            });
          } else if (!existing.subject || existing.subject === "(No Subject)") {
            // Preserve list subject if a cached record previously lacked it
            const listSubject = resolveNormalizedSubject(null, item);
            if (listSubject !== "(No Subject)") {
              existing.subject = listSubject;
              await existing.save();
            }
          }
        }
      } catch (err) {
        providerUnavailable = true;
        logger("error", `Upstream inbox sync error: ${err.message}`);
      }
    } else {
      providerUnavailable = true;
    }

    const messages = await Message.find({ to: email })
      .sort({ createdAt: -1 })
      .select("_id to from subject body createdAt")
      .lean();

    if (providerUnavailable && messages.length === 0) {
      return res.status(503).json({
        error: "Upstream email provider is temporarily unreachable. Please try refreshing shortly.",
        providerUnavailable: true,
        messages: []
      });
    }

    return res.json(messages);
  } catch (err) {
    logger("error", `getMessages error: ${err.message}`);
    return res.status(500).json({ error: "Unable to load inbox messages." });
  }
};

// Delete a single message owned by the active inbox session
export const deleteMessage = async (req, res) => {
  try {
    const email = isPlainString(req.params?.email) ? req.params.email.trim().toLowerCase() : "";
    const id = isPlainString(req.params?.id) ? req.params.id.trim() : "";
    const token = isPlainString(req.headers["x-inbox-token"])
      ? req.headers["x-inbox-token"].trim()
      : "";

    const auth = await verifyInboxOwnership(email, token);
    if (!auth.ok) {
      return res.status(auth.status).json({ error: auth.error });
    }

    if (!/^[a-fA-F0-9]{24}$/.test(id)) {
      return res.status(400).json({ error: "Invalid message identifier." });
    }

    const deleted = await Message.findOneAndDelete({ _id: id, to: email });
    if (!deleted) {
      return res.status(404).json({ error: "Message not found." });
    }

    return res.json({ success: true });
  } catch (err) {
    logger("error", `deleteMessage error: ${err.message}`);
    return res.status(500).json({ error: "Unable to delete message." });
  }
};
