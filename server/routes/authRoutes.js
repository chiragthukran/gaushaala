const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const User = require('../models/User');

// Register (Protected or One-time setup)
router.post('/register', async (req, res) => {
    try {
        const { username, password, shelterId } = req.body;
        if (!shelterId) {
            return res.status(400).json({ message: 'Shelter ID is required' });
        }
        const user = new User({ username, password, shelterId });
        await user.save();
        res.status(201).json({ message: 'User created successfully' });
    } catch (err) {
        if (err.code === 11000) {
            return res.status(400).json({ message: 'Username already exists' });
        }
        res.status(400).json({ message: err.message });
    }
});

// Login
router.post('/login', async (req, res) => {
    try {
        const { username, password } = req.body;
        const user = await User.findOne({ username });
        if (!user) {
            console.log('Login failed: User not found', username);
            return res.status(400).json({ message: 'Invalid credentials' });
        }
        console.log('Login attempt for:', username, 'ShelterID:', user.shelterId);

        const isMatch = await user.comparePassword(password);
        if (!isMatch) {
            return res.status(400).json({ message: 'Invalid credentials' });
        }

        // Handle legacy users without shelterId
        const shelterId = user.shelterId || 'default_shelter';

        const token = jwt.sign(
            { id: user._id, role: user.role, shelterId: shelterId },
            process.env.JWT_SECRET || 'secret_key_change_this',
            { expiresIn: '1d' }
        );

        res.json({ token, user: { id: user._id, username: user.username, role: user.role, shelterId: shelterId } });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

module.exports = router;
