const express = require('express');
const router = express.Router();
const Guide = require('../models/Guide');
const authMiddleware = require('../middleware/authMiddleware');
const upload = require('../middleware/uploadMiddleware');
const { body, validationResult } = require('express-validator');

// MOCK DATA STORE (In-Memory)
let guidesData = [
  {
    _id: '1',
    user: 'demo-user-id',
    name: 'Nimal Perera',
    location: 'Galle',
    pricePerDay: 30,
    languages: ['English', 'Sinhala'],
    image: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=500&q=80',
    description: 'Official tour guide with deep historical knowledge.'
  },
  {
    _id: '2',
    user: 'other-user',
    name: 'Ravi Kumar',
    location: 'Jaffna',
    pricePerDay: 35,
    languages: ['English', 'Tamil'],
    image: 'https://images.unsplash.com/photo-1599566150163-29194dcaad36?w=500&q=80',
    description: 'Expert in northern cultural tours.'
  }
];

// @route   GET api/guides
router.get('/', async (req, res) => {
  try {
    if (process.env.DEMO_MODE === 'true') {
      return res.json(guidesData);
    }
    const guides = await Guide.find().sort({ createdAt: -1 });
    res.json(guides);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// @route   POST api/guides
// @desc    Register or update guide profile
// @access  Private
router.post(
  '/',
  authMiddleware,
  upload.single('image'),
  [
    body('name').notEmpty().withMessage('Name is required'),
    body('location').notEmpty().withMessage('Location is required'),
    body('pricePerDay').isNumeric().withMessage('Price per day must be a number'),
  ],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    try {
      const { name, location, pricePerDay, description, languages } = req.body;

      // DEMO MODE LOGIC
      if (process.env.DEMO_MODE === 'true') {
        let parsedLanguages = [];
        if (typeof languages === 'string') {
          parsedLanguages = languages.split(',').map(l => l.trim()).filter(l => l);
        } else if (Array.isArray(languages)) {
          parsedLanguages = languages;
        }

        const existingIndex = guidesData.findIndex(g => g.user === req.user.id);

        const newGuide = {
          _id: existingIndex !== -1 ? guidesData[existingIndex]._id : Date.now().toString(),
          user: req.user.id,
          name,
          location,
          pricePerDay,
          description,
          languages: parsedLanguages,
          image: existingIndex !== -1 ? guidesData[existingIndex].image : ""
        };

        if (req.file) {
          newGuide.image = `/uploads/${req.file.filename}`;
        }

        if (existingIndex !== -1) {
          guidesData[existingIndex] = newGuide;
        } else {
          guidesData.unshift(newGuide);
        }
        return res.json(newGuide);
      }

      // MONGODB LOGIC
      // Handle languages which might come as a string or array depending on FormData
      let parsedLanguages = [];
      if (typeof languages === 'string') {
        // If comma separated
        parsedLanguages = languages.split(',').map(l => l.trim()).filter(l => l);
      } else if (Array.isArray(languages)) {
        parsedLanguages = languages;
      }

      const updateData = {
        name,
        location,
        pricePerDay,
        description,
        languages: parsedLanguages
      };

      if (req.file) {
        updateData.image = `/uploads/${req.file.filename}`;
      }

      let guide = await Guide.findOne({ user: req.user.id });
      if (guide) {
        guide = await Guide.findOneAndUpdate(
          { user: req.user.id },
          { $set: updateData },
          { new: true }
        );
        return res.json(guide);
      }

      const newGuide = new Guide({ ...updateData, user: req.user.id });
      await newGuide.save();
      res.json(newGuide);
    } catch (err) {
      console.error(err.message);
      res.status(500).json({ message: err.message });
    }
  }
);

// @route   GET api/guides/me
// @desc    Get current user's guide profile
// @access  Private
router.get('/me', authMiddleware, async (req, res) => {
  try {
    if (process.env.DEMO_MODE === 'true') {
      const guide = guidesData.find(g => g.user === req.user.id);
      if (!guide) return res.status(404).json({ message: 'Guide profile not found' });
      return res.json(guide);
    }

    const guide = await Guide.findOne({ user: req.user.id });
    if (!guide) return res.json(null);
    res.json(guide);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

module.exports = router;
