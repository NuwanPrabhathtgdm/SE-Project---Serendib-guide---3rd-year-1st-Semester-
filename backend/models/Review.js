const mongoose = require('mongoose');

const ReviewSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    username: { // Denormalized for easier display
        type: String,
        required: true
    },
    userImage: { // Denormalized for easier display
        type: String
    },
    itemId: {
        type: mongoose.Schema.Types.ObjectId,
        required: true
    },
    itemModel: {
        type: String,
        required: true,
        enum: ['Driver', 'Hotel', 'Guide']
    },
    rating: {
        type: Number,
        required: true,
        min: 1,
        max: 5
    },
    comment: {
        type: String,
        required: true
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model('Review', ReviewSchema);
