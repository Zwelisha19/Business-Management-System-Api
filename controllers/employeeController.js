// const Employee = require('../models/Employee');
// //const asyncHandler = require('../utils/errorHandler');

// const { asyncHandler } = require('../utils/errorHandler');
// const bcrypt = require('bcryptjs');

// // @desc    Get all employees
// // @route   GET /api/employees
// // @access  Private (admin, manager)
// exports.getEmployees = asyncHandler(async (req, res, next) => {
//   const employees = await Employee.find().sort({ createdAt: -1 });
//   res.status(200).json(employees);
// });



// // Create Employee
// exports.createEmployee = asyncHandler(async (req, res, next) => {
//   const { name, surname, role, email, phone, password } = req.body;

//   const strongPasswordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

//   if (!password || !strongPasswordRegex.test(password)) {
//     res.status(400);
//     throw new Error(
//       'Password must be at least 8 characters, include an uppercase letter, lowercase letter, number, and special character'
//     );
//   }

//   const existingEmployee = await Employee.findOne({ email });
//   if (existingEmployee) {
//     res.status(400);
//     throw new Error('Employee with this email already exists');
//   }

//   // Hash password
//   const salt = await bcrypt.genSalt(10);
//   const hashedPassword = await bcrypt.hash(password, salt);

//   const employee = await Employee.create({
//     name,
//     surname,
//     role,
//     email,
//     phone,
//     password: hashedPassword  // Save hashed password
//   });

//   res.status(201).json({
//     message: 'Employee created successfully',
//     id: employee._id,
//     name: employee.name,
//     email: employee.email,
//     role: employee.role
//   });
// });


// // @desc    Get single employee
// // @route   GET /api/employees/:id
// // @access  Private (admin, manager)
// exports.getEmployee = asyncHandler(async (req, res, next) => {
//   const employee = await Employee.findById(req.params.id);

//   if (!employee) {
//     res.status(404);
//     throw new Error('Employee not found');
//   }

//   res.status(200).json(employee);
// });

// // Update Employee
// exports.updateEmployee = asyncHandler(async (req, res, next) => {
//   const { email } = req.body;

//   const employee = await Employee.findById(req.params.id);
//   if (!employee) {
//     res.status(404);
//     throw new Error('Employee not found');
//   }

//   if (email && email !== employee.email) {
//     const emailExists = await Employee.findOne({ email });
//     if (emailExists) {
//       res.status(400);
//       throw new Error('Another employee with this email already exists');
//     }
//   }

//   const updatedEmployee = await Employee.findByIdAndUpdate(req.params.id, req.body, {
//     new: true,
//     runValidators: true
//   });

//   res.status(200).json(updatedEmployee);
// });



// // @desc    Employee updates their own profile
// // @route   PUT /api/employees/me
// // @access  Private (employee)
// exports.updateOwnProfile = asyncHandler(async (req, res, next) => {
//   // Get employee ID from authenticated user (from protectEmployee middleware)
//   const employee = await Employee.findById(req.user.id);

//   if (!employee) {
//     res.status(404);
//     throw new Error('Employee not found');
//   }

//   const { name, surname, phone, password } = req.body;

//   // Update allowed fields
//   if (name) employee.name = name;
//   if (surname) employee.surname = surname;
//   if (phone) employee.phone = phone;

//   // Handle password change
//   if (password) {
//     const strongPasswordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).{8,}$/;
//     if (!strongPasswordRegex.test(password)) {
//       res.status(400);
//       throw new Error(
//         'Password must be at least 8 characters and include uppercase, lowercase, number, and special character'
//       );
//     }

//     const salt = await bcrypt.genSalt(10);
//     employee.password = await bcrypt.hash(password, salt);
//   }

//   await employee.save();

//   res.status(200).json({
//     message: 'Profile updated successfully',
//     employee: {
//       id: employee._id,
//       name: employee.name,
//       surname: employee.surname,
//       phone: employee.phone,
//       email: employee.email,
//       role: employee.role,
//     },
//   });
// });



