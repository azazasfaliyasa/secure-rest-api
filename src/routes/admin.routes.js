const express = require('express');
const router = express.Router();

const auth = require('../middlewares/auth');
const rbac = require('../middlewares/rbac');
const auditLogger = require('../middlewares/auditLogger');

router.delete(
  '/users/:id',
  auth,
  rbac('admin'),
  auditLogger('DELETE_USER'),
  async (req, res) => {
    // logic delete user
    res.json({ message: 'User deleted' });
  }
);

module.exports = router;
