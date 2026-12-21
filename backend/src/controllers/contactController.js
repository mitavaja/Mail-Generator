import { sendMail } from "../services/mailSender.js";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const handleContactSubmit = async (req, res) => {
  try {
    const name = String(req.body?.name || "").trim();
    const email = String(req.body?.email || "").trim();
    const subject = String(req.body?.subject || "").trim();
    const message = String(req.body?.message || "").trim();

    if (!name || !email || !message) {
      return res.status(400).json({ success: false, error: "Name, email, and message are required." });
    }

    if (!EMAIL_REGEX.test(email)) {
      return res.status(400).json({ success: false, error: "Please provide a valid email address." });
    }

    if (name.length > 100 || email.length > 150 || subject.length > 200 || message.length > 5000) {
      return res.status(400).json({ success: false, error: "One or more fields exceed the allowed character limit." });
    }

    const recipient = process.env.CONTACT_RECEIVER_EMAIL || process.env.EMAIL_USER;
    if (!recipient) {
      return res.status(503).json({
        success: false,
        error: "Contact email service is not configured on the server."
      });
    }

    const emailBody = `You have received a new message from the contact form on GetTempMail.

Name: ${name}
Email: ${email}
Subject: ${subject || "No Subject"}
Message:
${message}
`;

    await sendMail({
      from: email,
      to: recipient,
      subject: `[Contact Form] ${subject || "New Message"}`,
      text: emailBody
    });

    res.json({ success: true, message: "Contact message sent successfully" });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};
