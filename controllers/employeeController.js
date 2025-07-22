const Employee = require('../models/Employee');
//const asyncHandler = require('../utils/errorHandler');

const { asyncHandler } = require('../utils/errorHandler');

// @desc    Get all employees
// @route   GET /api/employees
// @access  Private (admin, manager)
exports.getEmployees = asyncHandler(async (req, res, next) => {
  const employees = await Employee.find().sort({ createdAt: -1 });
  res.status(200).json(employees);
});



// Create Employee
exports.createEmployee = asyncHandler(async (req, res, next) => {
  const { name, surname, role, email, phone } = req.body;

  const existingEmployee = await Employee.findOne({ email });
  if (existingEmployee) {
    res.status(400);
    throw new Error('Employee with this email already exists');
  }

  const employee = await Employee.create({
    name,
    surname,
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

// Update Employee
exports.updateEmployee = asyncHandler(async (req, res, next) => {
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

  await employee.deleteOne();
  res.status(200).json({ success: true, data: {} });
});

// @desc    Record employee attendance
// @route   POST /api/employees/:id/attendance
// @access  Private (admin, manager)
exports.recordAttendance = asyncHandler(async (req, res, next) => {
  const { status } = req.body;

  // Validate status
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

  employee.attendance.push({
    date: new Date(),
    status
  });

  await employee.save();
  res.status(200).json(employee);
});
