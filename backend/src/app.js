const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const session = require('express-session');
const sessionConfig = require('./config/session');

const app = express();

// Security middleware
app.use(helmet());

// CORS - allow frontend to talk to backend
app.use(cors({
  origin: process.env.FRONTEND_URL,
  credentials: true // Allow cookies
}));

// Body parsing middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Session middleware
app.use(session(sessionConfig));

// Test route
app.get('/', (req, res) => {
  res.json({ 
    ok: true, 
    message: 'SmartHealth Patient API is running!',
    timestamp: new Date().toISOString()
  });
});

// Health check route
app.get('/health', (req, res) => {
  res.json({ status: 'healthy', database: 'connected' });
});

// API Routes
const authRoutes = require('./routes/auth.routes');
const patientRoutes = require('./routes/patient.routes');
const appointmentRoutes = require('./routes/appointmentRoutes');

app.use('/api/auth', authRoutes);
app.use('/api/patient', patientRoutes);
app.use('/api/patient/appointments', appointmentRoutes); 

// Error handling middleware (catches any errors)
app.use((err, req, res, next) => {
  console.error('❌ Error:', err.stack);
  res.status(err.status || 500).json({
    error: true,
    message: err.message || 'Internal Server Error'
  });
});

module.exports = app;