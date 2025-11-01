const express = require('express');
const router = express.Router();
const appointmentController = require('../controllers/appointmentController');
const { isAuthenticated, hasRole } = require('../middlewares/auth.middleware');

// All routes require authentication and patient role
router.post('/', isAuthenticated, hasRole('patient'), appointmentController.bookAppointment);
router.get('/', isAuthenticated, hasRole('patient'), appointmentController.getMyAppointments);
router.get('/:id', isAuthenticated, hasRole('patient'), appointmentController.getAppointmentById);

module.exports = router;