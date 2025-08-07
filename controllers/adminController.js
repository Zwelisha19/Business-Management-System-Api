const Employee = require('../models/Employee');
const { asyncHandler } = require('../utils/errorHandler');
const bcrypt = require('bcryptjs');

// @desc    Get all employees
// @route   GET /api/admin/employees
// @access  Private (admin, manager)
exports.getEmployees = asyncHandler(async (req, res) => {
  const employees = await Employee.find().sort({ createdAt: -1 });
  res.status(200).json(employees);
});

// @desc    Get single employee
// @route   GET /api/admin/employees/:id
// @access  Private (admin, manager)
exports.getEmployee = asyncHandler(async (req, res) => {
  const employee = await Employee.findById(req.params.id);
  if (!employee) {
    res.status(404);
    throw new Error('Employee not found');
  }
  res.status(200).json(employee);
});

// @desc    Create a new employee
// @route   POST /api/admin/employees
// @access  Private (admin, manager)
exports.createEmployee = asyncHandler(async (req, res) => {
  const { name, surname, role, email, phone, password } = req.body;

  // Enhanced validation with detailed error messages
  const passwordErrors = [];
  const strongPasswordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
  
  if (!password) {
    passwordErrors.push('Password is required');
  } else {
    if (password.length < 8) passwordErrors.push('Must be at least 8 characters');
    if (!/[a-z]/.test(password)) passwordErrors.push('Needs at least one lowercase letter');
    if (!/[A-Z]/.test(password)) passwordErrors.push('Needs at least one uppercase letter');
    if (!/[0-9]/.test(password)) passwordErrors.push('Needs at least one number');
    if (!/[@$!%*?&]/.test(password)) passwordErrors.push('Needs at least one special character (@$!%*?&)');
  }

  if (passwordErrors.length > 0) {
    return res.status(400).json({
      success: false,
      message: 'Password validation failed',
      errors: passwordErrors,
      receivedPassword: password // For debugging only
    });
  }

  // Check for existing employee
  const existingEmployee = await Employee.findOne({ email });
  if (existingEmployee) {
    return res.status(400).json({
      success: false,
      message: 'Employee with this email already exists'
    });
  }

  // Create employee with detailed validation
  try {
    
    const employee = await Employee.create({
      name,
      surname,
      role,
      email,
      phone,
      password,
    });

    return res.status(201).json({
      success: true,
      message: 'Employee created successfully',
      data: {
        id: employee._id,
        name: employee.name,
        email: employee.email,
        role: employee.role
      }
    });

  } catch (error) {
    // Handle Mongoose validation errors
    if (error.name === 'ValidationError') {
      const errors = Object.values(error.errors).map(err => err.message);
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors
      });
    }
    throw error;
  }
});

// @desc    Update an employee
// @route   PUT /api/admin/employees/:id
// @access  Private (admin)
exports.updateEmployee = asyncHandler(async (req, res) => {
  const { email } = req.body;

  const employee = await Employee.findById(req.params.id);
  if (!employee) {
    res.status(404);
    throw new Error('Employee not found');
  }

  if (email && email !== employee.email) {
    const emailExists = await Employee.findOne({ email });
    if (emailExists) {
      res.status(400);
      throw new Error('Another employee with this email already exists');
    }
  }

  const updated = await Employee.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });

  res.status(200).json(updated);
});

// @desc    Delete an employee
// @route   DELETE /api/admin/employees/:id
// @access  Private (admin)
exports.deleteEmployee = asyncHandler(async (req, res) => {
  const employee = await Employee.findById(req.params.id);
  if (!employee) {
    res.status(404);
    throw new Error('Employee not found');
  }

  await employee.deleteOne();
  res.status(200).json({ success: true, message: 'Employee deleted' });
});

// @desc    Record employee attendance
// @route   POST /api/admin/employees/:id/attendance
// @access  Private (admin, manager)
exports.recordAttendance = asyncHandler(async (req, res) => {
  const { status } = req.body;
  const allowedStatus = ['present', 'absent', 'late'];

  if (!allowedStatus.includes(status)) {
    res.status(400);
    throw new Error(`Status must be one of: ${allowedStatus.join(', ')}`);
  }

  const employee = await Employee.findById(req.params.id);
  if (!employee) {
    res.status(404);
    throw new Error('Employee not found');
  }

  employee.attendance.push({ date: new Date(), status });
  await employee.save();

  res.status(200).json({ message: 'Attendance recorded', employee });
});
