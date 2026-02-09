const mongoose = require('mongoose');

const BookingSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    itemId: {
        type: mongoose.Schema.Types.ObjectId,
        required: true // Reference to the actual hotel, guide, or driver
    },
    itemModel: {
        type: String,
        required: true,
        enum: ['Hotel', 'Guide', 'Driver'] // Model name for dynamic population
    },
    item: {
        type: String,
        required: true // Name of the hotel, guide, or driver (for display)
    },
    type: {
        type: String,
        enum: ['Hotel', 'Guide', 'Driver'],
        required: true
    },
    date: {
        type: Date,
        required: true
    },
    status: {
        type: String,
        enum: ['Pending', 'Confirmed', 'Cancelled'],
        default: 'Pending'
    },
    price: {
        type: Number
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model('Booking', BookingSchema);
