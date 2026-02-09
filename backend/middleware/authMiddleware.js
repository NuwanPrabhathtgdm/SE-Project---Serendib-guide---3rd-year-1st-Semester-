const jwt = require('jsonwebtoken');

module.exports = function (req, res, next) {
  // Demo mode bypass
  if (process.env.DEMO_MODE === 'true') {
    req.user = { id: 'demo-user-id' };
    return next();
  }

  let token = req.header('Authorization');

  if (!token) {
    return res.status(401).json({ message: 'No token, authorization denied' });
  }

  // Handle "Bearer <token>" format
  if (token.startsWith('Bearer ')) {
    token = token.slice(7, token.length).trimLeft();
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    next();
  } catch (err) {
    res.status(401).json({ message: 'Token is not valid' });
  }
};