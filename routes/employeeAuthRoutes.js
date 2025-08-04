const express = require('express');
const { check } = require('express-validator');
const { login } = require('../controllers/employeeAuthController');

const router = express.Router();

router.post(
  '/login',
  [
    check('email', 'Valid email required').isEmail(),
    check('password', 'Password is required').exists()
  ],
  login
);

module.exports = router;
