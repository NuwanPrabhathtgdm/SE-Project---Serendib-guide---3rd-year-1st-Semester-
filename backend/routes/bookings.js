const express = require('express');
const router = express.Router();
const Booking = require('../models/Booking');

const Driver = require('../models/Driver');
const Hotel = require('../models/Hotel');
const Guide = require('../models/Guide');
const User = require('../models/User');

// @route   GET api/bookings/provider
// @desc    Get bookings for a service provider
// @access  Private
router.get('/provider', async (req, res) => {
  try {
    if (process.env.DEMO_MODE === 'true') {
      // Mock provider bookings
      return res.json([
        { _id: 'pb1', item: 'My Service', user: { name: 'John Doe' }, date: '2026-04-01', status: 'Pending', price: 100 }
      ]);
    }

    const user = await User.findById(req.user.id);
    if (!user) return res.status(404).json({ message: 'User not found' });

    let profile = null;
    if (user.role === 'driver') {
      profile = await Driver.findOne({ user: req.user.id });
    } else if (user.role === 'hotel_owner') {
      profile = await Hotel.findOne({ user: req.user.id });
    } else if (user.role === 'guide') {
      profile = await Guide.findOne({ user: req.user.id });
    }

    if (!profile) {
      // If no profile exists yet, they can't have any bookings.
      // Return empty array instead of 404 to avoid console errors.
      return res.json([]);
    }

    const bookings = await Booking.find({ itemId: profile._id })
      .populate('user', 'name email') // Populate user details who made the booking
      .sort({ date: -1 });

    res.json(bookings);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// @route   GET api/bookings
// @desc    Get all bookings for the current user
// @access  Private
router.get('/', async (req, res) => {
  try {
    if (process.env.DEMO_MODE === 'true') {
      const defaultBookings = [
        { _id: 'b1', item: 'Grand Serendib Hotel', type: 'Hotel', status: 'Confirmed', date: '2026-03-15', price: 150 },
        { _id: 'b2', item: 'Asela Gunawardena', type: 'Guide', status: 'Pending', date: '2026-03-16', price: 35 }
      ];
      return res.json(global.mockBookings || defaultBookings);
    }
    const bookings = await Booking.find({ user: req.user.id }).sort({ date: -1 });
    res.json(bookings);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// @route   POST api/bookings
// @desc    Create a new booking
// @access  Private
router.post('/', async (req, res) => {
  try {
    if (process.env.DEMO_MODE === 'true') {
      const newBooking = {
        ...req.body,
        _id: 'b-' + Date.now(),
        user: req.user.id,
        status: 'Pending'
      };
      global.mockBookings = [newBooking, ...(global.mockBookings || [])];
      return res.json(newBooking);
    }

    const { itemId, itemModel, item, type, date, price } = req.body;
    const newBooking = new Booking({
      user: req.user.id,
      itemId,
      itemModel,
      item,
      type,
      date,
      price
    });

    const booking = await newBooking.save();
    res.json(booking);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

module.exports = router;