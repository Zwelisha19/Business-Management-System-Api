const express = require('express');
const { check } = require('express-validator');
const {
  getEmployees,
  getEmployee,
  createEmployee,
  updateEmployee,
  deleteEmployee,
  recordAttendance
} = require('../controllers/adminController');

const { protect, role } = require('../middleware/adminAuth');

const router = express.Router();

// Protect all routes — only authenticated users
router.use(protect);

// GET all employees - admin and manager access
router.get('/', role('admin', 'manager'), getEmployees);

// GET one employee by ID - admin and manager access
router.get('/:id', role('admin', 'manager'), getEmployee);

// POST create new employee - admin and manager access
router.post(
  '/',
  role('admin', 'manager'),
  [
    check('name', 'Name is required').notEmpty(),
    check('surname', 'Surname is required').notEmpty(),
    check('role', 'Role is required').notEmpty(),
    check('email', 'Please include a valid email').isEmail(),
    check('phone', 'Phone is required').notEmpty(),
    check('password', 'Password is required and must be strong').matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/)
  ],
  createEmployee
);

// PUT update employee - admin only
router.put(
  '/:id',
  role('admin'),
  [
    check('name', 'Name is required').notEmpty(),
    check('surname', 'Surname is required').notEmpty(),
    check('role', 'Role is required').notEmpty(),
    check('email', 'Please include a valid email').isEmail(),
    check('phone', 'Phone is required').notEmpty()
  ],
  updateEmployee
);

// DELETE employee - admin only
router.delete('/:id', role('admin'), deleteEmployee);

// POST record attendance - admin and manager access
router.post(
  '/:id/attendance',
  role('admin', 'manager'),
  [
    check('status', 'Status must be present, absent, or late').isIn(['present', 'absent', 'late'])
  ],
  recordAttendance
);

module.exports = router;
