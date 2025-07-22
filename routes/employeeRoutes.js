// const express = require('express');
// const { check } = require('express-validator');
// const {
//   getEmployees,
//   getEmployee,
//   createEmployee,
//   updateEmployee,
//   deleteEmployee,
//   recordAttendance
// } = require('../controllers/employeeController');
// const { protect, role } = require('../middleware/auth');

// const router = express.Router();

// router.use(protect);

// router
//   .route('/')
//   .get(role('admin', 'manager'), getEmployees)
//   .post(
//     role('admin', 'manager'),
//     [
//       check('name', 'Name is required').not().isEmpty(),
//       check('role', 'Role is required').not().isEmpty(),
//       check('email', 'Please include a valid email').isEmail(),
//       check('phone', 'Phone is required').not().isEmpty()
//     ],
//     createEmployee
//   );

// router
//   .route('/:id')
//   .get(role('admin', 'manager'), getEmployee)
//   .put(
//     role('admin', 'manager'),
//     [
//       check('name', 'Name is required').not().isEmpty(),
//       check('role', 'Role is required').not().isEmpty(),
//       check('email', 'Please include a valid email').isEmail(),
//       check('phone', 'Phone is required').not().isEmpty()
//     ],
//     updateEmployee
//   )
//   .delete(role('admin'), deleteEmployee);

// router
//   .route('/:id/attendance')
//   .post(
//     role('admin', 'manager'),
//     [check('status', 'Status is required').not().isEmpty()],
//     recordAttendance
//   );

// module.exports = router;








const express = require('express');
const { check } = require('express-validator');
const {
  getEmployees,
  getEmployee,
  createEmployee,
  updateEmployee,
  deleteEmployee,
  recordAttendance
} = require('../controllers/employeeController');
const { protect, role } = require('../middleware/auth');

const router = express.Router();

router.use(protect);

router.get('/admin-only', role('admin'), (req, res) => {
  res.status(200).json({ message: 'Admin-only content accessed successfully.' });
});

router
  .route('/')
  .get(role('admin', 'manager'), getEmployees)
  .post(
    role('admin', 'manager'),
    [
      check('name', 'Name is required').not().isEmpty(),
      check('role', 'Role is required').not().isEmpty(),
      check('email', 'Please include a valid email').isEmail(),
      check('phone', 'Phone is required').not().isEmpty()
    ],
    createEmployee
  );

router
  .route('/:id')
  .get(role('admin', 'manager'), getEmployee)
  .put(
    role('admin', 'manager'),
    [
      check('name', 'Name is required').not().isEmpty(),
      check('role', 'Role is required').not().isEmpty(),
      check('email', 'Please include a valid email').isEmail(),
      check('phone', 'Phone is required').not().isEmpty()
    ],
    updateEmployee
  )
  .delete(role('admin'), deleteEmployee);

router
  .route('/:id/attendance')
  .post(
    role('admin', 'manager'),
    [
      check('status', 'Status is required and must be present, absent or late').isIn(['present', 'absent', 'late'])
    ],
    recordAttendance
  );

module.exports = router;
