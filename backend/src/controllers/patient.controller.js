const Patient = require('../models/patient.model');
const User = require('../models/user.model');

// Get current patient profile
const getMyProfile = async (req, res) => {
  try {
    // Get patient ID from session
    const patientId = req.session.patientId;
    
    if (!patientId) {
      return res.status(404).json({
        error: true,
        message: 'Patient profile not found'
      });
    }
    
    // Find patient and populate user data
    const patient = await Patient.findById(patientId).populate('user', 'email role isActive');
    
    if (!patient) {
      return res.status(404).json({
        error: true,
        message: 'Patient profile not found'
      });
    }
    
    res.status(200).json({
      success: true,
      patient: patient
    });
    
  } catch (error) {
    console.error('Get profile error:', error);
    res.status(500).json({
      error: true,
      message: 'Failed to get profile',
      details: error.message
    });
  }
};

// Update current patient profile
const updateMyProfile = async (req, res) => {
  try {
    const patientId = req.session.patientId;
    
    if (!patientId) {
      return res.status(404).json({
        error: true,
        message: 'Patient profile not found'
      });
    }
    
    // Fields that can be updated
    const allowedUpdates = [
      'name',
      'phone',
      'dateOfBirth',
      'gender',
      'address',
      'emergencyContact',
      'bloodType',
      'allergies',
      'chronicConditions',
      'currentMedications'
    ];
    
    // Filter request body to only include allowed fields
    const updates = {};
    allowedUpdates.forEach(field => {
      if (req.body[field] !== undefined) {
        updates[field] = req.body[field];
      }
    });
    
    // Check if there are any updates
    if (Object.keys(updates).length === 0) {
      return res.status(400).json({
        error: true,
        message: 'No valid fields to update'
      });
    }
    
    // Update patient
    const patient = await Patient.findByIdAndUpdate(
      patientId,
      updates,
      { 
        new: true, // Return updated document
        runValidators: true // Run model validators
      }
    ).populate('user', 'email role');
    
    if (!patient) {
      return res.status(404).json({
        error: true,
        message: 'Patient profile not found'
      });
    }
    
    res.status(200).json({
      success: true,
      message: 'Profile updated successfully',
      patient: patient
    });
    
  } catch (error) {
    console.error('Update profile error:', error);
    res.status(500).json({
      error: true,
      message: 'Failed to update profile',
      details: error.message
    });
  }
};

module.exports = {
  getMyProfile,
  updateMyProfile
};