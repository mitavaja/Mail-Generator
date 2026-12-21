import express from "express";
import { createEmail } from "../controllers/emailController.js";
import { createRateLimiter } from "../middleware/rateLimiter.js";

const router = express.Router();
const generateLimiter = createRateLimiter({ windowMs: 15 * 60 * 1000, max: 60 });

router.get("/generate", generateLimiter, createEmail);

export default router;