const express = require('express');
const { body, validationResult } = require('express-validator');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');

const router = express.Router();

// Register
router.post('/register', [
  body('name').notEmpty().withMessage('Name is required'),
  body('email').isEmail().withMessage('Valid email is required'),
  body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters'),
], async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  const { name, email, password } = req.body;

  try {
    if (process.env.DEMO_MODE === 'true') {
      global.mockUser = { name, email };
      return res.status(201).json({ token: 'demo-token-' + Date.now(), message: 'Demo mode registration successful' });
    }

    let user = await User.findOne({ email });
    if (user) {
      return res.status(400).json({ message: 'User already exists' });
    }

    user = new User({ name, email, password, role: req.body.role || 'tourist' });
    await user.save();

    const token = jwt.sign({ id: user.id, name: user.name, email: user.email }, process.env.JWT_SECRET, { expiresIn: '1h' });
    res.status(201).json({ token });
  } catch (err) {
    console.error('Error in /register route:', err.message);
    res.status(500).json({ message: 'Server error. Please try again later.' });
  }
});

// Login
router.post('/login', [
  body('email').isEmail().withMessage('Valid email is required'),
  body('password').notEmpty().withMessage('Password is required'),
], async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  const { email, password } = req.body;

  try {
    if (process.env.DEMO_MODE === 'true') {
      global.mockUser = { name: email.split('@')[0], email };
      return res.json({ token: 'demo-token-' + Date.now(), message: 'Demo mode login successful' });
    }

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }
    const token = jwt.sign({ id: user.id, name: user.name, email: user.email }, process.env.JWT_SECRET, { expiresIn: '1h' });

    // Include the user's profile picture in the response
    res.json({
      token,
      profilePicture: user.profilePicture || null, // Return the profile picture if available
      role: user.role,
    });
  } catch (err) {
    console.error('Login Error:', {
      message: err.message,
      stack: err.stack,
      requestBody: req.body,
    });
    res.status(500).send('Server error');
  }
});

module.exports = router;