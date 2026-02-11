const rateLimit = require('express-rate-limit')

// ==============================
// GLOBAL LIMITER
// ==============================
const globalLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
  standardHeaders: true,
  legacyHeaders: false,
})

// ==============================
// AUTH LIMITER (LOGIN / REGISTER)
// ==============================
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 5,
  handler: (req, res) => {
    console.warn('⚠️ Auth rate limit hit', {
      ip: req.ip,
      path: req.originalUrl,
      time: new Date().toISOString(),
    })

    res.status(429).json({
      message: 'Too many authentication attempts. Try again later.',
    })
  },
})

// ==============================
// ADMIN LIMITER (HIGH VALUE)
// ==============================
const adminLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 20,
  handler: (req, res) => {
    console.warn('🚨 Admin rate limit hit', {
      ip: req.ip,
      user: req.user?.email || 'unknown',
      path: req.originalUrl,
      time: new Date().toISOString(),
    })

    res.status(429).json({
      message: 'Too many admin requests. Slow down.',
    })
  },
})

module.exports = {
  globalLimiter,
  authLimiter,
  adminLimiter,
}
