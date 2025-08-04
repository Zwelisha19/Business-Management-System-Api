const jwt = require('jsonwebtoken');
const User = require('../models/User');

const protect = async (req, res, next) => {
  let token;

  // Check for Authorization header
  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    try {
      token = req.headers.authorization.split(' ')[1];

      // Verify token
      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      // Attach user to request (excluding password)
      req.user = await User.findById(decoded.id).select('-password');

      if (!req.user) {
        console.log('❌ No user found for decoded token');
        return res.status(401).json({ message: 'Not authorized, user not found' });
      }

      console.log('✅ User authenticated:', req.user.email);
      next();
    } catch (error) {
      console.error('🔥 Token verification failed:', error.message);
      return res.status(401).json({ message: 'Not authorized, token failed' });
    }
  } else {
    console.warn('⚠️ No token provided in Authorization header');
    return res.status(401).json({ message: 'Not authorized, no token' });
  }
};

const role = (...roles) => {
  return (req, res, next) => {
    if (!req.user || !roles.includes(req.user.role)) {
      console.warn(`❌ Access denied. Required roles: ${roles.join(', ')}, but user has: ${req.user?.role}`);
      return res.status(403).json({
        message: `Access denied. Your role (${req.user?.role}) is not authorized to access this route.`,
      });
    }

    console.log(`✅ Role check passed for role: ${req.user.role}`);
    next();
  };
};

module.exports = { protect, role };
