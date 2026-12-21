import nodemailer from "nodemailer";
import dotenv from "dotenv";

dotenv.config();

let transporter = null;

function buildTransporter() {
  if (process.env.SMTP_HOST) {
    return nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: parseInt(process.env.SMTP_PORT || "465", 10),
      secure: process.env.SMTP_SECURE !== "false",
      auth: {
        user: process.env.SMTP_USER || process.env.EMAIL_USER,
        pass: process.env.SMTP_PASS || process.env.EMAIL_PASS
      }
    });
  }

  if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
    return null;
  }

  return nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 465,
    secure: true,
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS
    }
  });
}

export function getMailTransporter() {
  if (!transporter) {
    transporter = buildTransporter();
  }
  return transporter;
}

export async function verifyMailTransport() {
  const active = getMailTransporter();
  if (!active) {
    return {
      ok: false,
      code: "MISSING_CREDENTIALS",
      error: "SMTP credentials (EMAIL_USER / EMAIL_PASS) are not configured."
    };
  }

  try {
    await active.verify();
    return { ok: true };
  } catch (err) {
    return {
      ok: false,
      code: err.code || "SMTP_VERIFY_FAILED",
      error: err.message
    };
  }
}

export const sendMail = async ({ replyTo, to, subject, text }) => {
  const active = getMailTransporter();
  if (!active) {
    const err = new Error("SMTP credentials are not configured.");
    err.code = "MISSING_CREDENTIALS";
    throw err;
  }

  const authenticatedSender = process.env.SMTP_USER || process.env.EMAIL_USER;

  const mailOptions = {
    from: `"GetTempMail Contact" <${authenticatedSender}>`,
    to,
    subject,
    text
  };

  if (replyTo) {
    mailOptions.replyTo = replyTo;
  }

  return active.sendMail(mailOptions);
};
