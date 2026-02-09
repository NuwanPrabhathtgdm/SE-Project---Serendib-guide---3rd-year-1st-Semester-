const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const path = require('path');
const authMiddleware = require('./middleware/authMiddleware');
require('dotenv').config();

const app = express();

// Middleware
app.use(helmet({
  contentSecurityPolicy: false, // Disable CSP for development to prevent blocking
  crossOriginResourcePolicy: false, // Allow cross-origin resource loading
}));
app.use(cors({
  origin: true, // Reflect request origin to allow any local port during development
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  credentials: true,
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve static files from uploads directory with absolute path
// Add logging and explicit CORS headers for uploads
app.use('/uploads', (req, res, next) => {
  console.log(`[UPLOADS] Request for: ${req.url}`);
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Cross-Origin-Resource-Policy', 'cross-origin');
  next();
});
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Database connection check middleware
app.use((req, res, next) => {
  const state = mongoose.connection.readyState;
  const isDemoMode = process.env.DEMO_MODE === 'true';

  // If in demo mode, skip the DB check
  if (isDemoMode) {
    return next();
  }

  if (state !== 1 && req.path.startsWith('/api/')) {
    let statusMsg = "Database connecting...";
    if (state === 0) statusMsg = "Database disconnected.";
    if (state === 3) statusMsg = "Database disconnecting.";

    return res.status(503).json({
      message: `${statusMsg} Please ensure MongoDB is running and your MONGODB_URI in backend/.env is correct.`,
      readyState: state,
      hint: "To run without a database for testing, set DEMO_MODE=true in backend/.env"
    });
  }
  next();
});

// Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 1000, // Increased limit for development
  skip: (req, res) => process.env.DEMO_MODE === 'true' // Skip rate limiting in demo mode
});
app.use(limiter);

// Database connection
const connectDB = async () => {
  try {
    console.log('Attempting to connect to MongoDB...');
    // Mask password for logging
    const maskedURI = process.env.MONGODB_URI ? process.env.MONGODB_URI.replace(/:([^:@]+)@/, ':****@') : 'undefined';
    console.log(`Using URI: ${maskedURI}`);

    const conn = await mongoose.connect(process.env.MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log(`MongoDB connected: ${conn.connection.host}`);
  } catch (error) {
    console.error('MongoDB connection error:', error.message);
    // Removed process.exit(1) to allow the 503 middleware to report status to the frontend
  }
};

connectDB();

mongoose.connection.on('disconnected', () => {
  console.warn('MongoDB disconnected. Attempting to reconnect...');
  connectDB();
});

mongoose.connection.on('error', (err) => {
  console.error('MongoDB connection error:', err.message);
});

// Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/guides', require('./routes/guides')); // Managed internally
app.use('/api/bookings', authMiddleware, require('./routes/bookings'));
app.use('/api/reviews', require('./routes/reviews'));
app.use('/api/users', authMiddleware, require('./routes/users'));
app.use('/api/drivers', require('./routes/drivers')); // Managed internally
app.use('/api/hotels', require('./routes/hotels'));   // Managed internally
app.use('/api/posts', require('./routes/posts'));     // Managed internally

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: 'Something went wrong!' });
});

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({ message: 'Route not found' });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

module.exports = app;