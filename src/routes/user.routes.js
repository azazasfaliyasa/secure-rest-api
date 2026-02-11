const express = require('express');
const router = express.Router();

const auth = require('../middlewares/auth');
const auditLogger = require('../middlewares/auditLogger');

router.put(
  '/profile',
  auth,
  auditLogger('UPDATE_PROFILE'),
  async (req, res) => {
    res.json({ message: 'Profile updated' });
  }
);

module.exports = router;
