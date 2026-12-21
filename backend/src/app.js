import express from "express";
import cors from "cors";
import emailRoutes from "./routes/emailRoutes.js";
import messageRoutes from "./routes/messageRoutes.js";
import contactRoutes from "./routes/contactRoutes.js";

const app = express();

app.set("trust proxy", 1);

const allowedOrigins = new Set([
  "https://gettempmail.in",
  "https://www.gettempmail.in",
  "http://localhost:5173",
  "http://127.0.0.1:5173"
]);

app.use(
  cors({
    origin(origin, callback) {
      if (!origin || allowedOrigins.has(origin)) {
        return callback(null, true);
      }
      return callback(null, false);
    },
    methods: ["GET", "POST", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "x-inbox-token"]
  })
);

app.use(express.json({ limit: "100kb" }));

// Security headers & search-engine exclusion for all API responses
app.use("/api", (req, res, next) => {
  res.setHeader("X-Robots-Tag", "noindex, nofollow, noarchive");
  res.setHeader("Cache-Control", "no-store");
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("X-Frame-Options", "DENY");
  res.setHeader("Referrer-Policy", "strict-origin-when-cross-origin");
  res.setHeader("Permissions-Policy", "camera=(), microphone=(), geolocation=()");
  next();
});

app.get("/api/health", (req, res) => {
  res.json({ status: "ok" });
});

app.use("/api/email", emailRoutes);
app.use("/api/messages", messageRoutes);
app.use("/api/contact", contactRoutes);

export default app;
