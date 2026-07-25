// authRoutes.js
const express = require('express');
const router = express.Router();
const { registerAdmin, loginAdmin } = require('../controllers/authController');

// POST /api/auth/register  -> only used once to create your admin account
router.post('/register', registerAdmin);

// POST /api/auth/login
router.post('/login', loginAdmin);

module.exports = router;
