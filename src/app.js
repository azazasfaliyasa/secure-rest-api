require('dotenv').config()

const express = require('express')
const helmet = require('helmet')
const pool = require('./utils/db')

const authRoutes = require('./routes/auth.routes.js')
const requireAuth = require('./middlewares/auth')
const requireRole = require('./middlewares/role')
const {
  globalLimiter,
  authLimiter,
  adminLimiter,
} = require('./middlewares/rateLimit')

const app = express()
const PORT = process.env.PORT || 3000

// =====================================================
// TRUST PROXY (important if behind reverse proxy)
// =====================================================
if (process.env.NODE_ENV === 'production') {
  app.set('trust proxy', 1)
}

// =====================================================
// SECURITY MIDDLEWARES
// =====================================================
app.use(
  helmet({
    crossOriginResourcePolicy: false,
  })
)

// Global rate limit (all routes)
app.use(globalLimiter)

// Auth endpoints rate limit
app.use('/auth', authLimiter)

// Admin endpoints rate limit
app.use('/admin', adminLimiter)

// Body parser (after rate limit to reduce resource abuse)
app.use(express.json())

// =====================================================
// ROUTES
// =====================================================

// Auth routes
app.use('/auth', authRoutes)

// Public route
app.get('/', (req, res) => {
  res.json({
    status: 'OK',
    message: 'Secure REST API is running...',
  })
})

// Health check (used for readiness probe in production)
app.get('/health', async (req, res) => {
  try {
    await pool.query('SELECT 1')
    res.json({ db: 'UP' })
  } catch (err) {
    res.status(500).json({ db: 'DOWN', error: err.message })
  }
})

// Authenticated user
app.get('/me', requireAuth, (req, res) => {
  res.json({
    message: 'Authenticated user',
    user: req.user,
  })
})

// Admin only
app.get(
  '/admin/dashboard',
  requireAuth,
  requireRole('admin'),
  (req, res) => {
    res.json({
      message: 'Welcome Admin 👑',
      user: req.user,
    })
  }
)

// User only
app.get(
  '/user/profile',
  requireAuth,
  requireRole('user'),
  (req, res) => {
    res.json({
      message: 'User profile',
      user: req.user,
    })
  }
)

// =====================================================
// 404 HANDLER
// =====================================================
app.use((req, res) => {
  res.status(404).json({
    error: 'Route not found',
  })
})

// =====================================================
// GLOBAL ERROR HANDLER
// =====================================================
app.use((err, req, res, next) => {
  console.error('🔥 Unhandled Error:', err)

  res.status(err.status || 500).json({
    error: 'Internal Server Error',
    message:
      process.env.NODE_ENV === 'development'
        ? err.message
        : undefined,
  })
})

// =====================================================
// SERVER START (only if DB is ready)
// =====================================================
const startServer = async () => {
  try {
    const res = await pool.query('SELECT NOW()')
    console.log('🔌 PostgreSQL connected')
    console.log('✅ DB connected successfully:', res.rows[0])

    const server = app.listen(PORT, () => {
      console.log(`🚀 Server running on port ${PORT}`)
    })

    // Graceful shutdown
    process.on('SIGINT', () => {
      console.log('🛑 SIGINT received. Shutting down gracefully...')
      server.close(() => {
        pool.end()
        process.exit(0)
      })
    })

    process.on('SIGTERM', () => {
      console.log('🛑 SIGTERM received. Shutting down gracefully...')
      server.close(() => {
        pool.end()
        process.exit(0)
      })
    })

  } catch (err) {
    console.error('❌ Database connection error:', err.message)
    process.exit(1)
  }
}

startServer()
