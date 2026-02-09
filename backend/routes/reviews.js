const express = require('express');
const router = express.Router();
const { body, validationResult } = require('express-validator');
const authMiddleware = require('../middleware/authMiddleware');
const Review = require('../models/Review');
const Driver = require('../models/Driver');
const Hotel = require('../models/Hotel');
const Guide = require('../models/Guide');
const User = require('../models/User');

// Helper to update item rating
async function updateItemRating(itemId, itemModel) {
  // Calculate new average
  const result = await Review.aggregate([
    { $match: { itemId: itemId } }, // itemId is already an ObjectId in schema? No, it's defined as ObjectId but ensure passed correctly
    // Actually, aggregate match needs correct type. Mongoose handles cast usually if using model.
    // Let's use string match if stored as string? No, defined as ObjectId.
  ]);

  // Simpler way: fetch all reviews
  const reviews = await Review.find({ itemId: itemId });
  if (reviews.length === 0) return;

  const avg = reviews.reduce((acc, r) => acc + r.rating, 0) / reviews.length;
  const roundedAvg = Math.round(avg * 10) / 10;

  let Model;
  if (itemModel === 'Driver') Model = Driver;
  if (itemModel === 'Hotel') Model = Hotel;
  if (itemModel === 'Guide') Model = Guide;

  if (Model) {
    await Model.findByIdAndUpdate(itemId, { rating: roundedAvg });
  }
}

// @route   GET api/reviews/:itemModel/:itemId
// @desc    Get reviews for an item
// @access  Public
router.get('/:itemModel/:itemId', async (req, res) => {
  try {
    if (process.env.DEMO_MODE === 'true') {
      return res.json([
        { _id: 'r1', username: 'Alice', rating: 5, comment: 'Amazing experience!', createdAt: new Date() },
        { _id: 'r2', username: 'Bob', rating: 4, comment: 'Very good, but slight delay.', createdAt: new Date() }
      ]);
    }

    const reviews = await Review.find({
      itemId: req.params.itemId,
      itemModel: req.params.itemModel
    }).sort({ createdAt: -1 });

    res.json(reviews);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// @route   POST api/reviews
// @desc    Add a review
// @access  Private
router.post('/', [authMiddleware,
  body('itemId').notEmpty(),
  body('itemModel').isIn(['Driver', 'Hotel', 'Guide']),
  body('rating').isNumeric().custom(val => val >= 1 && val <= 5),
  body('comment').notEmpty()
], async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  try {
    if (process.env.DEMO_MODE === 'true') {
      return res.json({ msg: 'Review added (Demo Mode)' });
    }

    const user = await User.findById(req.user.id);
    const { itemId, itemModel, rating, comment } = req.body;

    const newReview = new Review({
      user: req.user.id,
      username: user.name,
      userImage: user.profilePicture, // Assuming this field exists and is populated
      itemId, // Ensure frontend sends this
      itemModel,
      rating,
      comment
    });

    const review = await newReview.save();

    // Update the item's average rating
    await updateItemRating(itemId, itemModel);

    res.json(review);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

module.exports = router;