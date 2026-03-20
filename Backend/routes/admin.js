const express = require('express');
const router = express.Router();
const User = require('../models/User');
const BloodRequest = require('../models/BloodRequest');

// Admin credentials (simple hardcoded for college event)
const ADMIN_EMAIL = 'admin@bloodconnect.com';
const ADMIN_PASSWORD = 'admin123';

// @route   POST /api/admin/login
router.post('/login', (req, res) => {
  const { email, password } = req.body;
  if (email === ADMIN_EMAIL && password === ADMIN_PASSWORD) {
    return res.json({ success: true, admin: true });
  }
  return res.status(401).json({ message: 'Invalid admin credentials' });
});

// @route   GET /api/admin/users
router.get('/users', async (req, res) => {
  try {
    const users = await User.find().select('-password').sort({ createdAt: -1 });
    res.json(users);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch users' });
  }
});

// @route   GET /api/admin/requests
router.get('/requests', async (req, res) => {
  try {
    const requests = await BloodRequest.find().populate('requesterId', 'name phone email bloodGroup').sort({ createdAt: -1 });
    res.json(requests);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch requests' });
  }
});

module.exports = router;
