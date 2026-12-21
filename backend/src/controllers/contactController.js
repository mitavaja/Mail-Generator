import ContactMessage from "../models/ContactMessage.js";
import { sendMail } from "../services/mailSender.js";
import { isPlainString, sanitizeHeaderValue } from "../utils/sanitize.js";
import logger from "../utils/logger.js";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const handleContactSubmit = async (req, res) => {
  try {
    if (
      !isPlainString(req.body?.name) ||
      !isPlainString(req.body?.email) ||
      !isPlainString(req.body?.message) ||
      (req.body?.subject !== undefined && !isPlainString(req.body?.subject))
    ) {
      return res.status(400).json({ success: false, error: "Invalid input format." });
    }

    const name = sanitizeHeaderValue(req.body.name);
    const email = sanitizeHeaderValue(req.body.email).toLowerCase();
    const subject = sanitizeHeaderValue(req.body.subject || "");
    const message = String(req.body.message).trim();

    if (!name || !email || !message) {
      return res.status(400).json({ success: false, error: "Name, email, and message are required." });
    }

    if (!EMAIL_REGEX.test(email)) {
      return res.status(400).json({ success: false, error: "Please provide a valid email address." });
    }

    if (name.length > 100 || email.length > 150 || subject.length > 200 || message.length > 5000) {
      return res.status(400).json({ success: false, error: "One or more fields exceed the allowed character limit." });
    }

    const normalizedSubject = subject || "No Subject";

    // Prevent duplicate submissions within a 5-minute window
    const fiveMinutesAgo = new Date(Date.now() - 5 * 60 * 1000);
    const duplicate = await ContactMessage.findOne({
      email,
      subject: normalizedSubject,
      message,
      createdAt: { $gte: fiveMinutesAgo }
    }).lean();

    if (duplicate) {
      return res.status(429).json({
        success: false,
        duplicate: true,
        error: "This inquiry was already submitted recently. Please wait a few minutes before sending again."
      });
    }

    let emailDelivered = false;
    const recipient = process.env.CONTACT_RECEIVER_EMAIL || process.env.EMAIL_USER;

    if (recipient) {
      try {
        const emailBody = `You have received a new message from the contact form on GetTempMail.

Name: ${name}
Email: ${email}
Subject: ${normalizedSubject}
Message:
${message}
`;
        await sendMail({
          replyTo: email,
          to: recipient,
          subject: `[Contact Form] ${normalizedSubject}`,
          text: emailBody
        });
        emailDelivered = true;
      } catch (mailErr) {
        logger("error", `Contact SMTP delivery failed: ${mailErr.message}`);
      }
    }

    await ContactMessage.create({
      name,
      email,
      subject: normalizedSubject,
      message,
      emailDelivered
    });

    if (emailDelivered) {
      return res.json({
        success: true,
        saved: true,
        deliveredByEmail: true,
        message: "Contact message sent successfully."
      });
    }

    return res.json({
      success: true,
      saved: true,
      deliveredByEmail: false,
      message: "Your inquiry was saved in our database, but email forwarding failed because Gmail SMTP credentials require owner configuration."
    });
  } catch (err) {
    logger("error", `Contact handler error: ${err.message}`);
    return res.status(500).json({
      success: false,
      error: "Unable to process your contact submission right now."
    });
  }
};
