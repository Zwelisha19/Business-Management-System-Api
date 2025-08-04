// // const express = require('express');
// // const { check } = require('express-validator');
// // const {
// //   getEmployees,
// //   getEmployee,
// //   createEmployee,
// //   updateEmployee,
// //   deleteEmployee,
// //   recordAttendance
// // } = require('../controllers/employeeController');
// // const { protect, role } = require('../middleware/auth');

// // const router = express.Router();

// // router.use(protect);

// // router
// //   .route('/')
// //   .get(role('admin', 'manager'), getEmployees)
// //   .post(
// //     role('admin', 'manager'),
// //     [
// //       check('name', 'Name is required').not().isEmpty(),
// //       check('role', 'Role is required').not().isEmpty(),
// //       check('email', 'Please include a valid email').isEmail(),
// //       check('phone', 'Phone is required').not().isEmpty()
// //     ],
// //     createEmployee
// //   );

// // router
// //   .route('/:id')
// //   .get(role('admin', 'manager'), getEmployee)
// //   .put(
// //     role('admin', 'manager'),
// //     [
// //       check('name', 'Name is required').not().isEmpty(),
// //       check('role', 'Role is required').not().isEmpty(),
// //       check('email', 'Please include a valid email').isEmail(),
// //       check('phone', 'Phone is required').not().isEmpty()
// //     ],
// //     updateEmployee
// //   )
// //   .delete(role('admin'), deleteEmployee);

// // router
// //   .route('/:id/attendance')
// //   .post(
// //     role('admin', 'manager'),
// //     [check('status', 'Status is required').not().isEmpty()],
// //     recordAttendance
// //   );

// // module.exports = router;








// const express = require('express');
// const { check } = require('express-validator');
// const {
//   getEmployees,
//   getEmployee,
//   createEmployee,
//   updateEmployee,
//   deleteEmployee,
//   recordAttendance,
//   updateOwnProfile
// } = require('../controllers/employeeController');
// const { protect, role } = require('../middleware/adminAuth');
// //const { updateOwnProfile } = require('../controllers/employeeController');
// const protectEmployee = require('../middleware/protectEmployee');


// const router = express.Router();

// router.use(protect);

// router.get('/admin-only', role('admin'), (req, res) => {
//   res.status(200).json({ message: 'Admin-only content accessed successfully.' });
// });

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
//     [
//       check('status', 'Status is required and must be present, absent or late').isIn(['present', 'absent', 'late'])
//     ],
//     recordAttendance
//   );




//   // ✅ Logged-in employee updates their own profile
// // router.put(
// //   '/me',
// //   role('manager', 'sales', 'warehouse'),
// //   [
// //     check('password')
// //       .optional()
// //       .matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).{8,}$/)
// //       .withMessage(
// //         'Password must be at least 8 characters, contain uppercase, lowercase, number, and special character'
// //       ),
// //     check('name').optional().isAlpha().withMessage('Name must contain only letters'),
// //     check('surname').optional().isAlpha().withMessage('Surname must contain only letters'),
// //     check('phone').optional().matches(/^\d{10}$/).withMessage('Phone must be 10 digits')
// //   ],
// //   updateOwnProfile
// // );


// /*
// router.put(
//   '/me',
//   protectEmployee, // ✅ Ensure user is authenticated
//   [
//     check('password')
//       .optional()
//       .matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).{8,}$/)
//       .withMessage(
//         'Password must be at least 8 characters, contain uppercase, lowercase, number, and special character'
//       ),
//     check('name').optional().isAlpha().withMessage('Name must contain only letters'),
//     check('surname').optional().isAlpha().withMessage('Surname must contain only letters'),
//     check('phone').optional().matches(/^\d{10}$/).withMessage('Phone must be 10 digits')
//   ],
//   updateOwnProfile
// );

// */


// // Remove role restrictions and use only protectEmployee
// router.put(
//   '/me',
//   protectEmployee,
//   [
//     check('password')
//       .optional()
//       .matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).{8,}$/)
//       .withMessage(
//         'Password must be at least 8 characters, contain uppercase, lowercase, number, and special character'
//       ),
//     check('name').optional().notEmpty().withMessage('Name is required'),
//     check('surname').optional().notEmpty().withMessage('Surname is required'),
//     check('phone').optional().isMobilePhone().withMessage('Valid phone number is required')
//   ],
//   updateOwnProfile
// );





// // Employee updates their own profile
// router.put('/me', protect, protectEmployee,updateOwnProfile);
// //router.put('/me', protectEmployee, updateOwnProfile);
// router.put('/update/:id', protectEmployee, updateEmployee);
// router.put('/update/:id', protect, role('admin'), updateEmployee);


// module.exports = router;


































/*
const express = require('express');
const { check } = require('express-validator');
const {
  getOwnProfile,
  updateOwnProfile,
  updateOwnPassword
} = require('../controllers/employeeProfileController');

const protectEmployee = require('../middleware/protectEmployee');

const router = express.Router();

// All routes below are for the logged-in employee ONLY
router.use(protectEmployee);

// @route   GET /api/employee/me
// @desc    Get logged-in employee's profile
// @access  Private
router.get('/me', getOwnProfile);

// @route   PUT /api/employee/me
// @desc    Update profile info (name, phone, etc.)
// @access  Private
router.put(
  '/me',
  [
    check('name').optional().notEmpty().withMessage('Name is required'),
    check('surname').optional().notEmpty().withMessage('Surname is required'),
    check('phone').optional().isMobilePhone().withMessage('Valid phone number is required'),
    check('password')
      .optional()
      .matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).{8,}$/)
      .withMessage(
        'Password must be at least 8 characters, include uppercase, lowercase, number, and special character'
      )
  ],
  updateOwnProfile
);


module.exports = router;

*/




const express = require('express');
const router = express.Router();
const { getOwnProfile, updateOwnProfile } = require('../controllers/employeeController');
//const { protectEmployee } = require('../middleware/protectEmployee');
const protectEmployee = require('../middleware/protectEmployee');
const { check } = require('express-validator');

// @route   GET /api/employees/me
router.get('/me', protectEmployee, getOwnProfile);


router.put(
  '/me',
  protectEmployee,
  [
    check('name').optional().notEmpty().withMessage('Name is required'),
    check('surname').optional().notEmpty().withMessage('Surname is required'),
    check('phone').optional().isMobilePhone().withMessage('Valid phone number is required'),
    check('password')
      .optional()
      .matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).{8,}$/)
      .withMessage(
        'Password must be at least 8 characters, include uppercase, lowercase, number, and special character'
      ),
    check('currentPassword')
      .optional()
      .notEmpty()
      .withMessage('Current password is required if updating password'),
  ],
  updateOwnProfile
);






module.exports = router;
