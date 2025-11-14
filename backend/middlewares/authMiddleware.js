const jwt = require('jsonwebtoken');
const User = require('../models/User');

// Protect routes - verify JWT token
const protect = async (req, res, next) => {
  try {
    let token;

    // Check for token in Authorization header
    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
      token = req.headers.authorization.split(' ')[1];
    }

    // Check if token exists
    if (!token) {
      return res.status(401).json({
        error: 'Not authorized, no token provided'
      });
    }

    try {
      // Verify token
      const decoded = jwt.verify(token, process.env.JWT_SECRET || 'fallback_secret');
      
      // Get user from token
      const user = await User.findById(decoded.userId);
      if (!user) {
        return res.status(401).json({
          error: 'Not authorized, user not found'
        });
      }

      req.user = {
        id: user._id,
        name: user.name,
        email: user.email
      };
      
      next();
    } catch (error) {
      return res.status(401).json({
        error: 'Not authorized, invalid token'
      });
    }
  } catch (error) {
    next(error);
  }
};

module.exports = { protect };
