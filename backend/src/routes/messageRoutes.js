import express from "express";
import { sendEmail, getMessages } from "../controllers/messageController.js";
import { createRateLimiter } from "../middleware/rateLimiter.js";

const router = express.Router();
const sendLimiter = createRateLimiter({
  windowMs: 15 * 60 * 1000,
  max: 15,
  message: "Too many outbound messages sent. Please wait before sending again."
});

router.post("/send", sendLimiter, sendEmail);
router.get("/:email", getMessages);

export default router;