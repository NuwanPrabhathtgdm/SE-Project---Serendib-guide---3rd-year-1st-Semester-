const express = require('express');
const router = express.Router();
const Hotel = require('../models/Hotel');
const authMiddleware = require('../middleware/authMiddleware');
const upload = require('../middleware/uploadMiddleware');
const { body, validationResult } = require('express-validator');

// MOCK DATA STORE (In-Memory)
let hotelsData = [
    {
        _id: '1',
        user: 'demo-user-id',
        name: 'Grand Hotel',
        location: 'Nuwara Eliya',
        type: 'Hotel',
        pricePerNight: 150,
        rooms: 20,
        images: ['https://images.unsplash.com/photo-1566073771259-6a8506099945?w=500&q=80'],
        description: 'Luxury hotel in the hills.'
    },
    {
        _id: '2',
        user: 'other-user',
        name: 'Beach Resort',
        location: 'Bentota',
        type: 'Resort',
        pricePerNight: 200,
        rooms: 50,
        images: ['https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=500&q=80'],
        description: 'Beautiful beachside resort.'
    }
];

// @route   GET api/hotels
// @desc    Get all hotels
// @access  Public
router.get('/', async (req, res) => {
    try {
        if (process.env.DEMO_MODE === 'true') {
            return res.json(hotelsData);
        }
        const hotels = await Hotel.find().sort({ createdAt: -1 });
        res.json(hotels);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

// @route   POST api/hotels
// @desc    Register or update a hotel
router.post(
    '/',
    authMiddleware,
    upload.array('images', 5),
    [
        body('name').notEmpty().withMessage('Hotel name is required'),
        body('location').notEmpty().withMessage('Location is required'),
        body('type').notEmpty().withMessage('Property type is required'),
        body('rooms').isNumeric().withMessage('Number of rooms must be a number'),
        body('pricePerNight').isNumeric().withMessage('Price per night must be a number'),
    ],
    async (req, res) => {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ errors: errors.array() });
        }

        try {
            const { name, location, type, rooms, pricePerNight, description } = req.body;
            let imagePaths = [];

            // DEMO MODE LOGIC
            if (process.env.DEMO_MODE === 'true') {
                if (req.files && req.files.length > 0) {
                    imagePaths = req.files.map(file => `/uploads/${file.filename}`);
                }

                const existingIndex = hotelsData.findIndex(h => h.user === req.user.id);

                const newHotel = {
                    _id: existingIndex !== -1 ? hotelsData[existingIndex]._id : Date.now().toString(),
                    user: req.user.id,
                    name,
                    location,
                    type,
                    rooms,
                    pricePerNight,
                    description,
                    images: existingIndex !== -1 && imagePaths.length === 0 ? hotelsData[existingIndex].images : imagePaths.length > 0 ? imagePaths : []
                };

                if (existingIndex !== -1) {
                    // Update
                    if (imagePaths.length > 0) newHotel.images = imagePaths;
                    else newHotel.images = hotelsData[existingIndex].images;

                    hotelsData[existingIndex] = newHotel;
                } else {
                    // Create
                    hotelsData.unshift(newHotel);
                }
                return res.json(newHotel);
            }

            // MONGODB LOGIC
            if (req.files && req.files.length > 0) {
                imagePaths = req.files.map(file => `/uploads/${file.filename}`);
            }

            let hotel = await Hotel.findOne({ user: req.user.id });
            if (hotel) {
                // Update existing hotel
                const updateData = {
                    name,
                    location,
                    type,
                    rooms,
                    pricePerNight,
                    description
                };

                if (imagePaths.length > 0) {
                    updateData.images = imagePaths;
                }

                hotel = await Hotel.findOneAndUpdate(
                    { user: req.user.id },
                    { $set: updateData },
                    { new: true }
                );
                return res.json(hotel);
            }

            // Create new hotel
            const newHotel = new Hotel({
                user: req.user.id,
                name,
                location,
                type,
                rooms,
                pricePerNight,
                description,
                images: imagePaths
            });

            await newHotel.save();
            res.json(newHotel);
        } catch (err) {
            console.error(err.message);
            res.status(500).json({ message: err.message });
        }
    }
);

// @route   GET api/hotels/me
// @desc    Get current user's hotel profile
// @access  Private
router.get('/me', authMiddleware, async (req, res) => {
    try {
        if (process.env.DEMO_MODE === 'true') {
            const hotel = hotelsData.find(h => h.user === req.user.id);
            if (!hotel) return res.status(404).json({ message: 'Hotel not found' });
            return res.json(hotel);
        }

        const hotel = await Hotel.findOne({ user: req.user.id });
        if (!hotel) return res.json(null);
        res.json(hotel);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

module.exports = router;
