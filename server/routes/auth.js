const express = require('express');
const router = express.Router();
const Admin = require('../models/Admin');
const jwt = require('jsonwebtoken');

// Generate Token
const generateToken = (id) => {
    return jwt.sign({ id }, process.env.JWT_SECRET || 'your_super_secret_key_12345', {
        expiresIn: process.env.JWT_EXPIRES_IN || '30d'
    });
};

// @route   POST /api/auth/login
// @desc    Admin login
router.post('/login', async (req, res) => {
    const { email, password } = req.body;

    if (!email || !password) {
        return res.status(400).json({ success: false, message: 'Please provide email and password' });
    }

    try {
        const admin = await Admin.findOne({ where: { email: email.toLowerCase() } });
        if (!admin || !(await admin.matchPassword(password))) {
            return res.status(401).json({ success: false, message: 'Invalid credentials' });
        }

        const token = generateToken(admin.id);
        res.status(200).json({ success: true, token, user: { id: admin.id, email: admin.email } });
    } catch (err) {
        res.status(500).json({ success: false, message: 'Server error', error: err.message });
    }
});

// @route   POST /api/auth/register-initial (Used for seeding)
router.post('/register-initial', async (req, res) => {
    const { email, password, secretKey } = req.body;
    
    if (secretKey !== 'admin-setup-123') {
        return res.status(401).json({ success: false, message: 'Unauthorized' });
    }

    try {
        const admin = await Admin.create({ email, password });
        res.status(201).json({ success: true, admin: { id: admin.id, email: admin.email } });
    } catch (err) {
        res.status(500).json({ success: false, message: 'Server error', error: err.message });
    }
});

module.exports = router;
