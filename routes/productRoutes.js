const express = require('express');
const {
  getProducts,
  getProduct,
  createProduct,
  updateProduct,
  deleteProduct,
  updateStockOnly
} = require('../controllers/productController');

// Middleware
const { protect, role } = require('../middleware/adminAuth'); // For Admin (User model)
const protectEmployee = require('../middleware/protectEmployee');

// ✅ Employee role checker
const employeeRole = (...roles) => {
  return (req, res, next) => {
    if (!req.user || !roles.includes(req.user.role)) {
      return res.status(403).json({
        message: `Access denied. Your role (${req.user?.role}) is not authorized.`
      });
    }
    next();
  };
};

const adminProductRouter = express.Router();
const employeeProductRouter = express.Router();

//
// -------- ADMIN ROUTES (User collection) --------
//
adminProductRouter
  .route('/')
  .get(protect, role('admin'), getProducts) // Admin can view all products
  .post(protect, role('admin'), createProduct); // Admin can add products

adminProductRouter
  .route('/:id')
  .get(protect, role('admin'), getProduct)
  .put(protect, role('admin'), updateProduct)
  .delete(protect, role('admin'), deleteProduct);

adminProductRouter
  .patch('/:id/stock', protect, role('admin'), updateStockOnly);

//
// -------- EMPLOYEE ROUTES (Employee collection) --------
//

// Manager → full access
// Warehouse → can view & update stock
// Sales → can only view

// View all products
employeeProductRouter
  .route('/')
  .get(protectEmployee, getProducts);

// View single product
employeeProductRouter
  .route('/:id')
  .get(protectEmployee, getProduct);

// Manager: add products
employeeProductRouter
  .post('/', protectEmployee, employeeRole('manager'), createProduct);

// Manager: update & delete
employeeProductRouter
  .put('/:id', protectEmployee, employeeRole('manager'), updateProduct)
  .delete('/:id', protectEmployee, employeeRole('manager'), deleteProduct);

// Manager + Warehouse: update stock
employeeProductRouter
  .patch('/:id/stock', protectEmployee, employeeRole('manager', 'warehouse'), updateStockOnly);

module.exports = { adminProductRouter, employeeProductRouter };
