import crypto from "node:crypto";
import Email from "../models/Email.js";
import { createTempMailIoAddress } from "../services/tempMailIoService.js";
import { createMaildropAddress } from "../services/maildropService.js";
import logger from "../utils/logger.js";

export const createEmail = async (req, res) => {
  try {
    let address = "";
    let provider = "tempmailio";
    let providerToken = "";

    try {
      const created = await createTempMailIoAddress();
      address = created.address;
      providerToken = created.token;
    } catch (primaryErr) {
      logger("error", `Primary provider failed, falling back to Maildrop: ${primaryErr.message}`);
      address = createMaildropAddress();
      provider = "maildrop";
    }

    const accessToken = crypto.randomBytes(24).toString("hex");

    const email = await Email.create({
      address,
      accessToken,
      provider,
      providerToken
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
      error: "Temporary email service is currently unavailable. Please try again shortly.",
      providerUnavailable: true
    });
  }
};
