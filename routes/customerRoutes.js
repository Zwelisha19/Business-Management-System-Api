const express = require('express');
const { check } = require('express-validator');
const {
  getCustomers,
  getCustomer,
  createCustomer,
  updateCustomer,
  deleteCustomer
} = require('../controllers/customerController');
const { protect, role } = require('../middleware/auth');

const router = express.Router();

router.use(protect);

router
  .route('/')
  .get(role('admin', 'manager', 'sales'), getCustomers)
  .post(
    role('admin', 'manager', 'sales'),
    [
      check('name', 'Name is required').not().isEmpty(),
      check('contact', 'Contact is required').not().isEmpty(),
      check('address', 'Address is required').not().isEmpty()
    ],
    createCustomer
  );

router
  .route('/:id')
  .get(role('admin', 'manager', 'sales'), getCustomer)
  .put(
    role('admin', 'manager'),
    [
      check('name', 'Name is required').not().isEmpty(),
      check('contact', 'Contact is required').not().isEmpty(),
      check('address', 'Address is required').not().isEmpty()
    ],
    updateCustomer
  )
  .delete(role('admin'), deleteCustomer);

module.exports = router;