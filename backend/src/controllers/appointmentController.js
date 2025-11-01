const Appointment = require('../models/appointment.model');
const Patient = require('../models/patient.model');
const User = require('../models/user.model');

// Book a new appointment
const bookAppointment = async (req, res) => {
  try {
    const patientId = req.session.patientId;
    const { doctorId, datetime, reason, symptoms } = req.body;
    
    // Validate required fields
    if (!doctorId || !datetime) {
      return res.status(400).json({
        error: true,
        message: 'Doctor ID and datetime are required'
      });
    }
    
    // Validate datetime is in the future
    const appointmentDate = new Date(datetime);
    if (appointmentDate <= new Date()) {
      return res.status(400).json({
        error: true,
        message: 'Appointment must be in the future'
      });
    }
    
    // Verify doctor exists (optional - depends on if doctor module is ready)
    // For now, we'll accept any doctorId
    
    // Create appointment
    try {
      const appointment = await Appointment.create({
        patient: patientId,
        doctor: doctorId,
        datetime: appointmentDate,
        reason: reason || '',
        symptoms: symptoms || '',
        status: 'pending'
      });
      
      // Populate patient and doctor info for response
      await appointment.populate('patient', 'name phone');
      
      res.status(201).json({
        success: true,
        message: 'Appointment booked successfully',
        appointment: appointment
      });
      
    } catch (error) {
      // Check if error is due to duplicate appointment (double-booking)
      if (error.code === 11000) {
        return res.status(409).json({
          error: true,
          message: 'This doctor already has an appointment at this time. Please choose a different time slot.',
          errorCode: 'DOUBLE_BOOKING'
        });
      }
      throw error; // Re-throw other errors
    }
    
  } catch (error) {
    console.error('Book appointment error:', error);
    res.status(500).json({
      error: true,
      message: 'Failed to book appointment',
      details: error.message
    });
  }
};

// Get all appointments for current patient
const getMyAppointments = async (req, res) => {
  try {
    const patientId = req.session.patientId;
    const { status } = req.query; // Optional filter by status
    
    // Build query
    const query = { patient: patientId };
    if (status) {
      query.status = status;
    }
    
    // Find appointments, sorted by datetime (newest first)
    const appointments = await Appointment.find(query)
      .populate('patient', 'name phone')
      .sort({ datetime: -1 }); // Descending order (most recent first)
    
    res.status(200).json({
      success: true,
      count: appointments.length,
      appointments: appointments
    });
    
  } catch (error) {
    console.error('Get appointments error:', error);
    res.status(500).json({
      error: true,
      message: 'Failed to get appointments',
      details: error.message
    });
  }
};

// Get single appointment by ID
const getAppointmentById = async (req, res) => {
  try {
    const patientId = req.session.patientId;
    const { id } = req.params;
    
    const appointment = await Appointment.findOne({
      _id: id,
      patient: patientId // Ensure patient can only see their own appointments
    }).populate('patient', 'name phone');
    
    if (!appointment) {
      return res.status(404).json({
        error: true,
        message: 'Appointment not found'
      });
    }
    
    res.status(200).json({
      success: true,
      appointment: appointment
    });
    
  } catch (error) {
    console.error('Get appointment error:', error);
    res.status(500).json({
      error: true,
      message: 'Failed to get appointment',
      details: error.message
    });
  }
};

module.exports = {
  bookAppointment,
  getMyAppointments,
  getAppointmentById
};