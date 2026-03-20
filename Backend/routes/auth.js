const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const { sendWelcomeEmail } = require('../utils/emailService');

// @route   POST /api/auth/register
// @desc    Register user and send welcome email
router.post('/register', async (req, res) => {
  try {
    const { name, phone, aadharNumber, bloodGroup, email, password } = req.body;

    // Check if user exists (by email or aadhar)
    const existingUser = await User.findOne({ $or: [{ email }, { aadharNumber }] });
    if (existingUser) {
      return res.status(400).json({ message: 'User already exists with that email or Aadhar number.' });
    }

    // Hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // Create user
    const newUser = new User({
      name,
      phone,
      aadharNumber,
      bloodGroup,
      email,
      password: hashedPassword
    });

    await newUser.save();

    // Send Welcome Email
    await sendWelcomeEmail(email, name);

    // Create JWT
    const payload = { user: { id: newUser.id } };
    const token = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: '1h' });

    res.status(201).json({ token, user: { id: newUser._id, name, email, bloodGroup } });
  } catch (error) {
    console.error('Registration Error:', error);
    res.status(500).json({ message: 'Server error during registration.' });
  }
});

// @route   POST /api/auth/login
// @desc    Authenticate user & get token
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    // Check for user
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: 'Invalid Credentials' });
    }

    // Validate password
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: 'Invalid Credentials' });
    }

    const payload = { user: { id: user.id } };
    const token = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: '5h' });

    res.json({ token, user: { id: user._id, name: user.name, email: user.email, bloodGroup: user.bloodGroup } });
  } catch (error) {
    console.error('Login Error:', error);
    res.status(500).json({ message: 'Server error during login.' });
  }
});

module.exports = router;
