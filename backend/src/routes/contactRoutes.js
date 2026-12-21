import express from "express";
import { handleContactSubmit } from "../controllers/contactController.js";
import { createRateLimiter } from "../middleware/rateLimiter.js";

const router = express.Router();
const contactLimiter = createRateLimiter({
  windowMs: 15 * 60 * 1000,
  max: 10,
  message: "Too many contact submissions. Please try again later."
});

router.post("/", contactLimiter, handleContactSubmit);

export default router;
