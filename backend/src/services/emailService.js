import Email from "../models/Email.js";
import Message from "../models/Message.js";
import { generateEmail } from "../utils/generateEmail.js";

// Generate & store email
export const createTempEmail = async () => {
  const address = generateEmail();

  const email = await Email.create({ address });

  return email;
};

// Delete expired emails and messages older than configured retention hours
export const deleteOldEmails = async (hours = 24) => {
  const cutoff = new Date(Date.now() - hours * 60 * 60 * 1000);

  const [emailResult, messageResult] = await Promise.all([
    Email.deleteMany({ createdAt: { $lt: cutoff } }),
    Message.deleteMany({ createdAt: { $lt: cutoff } })
  ]);

  return {
    deletedEmails: emailResult.deletedCount || 0,
    deletedMessages: messageResult.deletedCount || 0
  };
};