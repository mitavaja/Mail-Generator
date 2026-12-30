import express from "express";
import { sendEmail, getMessages, deleteMessage, clearInbox } from "../controllers/messageController.js";
import { createRateLimiter } from "../middleware/rateLimiter.js";

const router = express.Router();
const sendLimiter = createRateLimiter({
  windowMs: 15 * 60 * 1000,
  max: 10,
  message: "Too many requests."
});
const inboxLimiter = createRateLimiter({
  windowMs: 60 * 1000,
  max: 30,
  message: "Too many inbox refresh requests. Please wait a moment."
});

router.post("/send", sendLimiter, sendEmail);
router.get("/:email", inboxLimiter, getMessages);
router.delete("/:email/:id", inboxLimiter, deleteMessage);
router.delete("/:email", inboxLimiter, clearInbox);

export default router;
