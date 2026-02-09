const express = require('express');
const router = express.Router();
const Driver = require('../models/Driver');
const authMiddleware = require('../middleware/authMiddleware');
const upload = require('../middleware/uploadMiddleware');
const { body, validationResult } = require('express-validator');

// MOCK DATA STORE (In-Memory)
let driversData = [
    {
        _id: '1',
        user: 'demo-user-id', // Assign to demo user so it shows in dashboard
        name: 'Saman Silva',
        location: 'Colombo',
        vehicleType: 'Car',
        vehicleModel: 'Toyota Prius',
        pricePerDay: 45,
        rating: 4.8,
        images: ['https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?w=500&q=80'],
        description: 'Experienced driver with 10 years of experience.'
    },
    {
        _id: '2',
        user: 'other-user',
        name: 'Kamal Perera',
        location: 'Kandy',
        vehicleType: 'Van',
        vehicleModel: 'Toyota HiAce',
        pricePerDay: 60,
        rating: 4.9,
        images: ['https://images.unsplash.com/photo-1570125909232-eb263c188f7e?w=500&q=80'],
        description: 'Safe and reliable van driver for family trips.'
    }
];

// @route   GET api/drivers
router.get('/', async (req, res) => {
    try {
        if (process.env.DEMO_MODE === 'true') {
            return res.json(driversData);
        }
        const drivers = await Driver.find().sort({ createdAt: -1 });
        res.json(drivers);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

// @route   POST api/drivers
// @desc    Register or update driver profile
// @access  Private
router.post(
    '/',
    authMiddleware,
    upload.single('image'),
    [
        body('name').notEmpty().withMessage('Name is required'),
        body('location').notEmpty().withMessage('Location is required'),
        body('vehicleType').notEmpty().withMessage('Vehicle type is required'),
        body('pricePerDay').isNumeric().withMessage('Price per day must be a number'),
    ],
    async (req, res) => {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ errors: errors.array() });
        }

        try {
            const { name, location, vehicleType, vehicleModel, licensePlate, pricePerDay, description } = req.body;

            // DEMO MODE LOGIC
            if (process.env.DEMO_MODE === 'true') {
                const existingIndex = driversData.findIndex(d => d.user === req.user.id);

                const newDriver = {
                    _id: existingIndex !== -1 ? driversData[existingIndex]._id : Date.now().toString(),
                    user: req.user.id,
                    name,
                    location,
                    vehicleType,
                    vehicleModel,
                    licensePlate,
                    pricePerDay,
                    description,
                    rating: existingIndex !== -1 ? driversData[existingIndex].rating : 5.0, // Default rating
                    images: existingIndex !== -1 ? driversData[existingIndex].images : []
                };

                if (req.file) {
                    newDriver.images = [`/uploads/${req.file.filename}`];
                }

                if (existingIndex !== -1) {
                    driversData[existingIndex] = newDriver;
                } else {
                    driversData.unshift(newDriver);
                }

                return res.json(newDriver);
            }

            // MONGODB LOGIC
            const updateData = {
                name,
                location,
                vehicleType,
                vehicleModel,
                licensePlate,
                pricePerDay,
                description
            };

            // Handle image upload and normalize image path
            if (req.file) {
                updateData.images = [`/uploads/${req.file.filename}`];
            } else if (req.body.images && Array.isArray(req.body.images) && req.body.images.length > 0) {
                // Normalize any provided image paths
                updateData.images = req.body.images.map(img =>
                    img.startsWith('/uploads/') ? img : `/uploads/${img.replace(/^.*[\\\/]/, '')}`
                );
            }

            let driver = await Driver.findOne({ user: req.user.id });
            if (driver) {
                // If no new file uploaded, preserve existing images
                if (!req.file && driver.images && driver.images.length > 0) {
                    updateData.images = driver.images;
                } else if (!req.file) {
                    // If no file and no existing images, set empty array
                    updateData.images = [];
                }

                driver = await Driver.findOneAndUpdate(
                    { user: req.user.id },
                    { $set: updateData },
                    { new: true }
                );
                return res.json(driver);
            }

            // Creating new driver
            const newDriver = new Driver({
                ...updateData,
                user: req.user.id,
                images: updateData.images || [] // Ensure images array is always set
            });

            await newDriver.save();
            res.json(newDriver);
        } catch (err) {
            console.error(err.message);
            res.status(500).json({ message: err.message });
        }
    }
);

// @route   GET api/drivers/me
// @desc    Get current user's driver profile
// @access  Private
router.get('/me', authMiddleware, async (req, res) => {
    try {
        if (process.env.DEMO_MODE === 'true') {
            const driver = driversData.find(d => d.user === req.user.id);
            if (!driver) return res.status(404).json({ message: 'Driver profile not found' });
            return res.json(driver);
        }

        const driver = await Driver.findOne({ user: req.user.id });
        if (!driver) return res.json(null);
        res.json(driver);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

module.exports = router;
