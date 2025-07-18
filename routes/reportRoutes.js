const express = require('express');
const {
  getSalesReports,
  getInventoryReports,
  getEmployeeReports
} = require('../controllers/reportController');
const { protect, role } = require('../middleware/auth');

const router = express.Router();

router.use(protect);

router
  .route('/sales')
  .get(role('admin', 'manager'), getSalesReports);

router
  .route('/inventory')
  .get(role('admin', 'manager'), getInventoryReports);

router
  .route('/employees')
  .get(role('admin', 'manager'), getEmployeeReports);

module.exports = router;