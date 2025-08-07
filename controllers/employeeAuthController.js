// const Employee = require('../models/Employee');
// const jwt = require('jsonwebtoken');
// const { asyncHandler } = require('../utils/errorHandler');

// const generateToken = (id, role) => {
//   return jwt.sign({ id, role }, process.env.JWT_SECRET, {
//     expiresIn: '3d'
//   });
// };

// exports.login = asyncHandler(async (req, res) => {
//   const { email, password } = req.body;

//   const employee = await Employee.findOne({ email }).select('+password');

//   if (!employee || !(await employee.matchPassword(password))) {
//     return res.status(401).json({ message: 'Invalid credentials' });
//   }

//   res.status(200).json({
//     message: 'Login successful',
//     token: generateToken(employee._id, employee.role),
//     user: {
//       id: employee._id,
//       name: employee.name,
//       email: employee.email,
//       role: employee.role
//     }
//   });
// });



const Employee = require('../models/Employee');
const jwt = require('jsonwebtoken');
const { asyncHandler } = require('../utils/errorHandler');

const generateToken = (id, role) => {
  if (!process.env.JWT_SECRET) {
    throw new Error('JWT_SECRET is not defined in environment variables');
  }
  return jwt.sign({ id, role }, process.env.JWT_SECRET, {
    expiresIn: '3d'
  });
};

// exports.login = asyncHandler(async (req, res) => {
//   const { email, password } = req.body;

// console.log('Input password:', password);
// console.log('Stored hash:', employee.password);
// console.log('Comparison result:', isPasswordValid);

//   // Validate input
//   if (!email || !password) {
//     return res.status(400).json({ 
//       message: 'Please provide both email and password' 
//     });
//   }

//   // Find employee with password field included
//   const employee = await Employee.findOne({ email: email.trim() }).select('+password');

//   if (!employee) {
//     console.error(`Login failed: No employee found with email ${email}`);
//     return res.status(401).json({ 
//       message: 'Invalid credentials' 
//     });
//   }

//   // Verify password
//   const isPasswordValid = await employee.matchPassword(password.trim());
  
//   if (!isPasswordValid) {
//     console.error(`Login failed: Invalid password for employee ${email}`);
//     return res.status(401).json({ 
//       message: 'Invalid credentials' 
//     });
//   }

//   // Generate token
//   const token = generateToken(employee._id, employee.role);

//   // Successful login response
//   res.status(200).json({
//     success: true,
//     message: 'Login successful',
//     token,
//     user: {
//       id: employee._id,
//       name: employee.name,
//       surname: employee.surname,
//       email: employee.email,
//       role: employee.role,
//       phone: employee.phone
//     }
//   });
// });


// // Add to your login controller
// console.log('Input password:', password);
// console.log('Stored hash:', employee.password);
// console.log('Comparison result:', isPasswordValid);










exports.login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  // Debug: Log the incoming email and password (for development only)
  console.log('Login attempt for email:', email);
  console.log('Received password:', password);

  // Validate input
  if (!email || !password) {
    return res.status(400).json({ 
      message: 'Please provide both email and password' 
    });
  }

  // Find employee with password field included
  const employee = await Employee.findOne({ email: email.trim() }).select('+password');

  if (!employee) {
    console.error(`Login failed: No employee found with email ${email}`);
    return res.status(401).json({ 
      message: 'Invalid credentials' 
    });
  }

  // Debug: Log that employee was found
  console.log('Employee found:', {
    id: employee._id,
    email: employee.email
  });

  // Verify password
  const isPasswordValid = await employee.matchPassword(password.trim());
  
  // Debug: Log password comparison result
  console.log('Password comparison result:', isPasswordValid);
  
  if (!isPasswordValid) {
    console.error(`Login failed: Invalid password for employee ${email}`);
    console.log('Stored password hash:', employee.password); // Only for debugging
    return res.status(401).json({ 
      message: 'Invalid credentials' 
    });
  }

  // Generate token
  const token = generateToken(employee._id, employee.role);

  // Successful login response
  res.status(200).json({
    success: true,
    message: 'Login successful',
    token,
    user: {
      id: employee._id,
      name: employee.name,
      surname: employee.surname,
      email: employee.email,
      role: employee.role,
      phone: employee.phone
    }
  });
});