const mongoose = require('mongoose');

const appointmentSchema = new mongoose.Schema({
  patient: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Patient',
    required: [true, 'Patient is required']
  },
  doctor: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User', // References doctor user
    required: [true, 'Doctor is required']
  },
  datetime: {
    type: Date,
    required: [true, 'Appointment date and time is required']
  },
  status: {
    type: String,
    enum: ['pending', 'confirmed', 'cancelled', 'completed'],
    default: 'pending'
  },
  reason: {
    type: String,
    trim: true
  },
  notes: {
    type: String,
    trim: true
  },
  symptoms: {
    type: String,
    trim: true
  },
  cancelReason: {
    type: String,
    trim: true
  }
}, {
  timestamps: true
});

// CRITICAL: Compound unique index to prevent double-booking
// Same doctor cannot have two appointments at the same time
appointmentSchema.index({ doctor: 1, datetime: 1 }, { unique: true });

// Index for faster queries
appointmentSchema.index({ patient: 1, datetime: -1 });
appointmentSchema.index({ status: 1 });

module.exports = mongoose.model('Appointment', appointmentSchema);