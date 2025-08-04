const express = require('express');
const { check } = require('express-validator');
const { login, getUserProfile } = require('../controllers/authController');
const { protect } = require('../middleware/adminAuth');

const router = express.Router();

router.post(
  '/',
  [
    check('email', 'Please include a valid email').isEmail(),
    check('password', 'Password is required').exists()
  ],
  login
);

router.get('/profile', protect, getUserProfile);

module.exports = router;