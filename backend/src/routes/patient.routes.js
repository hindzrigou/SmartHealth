const express = require('express');
const router = express.Router();
const patientController = require('../controllers/patient.controller');
const { isAuthenticated, hasRole } = require('../middlewares/auth.middleware');

// All routes require authentication and patient role
router.get('/me', isAuthenticated, hasRole('patient'), patientController.getMyProfile);
router.put('/me', isAuthenticated, hasRole('patient'), patientController.updateMyProfile);

module.exports = router;
