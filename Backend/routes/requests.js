const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const BloodRequest = require('../models/BloodRequest');
const User = require('../models/User');
const { sendBloodAlertEmail } = require('../utils/emailService');

// Auth middleware
const authMiddleware = (req, res, next) => {
  const token = req.header('Authorization');
  if (!token) return res.status(401).json({ message: 'No token, authorization denied' });
  try {
    const decoded = jwt.verify(token.replace('Bearer ', ''), process.env.JWT_SECRET);
    req.user = decoded.user;
    next();
  } catch (err) {
    res.status(401).json({ message: 'Token is not valid' });
  }
};

// @route   POST /api/requests
// @desc    Create a blood request and alert matching donors
router.post('/', authMiddleware, async (req, res) => {
  try {
    const { bloodGroupNeeded, patientName, hospital, unitsNeeded, urgency, contactNumber, notes } = req.body;

    const requester = await User.findById(req.user.id).select('-password');
    if (!requester) return res.status(404).json({ message: 'User not found' });

    const newRequest = new BloodRequest({
      requesterId: requester._id,
      bloodGroupNeeded,
      patientName,
      hospital,
      unitsNeeded: unitsNeeded || 1,
      urgency: urgency || 'Normal',
      contactNumber,
      notes: notes || ''
    });

    await newRequest.save();

    // Find matching donors
    const matchingDonors = await User.find({
      bloodGroup: bloodGroupNeeded,
      _id: { $ne: requester._id }
    });

    const donorEmails = matchingDonors.map(d => d.email);

    // Update donors alerted count
    newRequest.donorsAlerted = donorEmails.length;
    await newRequest.save();

    // Send detailed emails
    if (donorEmails.length > 0) {
      await sendBloodAlertEmail(donorEmails, {
        bloodGroupNeeded,
        patientName,
        hospital,
        unitsNeeded: unitsNeeded || 1,
        urgency: urgency || 'Normal',
        contactNumber,
        notes: notes || '',
        requesterName: requester.name
      });
    }

    res.status(201).json({
      message: 'Blood request initiated successfully!',
      request: newRequest,
      donorsAlerted: donorEmails.length
    });
  } catch (error) {
    console.error('Blood Request Error:', error);
    res.status(500).json({ message: 'Server error processing blood request.' });
  }
});

// @route   GET /api/requests
// @desc    Get all requests
router.get('/', async (req, res) => {
  try {
    const requests = await BloodRequest.find().populate('requesterId', 'name phone email').sort({ createdAt: -1 });
    res.json(requests);
  } catch (error) {
    res.status(500).json({ message: 'Server error fetching requests.' });
  }
});

// @route   GET /api/requests/my
// @desc    Get current user's own requests
router.get('/my', authMiddleware, async (req, res) => {
  try {
    const requests = await BloodRequest.find({ requesterId: req.user.id }).sort({ createdAt: -1 });
    res.json(requests);
  } catch (error) {
    res.status(500).json({ message: 'Server error fetching your requests.' });
  }
});

// @route   PATCH /api/requests/:id/status
// @desc    Update request status (only the requester can update)
router.patch('/:id/status', authMiddleware, async (req, res) => {
  try {
    const { status } = req.body;
    if (!['Pending', 'Fulfilled', 'Cancelled'].includes(status)) {
      return res.status(400).json({ message: 'Invalid status. Use: Pending, Fulfilled, or Cancelled.' });
    }

    const request = await BloodRequest.findById(req.params.id);
    if (!request) return res.status(404).json({ message: 'Request not found.' });

    // Only the requester can update their own request
    if (request.requesterId.toString() !== req.user.id) {
      return res.status(403).json({ message: 'Not authorized to update this request.' });
    }

    request.status = status;
    await request.save();

    res.json({ message: `Request marked as ${status}.`, request });
  } catch (error) {
    console.error('Status Update Error:', error);
    res.status(500).json({ message: 'Server error updating status.' });
  }
});

module.exports = router;
