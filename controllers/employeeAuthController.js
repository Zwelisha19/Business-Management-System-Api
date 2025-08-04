const Employee = require('../models/Employee');
const jwt = require('jsonwebtoken');
const { asyncHandler } = require('../utils/errorHandler');

const generateToken = (id, role) => {
  return jwt.sign({ id, role }, process.env.JWT_SECRET, {
    expiresIn: '3d'
  });
};

exports.login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  const employee = await Employee.findOne({ email }).select('+password');

  if (!employee || !(await employee.matchPassword(password))) {
    return res.status(401).json({ message: 'Invalid credentials' });
  }

  res.status(200).json({
    message: 'Login successful',
    token: generateToken(employee._id, employee.role),
    user: {
      id: employee._id,
      name: employee.name,
      email: employee.email,
      role: employee.role
    }
  });
});
