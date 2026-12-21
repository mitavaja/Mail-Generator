const buckets = new Map();

/**
 * Simple in-memory sliding-window rate limiter middleware.
 * Protects public endpoints without adding external dependencies.
 */
export function createRateLimiter({ windowMs = 15 * 60 * 1000, max = 60, message = "Too many requests. Please try again later." } = {}) {
  return (req, res, next) => {
    const key = `${req.baseUrl}:${req.path}:${req.ip || "unknown"}`;
    const now = Date.now();
    const record = buckets.get(key);

    if (!record || now > record.resetAt) {
      buckets.set(key, { count: 1, resetAt: now + windowMs });
      return next();
    }

    if (record.count >= max) {
      const retryAfter = Math.ceil((record.resetAt - now) / 1000);
      res.setHeader("Retry-After", String(retryAfter));
      return res.status(429).json({
        success: false,
        error: message
      });
    }

    record.count += 1;
    return next();
  };
}

// Periodically prune expired buckets to keep memory bounded
const pruneTimer = setInterval(() => {
  const now = Date.now();
  for (const [key, record] of buckets.entries()) {
    if (now > record.resetAt) {
      buckets.delete(key);
    }
  }
}, 15 * 60 * 1000);

if (pruneTimer.unref) {
  pruneTimer.unref();
}
