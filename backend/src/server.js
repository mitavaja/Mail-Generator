import app from "./app.js";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import logger from "./utils/logger.js";
import { deleteOldEmails } from "./services/emailService.js";
import { verifyMailTransport } from "./services/mailSender.js";

dotenv.config();

const PORT = process.env.PORT || 5000;
const RETENTION_HOURS = Math.max(1, Number(process.env.EMAIL_RETENTION_HOURS) || 24);

// Connect DB
connectDB().then(() => {
  // Run periodic cleanup for expired mailboxes and messages
  const runCleanup = async () => {
    try {
      const { deletedEmails, deletedMessages } = await deleteOldEmails(RETENTION_HOURS);
      if (deletedEmails > 0 || deletedMessages > 0) {
        logger("info", `Cleanup removed ${deletedEmails} expired address(es) and ${deletedMessages} message(s)`);
      }
    } catch (err) {
      logger("error", `Cleanup error: ${err.message}`);
    }
  };

  runCleanup();
  const cleanupInterval = setInterval(runCleanup, 60 * 60 * 1000);
  if (cleanupInterval.unref) {
    cleanupInterval.unref();
  }
});

// Start server
app.listen(PORT, async () => {
  logger("success", `Server running on port ${PORT}`);
  const smtpStatus = await verifyMailTransport();
  if (smtpStatus.ok) {
    logger("success", "SMTP mail transport verified");
  } else {
    logger("error", `SMTP transport unverified (${smtpStatus.code}): ${smtpStatus.error}`);
  }
});