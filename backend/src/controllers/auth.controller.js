const User = require('../models/user.model');
const Patient = require('../models/patient.model');

// Register new patient
const register = async (req, res) => {
  try {
    const { email, password, name, phone } = req.body;
    
    if (!email || !password || !name || !phone) {
      return res.status(400).json({
        error: true,
        message: 'Please provide email, password, name, and phone'
      });
    }
    
    // Check if user exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(409).json({
        error: true,
        message: 'User with this email already exists'
      });
    }
    
    // Create user
    const user = await User.create({
      email,
      password,
      role: 'patient'
    });
    
    // Create patient profile
    const patient = await Patient.create({
      user: user._id,
      name,
      phone
    });
    
    // Create session
    req.session.userId = user._id;
    req.session.role = user.role;
    req.session.patientId = patient._id;
    
    res.status(201).json({
      success: true,
      message: 'Patient registered successfully',
      user: {
        id: user._id,
        email: user.email,
        role: user.role
      },
      patient: {
        id: patient._id,
        name: patient.name,
        phone: patient.phone
      }
    });
    
  } catch (error) {
    console.error('Register error:', error);
    res.status(500).json({
      error: true,
      message: 'Registration failed',
      details: error.message
    });
  }
};

// Login user
const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    
    if (!email || !password) {
      return res.status(400).json({
        error: true,
        message: 'Please provide email and password'
      });
    }
    
    // Find user
    const user = await User.findOne({ email }).select('+password');
    if (!user) {
      return res.status(401).json({
        error: true,
        message: 'Invalid email or password'
      });
    }
    
    // Check if active
    if (!user.isActive) {
      return res.status(403).json({
        error: true,
        message: 'Account is deactivated'
      });
    }
    
    // Verify password
    const isPasswordValid = await user.comparePassword(password);
    if (!isPasswordValid) {
      return res.status(401).json({
        error: true,
        message: 'Invalid email or password'
      });
    }
    
    // Get patient profile
    const patient = await Patient.findOne({ user: user._id });
    
    // Create session
    req.session.userId = user._id;
    req.session.role = user.role;
    if (patient) {
      req.session.patientId = patient._id;
    }
    
    res.status(200).json({
      success: true,
      message: 'Login successful',
      user: {
        id: user._id,
        email: user.email,
        role: user.role
      },
      patient: patient ? {
        id: patient._id,
        name: patient.name,
        phone: patient.phone
      } : null
    });
    
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({
      error: true,
      message: 'Login failed',
      details: error.message
    });
  }
};

// Logout
const logout = async (req, res) => {
  try {
    req.session.destroy((err) => {
      if (err) {
        return res.status(500).json({
          error: true,
          message: 'Logout failed'
        });
      }
      
      res.clearCookie('connect.sid');
      
      res.status(200).json({
        success: true,
        message: 'Logout successful'
      });
    });
  } catch (error) {
    console.error('Logout error:', error);
    res.status(500).json({
      error: true,
      message: 'Logout failed'
    });
  }
};

// Get current user
const getCurrentUser = async (req, res) => {
  try {
    const userId = req.session.userId;
    
    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({
        error: true,
        message: 'User not found'
      });
    }
    
    const patient = await Patient.findOne({ user: userId });
    
    res.status(200).json({
      success: true,
      user: {
        id: user._id,
        email: user.email,
        role: user.role
      },
      patient: patient || null
    });
  } catch (error) {
    console.error('Get user error:', error);
    res.status(500).json({
      error: true,
      message: 'Failed to get user info'
    });
  }
};

module.exports = {
  register,
  login,
  logout,
  getCurrentUser
};