const Employee = require('../models/Employee');
const asyncHandler = require('../utils/errorHandler');

// @desc    Get all employees
// @route   GET /api/employees
// @access  Private (admin, manager)
exports.getEmployees = asyncHandler(async (req, res, next) => {
  const employees = await Employee.find().sort({ createdAt: -1 });
  res.status(200).json(employees);
});

// @desc    Create an employee
// @route   POST /api/employees
// @access  Private (admin, manager)
exports.createEmployee = asyncHandler(async (req, res, next) => {
  const { name, role, email, phone } = req.body;

  const employee = await Employee.create({
    name,
    role,
    email,
    phone
  });

  res.status(201).json(employee);
});

// @desc    Get single employee
// @route   GET /api/employees/:id
// @access  Private (admin, manager)
exports.getEmployee = asyncHandler(async (req, res, next) => {
  const employee = await Employee.findById(req.params.id);

  if (!employee) {
    res.status(404);
    throw new Error('Employee not found');
  }

  res.status(200).json(employee);
});

// @desc    Update employee
// @route   PUT /api/employees/:id
// @access  Private (admin, manager)
exports.updateEmployee = asyncHandler(async (req, res, next) => {
  const employee = await Employee.findById(req.params.id);

  if (!employee) {
    res.status(404);
    throw new Error('Employee not found');
  }

  const updatedEmployee = await Employee.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true
  });

  res.status(200).json(updatedEmployee);
});

// @desc    Delete employee
// @route   DELETE /api/employees/:id
// @access  Private (admin)
exports.deleteEmployee = asyncHandler(async (req, res, next) => {
  const employee = await Employee.findById(req.params.id);

  if (!employee) {
    res.status(404);
    throw new Error('Employee not found');
  }

  await employee.remove();
  res.status(200).json({ success: true, data: {} });
});

// @desc    Record employee attendance
// @route   POST /api/employees/:id/attendance
// @access  Private (admin, manager)
exports.recordAttendance = asyncHandler(async (req, res, next) => {
  const { status } = req.body;
  const employee = await Employee.findById(req.params.id);

  if (!employee) {
    res.status(404);
    throw new Error('Employee not found');
  }

  employee.attendance.push({
    date: new Date(),
    status
  });

  await employee.save();
  res.status(200).json(employee);
});