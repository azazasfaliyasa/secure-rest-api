# Secure REST API (Node.js + PostgreSQL)

## 🔐 Features
- JWT Authentication
- Role-Based Access Control (Admin/User)
- Rate Limiting (Global + Auth + Admin)
- Helmet Security Headers
- Audit Logging
- Supabase PostgreSQL Integration
- Graceful Shutdown
- Health Check Endpoint

## 🏗 Tech Stack
- Node.js
- Express.js
- PostgreSQL (Supabase)
- JWT
- express-rate-limit
- Helmet

## 🚀 Getting Started

### 1. Clone
git clone https://github.com/yourusername/secure-rest-api.git
cd secure-rest-api

### 2. Install
npm install

### 3. Setup Environment
Copy `.env.example` → `.env`

### 4. Run
npm run dev

## 📌 API Endpoints

| Method | Endpoint | Access |
|--------|----------|--------|
| POST | /auth/register | Public |
| POST | /auth/login | Public |
| GET | /me | Authenticated |
| GET | /admin/dashboard | Admin |
| GET | /user/profile | User |

## 🛡 Security Implementation
- OWASP A01: Broken Access Control → RBAC
- OWASP A07: Identification & Authentication → JWT
- OWASP A05: Security Misconfiguration → Helmet
- OWASP A04: Insecure Design → Rate Limiting

## 🔒 Security Highlights
- Layered rate limiting (global, auth, admin)
- Role-based access control enforcement
- Secure HTTP headers via Helmet
- Environment variable protection
- Supabase connection via secure pooler
- Graceful shutdown for production readiness

⚠ Never commit your .env file. Use .env.example as template.
