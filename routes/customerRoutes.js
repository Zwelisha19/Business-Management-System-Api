const express = require('express');
const { check } = require('express-validator');
const {
  getCustomers,
  getCustomer,
  createCustomer,
  updateCustomer,
  deleteCustomer
} = require('../controllers/customerController');

const { protect } = require('../middleware/adminAuth');
const protectEmployee = require('../middleware/protectEmployee');

// =====================
// Admin Router
// =====================
const adminRouter = express.Router();

adminRouter.post(
  '/',
  protect,
  [
    check('name', 'Name is required').not().isEmpty(),
    check('contact', 'Contact is required').not().isEmpty(),
    check('address', 'Address is required').not().isEmpty()
  ],
  createCustomer
);

adminRouter.get('/', protect, getCustomers);
adminRouter.get('/:id', protect, getCustomer);

adminRouter.put(
  '/:id',
  protect,
  [
    check('name', 'Name is required').not().isEmpty(),
    check('contact', 'Contact is required').not().isEmpty(),
    check('address', 'Address is required').not().isEmpty()
  ],
  updateCustomer
);

adminRouter.delete('/:id', protect, deleteCustomer);

// =====================
// Employee Router
// =====================
const employeeRouter = express.Router();

employeeRouter.post(
  '/',
  protectEmployee,
  [
    check('name', 'Name is required').not().isEmpty(),
    check('contact', 'Contact is required').not().isEmpty(),
    check('address', 'Address is required').not().isEmpty()
  ],
  createCustomer
);

employeeRouter.get('/', protectEmployee, getCustomers);
employeeRouter.get('/:id', protectEmployee, getCustomer);

employeeRouter.put(
  '/:id',
  protectEmployee,
  [
    check('name', 'Name is required').not().isEmpty(),
    check('contact', 'Contact is required').not().isEmpty(),
    check('address', 'Address is required').not().isEmpty()
  ],
  updateCustomer
);

employeeRouter.delete('/:id', protectEmployee, deleteCustomer);

module.exports = { adminRouter, employeeRouter };
