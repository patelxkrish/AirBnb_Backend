// Simple in-memory rate limiter (avoids pulling in an extra dependency).
// Not shared across multiple server instances - fine for a single-process
// deployment, but swap for a Redis-backed limiter (e.g. rate-limiter-flexible)
// if you ever scale horizontally.
function rateLimit({ windowMs, max }) {
  const hits = new Map();

  return (req, res, next) => {
    const key = req.ip;
    const now = Date.now();
    const entry = hits.get(key) || { count: 0, resetAt: now + windowMs };

    if (now > entry.resetAt) {
      entry.count = 0;
      entry.resetAt = now + windowMs;
    }

    entry.count += 1;
    hits.set(key, entry);

    if (entry.count > max) {
      return res
        .status(429)
        .json({ error: "Too many attempts. Please try again later." });
    }

    next();
  };
}

module.exports = rateLimit;
