const express = require('express');
const router = express.Router();
const User = require('../models/User');
const authMiddleware = require('../middleware/authMiddleware');

// @route   GET api/users/me
// @desc    Get current user info
// @access  Private
router.get('/me', authMiddleware, async (req, res) => {
  try {
    if (process.env.DEMO_MODE === 'true') {
      return res.json(global.mockUser || {
        name: 'Demo Tourist',
        email: 'tourist@demo.com',
        interests: global.mockUserInterests || []
      });
    }
    const user = await User.findById(req.user.id).select('-password');
    res.json(user);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// @route   PUT api/users/interests
// @desc    Update user travel interests
// @access  Private
router.put('/interests', authMiddleware, async (req, res) => {
  try {
    const { interests } = req.body;
    if (process.env.DEMO_MODE === 'true') {
      global.mockUserInterests = interests;
      return res.json({ success: true, interests });
    }
    const user = await User.findByIdAndUpdate(
      req.user.id,
      { $set: { interests } },
      { new: true }
    ).select('-password');
    res.json(user);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// @route   GET api/users
// @desc    Get all users (Admin only)
// @access  Private/Admin
router.get('/', authMiddleware, async (req, res) => {
  try {
    if (process.env.DEMO_MODE === 'true') {
      return res.json([
        { _id: '1', name: 'John Doe', email: 'john@example.com', role: 'tourist' },
        { _id: '2', name: 'Saman Silva', email: 'saman@driver.com', role: 'driver' },
        { _id: '3', name: 'Hotel One', email: 'contact@hotelone.com', role: 'hotel_owner' }
      ]);
    }

    // Check if user is admin
    // Note: authMiddleware adds req.user = { id: ... } from token.
    // We need to fetch the full user to check role, OR if token includes role.
    // Let's fetch user role.
    const user = await User.findById(req.user.id);
    if (user.role !== 'admin') {
      return res.status(403).json({ message: 'Access denied: Admin only' });
    }

    const users = await User.find().select('-password').sort({ createdAt: -1 });
    res.json(users);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

module.exports = router;