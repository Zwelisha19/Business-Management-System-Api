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

  const strongPasswordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
  if (!password || !strongPasswordRegex.test(password)) {
    res.status(400);
    throw new Error(
      'Password must be at least 8 characters and include uppercase, lowercase, number, and special character'
    );
  }

  const existingEmployee = await Employee.findOne({ email });
  if (existingEmployee) {
    res.status(400);
    throw new Error('Employee with this email already exists');
  }

  const hashedPassword = await bcrypt.hash(password, 10);
  const employee = await Employee.create({
    name,
    surname,
    role,
    email,
    phone,
    password: hashedPassword,
  });

  res.status(201).json({
    message: 'Employee created successfully',
    id: employee._id,
    name: employee.name,
    email: employee.email,
    role: employee.role,
  });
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
