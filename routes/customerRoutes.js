// const express = require('express');
// const { check } = require('express-validator');
// const {
//   getCustomers,
//   getCustomer,
//   createCustomer,
//   updateCustomer,
//   deleteCustomer
// } = require('../controllers/customerController');
// const { protect, role } = require('../middleware/adminAuth');


// const router = express.Router();

// router.use(protect);

// router.route('/')
//   .get(role('admin', 'manager', 'sales'), getCustomers)
//   .post(
//     role('admin', 'manager', 'sales'),
//     [
//       check('name', 'Name is required').notEmpty(),
//       check('contact', 'Contact is required').notEmpty(),
//       check('address', 'Address is required').notEmpty()
//     ],
//     createCustomer
//   );

// router.route('/:id')
//   .get(role('admin', 'manager', 'sales'), getCustomer)
//   .put(
//     role('admin', 'manager'),
//     [
//       check('name', 'Name is required').notEmpty(),
//       check('contact', 'Contact is required').notEmpty(),
//       check('address', 'Address is required').notEmpty()
//     ],
//     updateCustomer
//   )
//   .delete(role('admin'), deleteCustomer);

// module.exports = router;




const express = require('express');
const { check } = require('express-validator');
const {
  getCustomers,
  getCustomer,
  createCustomer,
  updateCustomer,
  deleteCustomer
} = require('../controllers/customerController');

const { protect, role } = require('../middleware/adminAuth');
const protectEmployee = require('../middleware/protectEmployee');

const router = express.Router();

// ✅ Admin + Manager + Employee can create and view customers
router
  .route('/')
  .get(protect, role('admin', 'manager', 'sales'), getCustomers)
  .post(
    protectEmployee,
    [
      check('name', 'Name is required').not().isEmpty(),
      check('contact', 'Contact is required').not().isEmpty(),
      check('address', 'Address is required').not().isEmpty()
    ],
    createCustomer
  );

// ✅ Only admin and manager can update/delete
router
  .route('/:id')
  .get(protect, role('admin', 'manager', 'sales'), getCustomer)
  .put(
    protect,
    role('admin', 'manager'),
    [
      check('name', 'Name is required').not().isEmpty(),
      check('contact', 'Contact is required').not().isEmpty(),
      check('address', 'Address is required').not().isEmpty()
    ],
    updateCustomer
  )
  .delete(protect, role('admin'), deleteCustomer);

module.exports = router;
