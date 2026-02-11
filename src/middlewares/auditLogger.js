const writeAuditLog = require('../utils/auditLogWriter');

function auditLogger(action) {
  return (req, res, next) => {
    res.on('finish', () => {
      writeAuditLog({
        timestamp: new Date().toISOString(),
        userId: req.user?.id || 'anonymous',
        role: req.user?.role || 'unknown',
        action,
        method: req.method,
        path: req.originalUrl,
        ip: req.ip,
        userAgent: req.headers['user-agent'],
        status: res.statusCode
      });
    });

    next();
  };
}

module.exports = auditLogger;
