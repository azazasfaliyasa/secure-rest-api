const fs = require('fs');
const path = require('path');

const logPath = path.join(__dirname, '../logs/audit.log');

function writeAuditLog(data) {
  const logEntry = JSON.stringify(data) + '\n';

  fs.appendFile(logPath, logEntry, (err) => {
    if (err) {
      console.error('❌ Failed write audit log', err);
    }
  });
}

module.exports = writeAuditLog;