// // @desc    Delete employee
// // @route   DELETE /api/employees/:id
// // @access  Private (admin)
// exports.deleteEmployee = asyncHandler(async (req, res, next) => {
//   const employee = await Employee.findById(req.params.id);

//   if (!employee) {
//     res.status(404);
//     throw new Error('Employee not found');
//   }

//   await employee.deleteOne();
//   res.status(200).json({ success: true, data: {} });
// });

// // @desc    Record employee attendance
// // @route   POST /api/employees/:id/attendance
// // @access  Private (admin, manager)
// exports.recordAttendance = asyncHandler(async (req, res, next) => {
//   const { status } = req.body;

//   // Validate status
//   const allowedStatus = ['present', 'absent', 'late'];
//   if (!allowedStatus.includes(status)) {
//     res.status(400);
//     throw new Error(`Status must be one of: ${allowedStatus.join(', ')}`);
//   }

//   const employee = await Employee.findById(req.params.id);

//   if (!employee) {
//     res.status(404);
//     throw new Error('Employee not found');
//   }

//   employee.attendance.push({
//     date: new Date(),
//     status
//   });

//   await employee.save();
//   res.status(200).json(employee);
// });






const Employee = require('../models/Employee');
const bcrypt = require('bcryptjs');
const { asyncHandler } = require('../utils/errorHandler');

// @desc    Get own profile
// @route   GET /api/employees/me
// @access  Private (Employee)
exports.getOwnProfile = asyncHandler(async (req, res) => {
  const employee = await Employee.findById(req.user.id).select('-password');
  if (!employee) {
    res.status(404);
    throw new Error('Employee not found');
  }
  res.status(200).json(employee);
});

// @desc    Update own profile
// @route   PUT /api/employees/me
// @access  Private (Employee)
exports.updateOwnProfile = asyncHandler(async (req, res) => {
  const employee = await Employee.findById(req.user.id).select('+password');

  if (!employee) {
    res.status(404);
    throw new Error('Employee not found');
  }

  const { name, surname, phone, password, currentPassword } = req.body;

  if (name) employee.name = name;
  if (surname) employee.surname = surname;
  if (phone) employee.phone = phone;

  if (password) {
    // To update password, verify currentPassword first
    if (!currentPassword) {
      res.status(400);
      throw new Error('Current password is required to update password');
    }

    const isMatch = await employee.matchPassword(currentPassword);
    if (!isMatch) {
      res.status(401);
      throw new Error('Current password is incorrect');
    }

    // Validate new password strength
    const strongPasswordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).{8,}$/;
    if (!strongPasswordRegex.test(password)) {
      res.status(400);
      throw new Error(
        'Password must be at least 8 characters and include uppercase, lowercase, number, and special character'
      );
    }

    const salt = await bcrypt.genSalt(10);
    employee.password = await bcrypt.hash(password, salt);
  }

  await employee.save();

  res.status(200).json({
    message: 'Profile updated successfully',
    employee: {
      id: employee._id,
      name: employee.name,
      surname: employee.surname,
      phone: employee.phone,
      email: employee.email,
      role: employee.role,
    },
  });
});


// @desc    Update own password
// @route   PUT /api/employees/me/password
// @access  Private (Employee)
// exports.updateOwnPassword = asyncHandler(async (req, res) => {
//   const { currentPassword, newPassword } = req.body;

//   const employee = await Employee.findById(req.user.id).select('+password');
//   if (!employee) {
//     res.status(404);
//     throw new Error('Employee not found');
//   }

//   const isMatch = await employee.matchPassword(currentPassword);
//   if (!isMatch) {
//     res.status(401);
//     throw new Error('Current password is incorrect');
//   }

//   const strongPasswordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).{8,}$/;
//   if (!strongPasswordRegex.test(newPassword)) {
//     res.status(400);
//     throw new Error(
//       'New password must be strong: 8+ characters, upper/lowercase, number, and special character'
//     );
//   }

//   const salt = await bcrypt.genSalt(10);
//   employee.password = await bcrypt.hash(newPassword, salt);
//   await employee.save();

//   res.status(200).json({ message: 'Password updated successfully' });
// });
