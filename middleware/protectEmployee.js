const jwt = require('jsonwebtoken');
const Employee = require('../models/Employee');

const protectEmployee = async (req, res, next) => {
  let token;

  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith('Bearer')
  ) {
    try {
      token = req.headers.authorization.split(' ')[1];
      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      const employee = await Employee.findById(decoded.id).select('-password');

      if (!employee) {
        return res.status(401).json({ message: 'Employee not found' });
      }

      req.user = employee; // attaches logged-in employee to request
      next();
    } catch (err) {
      return res.status(401).json({ message: 'Token failed' });
    }
  }

  if (!token) {
    return res.status(401).json({ message: 'Not authorized, no token' });
  }
};

module.exports = protectEmployee;
