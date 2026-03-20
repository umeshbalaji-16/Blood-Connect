const mongoose = require('mongoose');

const BloodRequestSchema = new mongoose.Schema({
  requesterId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  bloodGroupNeeded: { type: String, required: true },
  patientName: { type: String, required: true },
  hospital: { type: String, required: true },
  unitsNeeded: { type: Number, default: 1, min: 1 },
  urgency: { type: String, enum: ['Normal', 'Urgent', 'Critical'], default: 'Normal' },
  contactNumber: { type: String, required: true },
  notes: { type: String, default: '' },
  status: { type: String, enum: ['Pending', 'Fulfilled', 'Cancelled'], default: 'Pending' },
  donorsAlerted: { type: Number, default: 0 },
  createdAt: { type: Date, default: Date.now }
}, { collection: 'Requests' });

module.exports = mongoose.model('BloodRequest', BloodRequestSchema);
