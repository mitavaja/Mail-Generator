import Email from "../models/Email.js";
import Message from "../models/Message.js";
import { fetchTempMailIoMessages } from "../services/tempMailIoService.js";
import {
  fetchMaildropInbox,
  fetchMaildropMessageDetail,
  extractBodyFromRawData
} from "../services/maildropService.js";
import {
  isPlainString,
  stripHtmlToText,
  decodeMimeSubject,
  sanitizeEmailHtml,
  buildSynthesizedRawEmail
} from "../utils/sanitize.js";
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
    detail?.subject,
    detail?.mail_subject,
    item?.subject,
    item?.mail_subject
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
    const deletedSet = new Set(Array.isArray(record.deletedExternalIds) ? record.deletedExternalIds : []);
    let providerUnavailable = false;

    if (record.provider === "tempmailio") {
      try {
        const remoteList = await fetchTempMailIoMessages(email);
        for (const item of remoteList) {
          const extId = String(item.id || "");
          if (!extId || deletedSet.has(extId)) continue;

          const existing = await Message.findOne({ to: email, externalId: extId });
          if (!existing) {
            const safeTextBody =
              (typeof item.body_text === "string" && item.body_text.trim()) ||
              stripHtmlToText(item.body_html || "");
            const { safeHtml, blockedTrackers } = sanitizeEmailHtml(item.body_html || "");
            const normalizedSubject = resolveNormalizedSubject(item, null);
            const createdAt = item.created_at ? new Date(item.created_at) : new Date();
            const safeCreatedAt = Number.isNaN(createdAt.getTime()) ? new Date() : createdAt;
            const fromAddr = String(item.from || "Unknown Sender");
            const rawSource = buildSynthesizedRawEmail({
              from: fromAddr,
              to: email,
              subject: normalizedSubject,
              createdAt: safeCreatedAt,
              body: safeTextBody,
              htmlBody: item.body_html || ""
            }).slice(0, 250000);

            await Message.create({
              to: email,
              from: fromAddr,
              subject: normalizedSubject,
              body: safeTextBody,
              htmlBody: safeHtml,
              rawSource,
              blockedTrackers,
              externalId: extId,
              createdAt: safeCreatedAt
            });
          } else if (!existing.subject || existing.subject === "(No Subject)") {
            const freshSubject = resolveNormalizedSubject(item, null);
            if (freshSubject !== "(No Subject)") {
              existing.subject = freshSubject;
              await existing.save();
            }
          }
        }
      } catch (err) {
        providerUnavailable = true;
        logger("error", `Upstream temp-mail.io sync error: ${err.message}`);
      }
    } else if (record.provider === "maildrop" && email.endsWith("@maildrop.cc")) {
      const mailbox = email.split("@")[0];
      try {
        const remoteList = await fetchMaildropInbox(mailbox);
        for (const item of remoteList) {
          const extId = String(item.id || "");
          if (!extId || deletedSet.has(extId)) continue;

          const existing = await Message.findOne({ to: email, externalId: extId });
          if (!existing) {
            const detail = await fetchMaildropMessageDetail(mailbox, extId);
            const rawHtml = detail?.html || "";
            const rawBody = rawHtml || extractBodyFromRawData(detail?.data) || "";
            const safeTextBody = stripHtmlToText(rawBody);
            const { safeHtml, blockedTrackers } = sanitizeEmailHtml(rawHtml);
            const normalizedSubject = resolveNormalizedSubject(detail, item);
            const createdAt = detail?.date || item?.date ? new Date(detail?.date || item.date) : new Date();
            const safeCreatedAt = Number.isNaN(createdAt.getTime()) ? new Date() : createdAt;
            const fromAddr = String(detail?.headerfrom || item.headerfrom || "Unknown Sender");
            const rawSource = (
              typeof detail?.data === "string" && detail.data.trim()
                ? detail.data
                : buildSynthesizedRawEmail({
                    from: fromAddr,
                    to: email,
                    subject: normalizedSubject,
                    createdAt: safeCreatedAt,
                    body: safeTextBody,
                    htmlBody: rawHtml
                  })
            ).slice(0, 250000);

            await Message.create({
              to: email,
              from: fromAddr,
              subject: normalizedSubject,
              body: safeTextBody,
              htmlBody: safeHtml,
              rawSource,
              blockedTrackers,
              externalId: extId,
              createdAt: safeCreatedAt
            });
          } else if (!existing.subject || existing.subject === "(No Subject)") {
            const listSubject = resolveNormalizedSubject(null, item);
            if (listSubject !== "(No Subject)") {
              existing.subject = listSubject;
              await existing.save();
            }
          }
        }
      } catch (err) {
        providerUnavailable = true;
        logger("error", `Upstream Maildrop sync error: ${err.message}`);
      }
    } else {
      return res.status(403).json({ error: "Inbox session expired. Please generate a new address." });
    }

    const messages = await Message.find({ to: email })
      .sort({ createdAt: -1 })
      .select("_id to from subject body htmlBody rawSource blockedTrackers createdAt")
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

    if (deleted.externalId) {
      await Email.updateOne(
        { _id: auth.record._id },
        { $addToSet: { deletedExternalIds: deleted.externalId } }
      );
    }

    return res.json({ success: true });
  } catch (err) {
    logger("error", `deleteMessage error: ${err.message}`);
    return res.status(500).json({ error: "Unable to delete message." });
  }
};

// Clear all messages owned by the active inbox session
export const clearInbox = async (req, res) => {
  try {
    const email = isPlainString(req.params?.email) ? req.params.email.trim().toLowerCase() : "";
    const token = isPlainString(req.headers["x-inbox-token"])
      ? req.headers["x-inbox-token"].trim()
      : "";

    const auth = await verifyInboxOwnership(email, token);
    if (!auth.ok) {
      return res.status(auth.status).json({ error: auth.error });
    }

    const existingMsgs = await Message.find({ to: email }).select("externalId").lean();
    const extIds = existingMsgs.map((m) => m.externalId).filter(Boolean);
    if (extIds.length > 0) {
      await Email.updateOne(
        { _id: auth.record._id },
        { $addToSet: { deletedExternalIds: { $each: extIds } } }
      );
    }

    const result = await Message.deleteMany({ to: email });

    return res.json({
      success: true,
      deletedCount: result.deletedCount || 0
    });
  } catch (err) {
    logger("error", `clearInbox error: ${err.message}`);
    return res.status(500).json({ error: "Unable to clear inbox." });
  }
};
