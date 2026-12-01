import { rateLimit } from 'express-rate-limit';

// Slows down password guessing. Only failed attempts count.
export const authRateLimit = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 20,
  skipSuccessfulRequests: true,
  standardHeaders: 'draft-8',
  legacyHeaders: false,
  handler: (req, res) =>
    res.status(429).json({ error: { message: 'יותר מדי ניסיונות. נסו שוב בעוד רבע שעה.' } }),
});
