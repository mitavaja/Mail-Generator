import Message from "../models/Message.js";
import { sendMail } from "../services/mailSender.js";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// send email
export const sendEmail = async (req, res) => {
  try {
    const from = String(req.body?.from || "").trim();
    const to = String(req.body?.to || "").trim();
    const subject = String(req.body?.subject || "").trim();
    const body = String(req.body?.body || "").trim();

    if (!to || !EMAIL_REGEX.test(to)) {
      return res.status(400).json({ success: false, error: "A valid recipient email address is required." });
    }

    if (subject.length > 200 || body.length > 10000) {
      return res.status(400).json({ success: false, error: "Subject or message body exceeds the maximum allowed length." });
    }

    await sendMail({ from, to, subject, text: body });

    const message = await Message.create({
      to,
      from: from || "system@gettempmail.in",
      subject,
      body
    });

    res.json({ success: true, message });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// get inbox
export const getMessages = async (req, res) => {
  try {
    const email = String(req.params?.email || "").trim().toLowerCase();

    if (!email || !EMAIL_REGEX.test(email)) {
      return res.status(400).json({ error: "Invalid email address parameter." });
    }

    if (email.endsWith("@1secmail.com") || email.endsWith("@1secmail.org") || email.endsWith("@1secmail.net")) {
      const [login, domain] = email.split("@");
      try {
        const encodedLogin = encodeURIComponent(login);
        const encodedDomain = encodeURIComponent(domain);
        const listUrl = `https://www.1secmail.com/api/v1/?action=getMessages&login=${encodedLogin}&domain=${encodedDomain}`;
        const listRes = await fetch(listUrl);
        if (listRes.ok) {
          const remoteMessages = await listRes.json();
          if (Array.isArray(remoteMessages)) {
            for (const msg of remoteMessages) {
              const exists = await Message.findOne({ to: email, externalId: String(msg.id) });
              if (!exists) {
                const encodedId = encodeURIComponent(String(msg.id));
                const detailUrl = `https://www.1secmail.com/api/v1/?action=readMessage&login=${encodedLogin}&domain=${encodedDomain}&id=${encodedId}`;
                const detailRes = await fetch(detailUrl);
                if (detailRes.ok) {
                  const detail = await detailRes.json();
                  await Message.create({
                    to: email,
                    from: detail.from,
                    subject: detail.subject,
                    body: detail.textBody || detail.body || detail.htmlBody || "",
                    externalId: String(msg.id),
                    createdAt: detail.date ? new Date(detail.date) : new Date()
                  });
                }
              }
            }
          }
        }
      } catch (err) {
        console.error("Error syncing with 1secmail:", err.message);
      }
    }

    const messages = await Message.find({ to: email }).sort({ createdAt: -1 });

    res.json(messages);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};