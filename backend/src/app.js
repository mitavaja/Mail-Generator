import express from "express";
import cors from "cors";
import emailRoutes from "./routes/emailRoutes.js";
import messageRoutes from "./routes/messageRoutes.js";
import contactRoutes from "./routes/contactRoutes.js";

const app = express();

app.set("trust proxy", 1);
app.use(cors());
app.use(express.json({ limit: "100kb" }));

// Prevent search engines from indexing API responses or private inbox payloads
app.use("/api", (req, res, next) => {
  res.setHeader("X-Robots-Tag", "noindex, nofollow, noarchive");
  res.setHeader("Cache-Control", "no-store");
  next();
});

app.get("/api/health", (req, res) => {
  res.json({ status: "ok" });
});

app.use("/api/email", emailRoutes);
app.use("/api/messages", messageRoutes);
app.use("/api/contact", contactRoutes);

export default app;