// controllers/authController.js
/*
const User = require('../models/User');
const generateToken = require('../config/auth');
const { asyncHandler } = require('../utils/errorHandler'); // Updated import

// @desc    Authenticate user & get token
// @route   POST /api/auth/login
// @access  Public
exports.login = asyncHandler(async (req, res, next) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email });

  if (user && (await user.matchPassword(password))) {
    res.json({
      _id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      token: generateToken(user._id, user.role)
    });
  } else {
    res.status(401);
    throw new Error('Invalid email or password');
  }
});

// @desc    Get user profile
// @route   GET /api/auth/profile
// @access  Private
exports.getUserProfile = asyncHandler(async (req, res, next) => {
  const user = await User.findById(req.user._id).select('-password');
  
  if (user) {
    res.json(user);
  } else {
    res.status(404);
    throw new Error('User not found');
  }
});
*/





const jwt = require('jsonwebtoken');
const User = require('../models/User');

// Helper to generate token
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: '30d',
  });
};

// @desc    Authenticate user & get token
// @route   POST /api/auth/login
// @access  Public
exports.login = async (req, res) => {
  const { email, password } = req.body;

  console.log('🔐 Login attempt received');
  console.log('📧 Email:', email);
  console.log('🔑 Password:', password);

  try {
    const user = await User.findOne({ email }).select('+password');

    if (!user) {
      console.log('❌ User not found for email:', email);
      return res.status(400).json({ message: 'Invalid credentials' });
    }

    console.log('✅ User found:', user.email);

    const isMatch = await user.matchPassword(password);

    if (!isMatch) {
      console.log('❌ Incorrect password for user:', user.email);
      return res.status(400).json({ message: 'Invalid credentials' });
    }

    console.log('✅ Password match for user:', user.email);

    // Create token
    const token = generateToken(user._id);

    console.log('🎟️ Token generated:', token);

    // Send response
    res.status(200).json({
      message: 'Login successful',
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });
  } catch (err) {
    console.error('🔥 Error during login:', err.message);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Get user profile
// @route   GET /api/auth/profile
// @access  Private
exports.getUserProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select('-password');

    if (!user) {
      console.log('❌ No user found with ID:', req.user.id);
      return res.status(404).json({ message: 'User not found' });
    }

    console.log('👤 Profile retrieved for user:', user.email);

    res.status(200).json(user);
  } catch (err) {
    console.error('🔥 Error fetching user profile:', err.message);
    res.status(500).json({ message: 'Server error' });
  }
};

