import crypto from "node:crypto";
import Email from "../models/Email.js";
import { createGuerrillaMailbox } from "../services/guerrillaService.js";
import logger from "../utils/logger.js";

export const createEmail = async (req, res) => {
  try {
    const { address, sidToken } = await createGuerrillaMailbox();
    const accessToken = crypto.randomBytes(24).toString("hex");

    const email = await Email.create({
      address,
      accessToken,
      provider: "guerrillamail",
      providerToken: sidToken
    });

    return res.json({
      _id: email._id,
      address: email.address,
      accessToken: email.accessToken,
      createdAt: email.createdAt
    });
  } catch (err) {
    logger("error", `Email generation failed: ${err.message}`);
    return res.status(503).json({
      error: "Temporary email provider is currently unavailable. Please try again shortly.",
      providerUnavailable: true
    });
  }
};
