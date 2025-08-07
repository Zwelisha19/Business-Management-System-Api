const Customer = require('../models/Customer');
const { asyncHandler } = require('../utils/errorHandler');

// @desc    Get all customers
// @route   GET /api/customers
// @access  Private (admin, manager, sales)
exports.getCustomers = asyncHandler(async (req, res) => {
  const customers = await Customer.find().sort({ createdAt: -1 });
  res.status(200).json(customers);
});

// @desc    Create a customer
// @route   POST /api/customers
// @access  Private (admin, manager, sales)
exports.createCustomer = asyncHandler(async (req, res) => {
  const { name, contact, address } = req.body;

  const customer = await Customer.create({
    name,
    contact,
    address
  });

  res.status(201).json(customer);
});

// @desc    Get single customer with purchase history populated
// @route   GET /api/customers/:id
// @access  Private (admin, manager, sales)
exports.getCustomer = asyncHandler(async (req, res) => {
  const customer = await Customer.findById(req.params.id).populate({
    path: 'purchaseHistory.saleId',
    select: 'items totalAmount date' // adjust fields if needed
  });

  if (!customer) {
    res.status(404);
    throw new Error('Customer not found');
  }

  res.status(200).json(customer);
});

// @desc    Update customer info
// @route   PUT /api/customers/:id
// @access  Private (admin, manager)
exports.updateCustomer = asyncHandler(async (req, res) => {
  const customer = await Customer.findById(req.params.id);

  if (!customer) {
    res.status(404);
    throw new Error('Customer not found');
  }

  const { name, contact, address } = req.body;

  customer.name = name || customer.name;
  customer.contact = contact || customer.contact;
  customer.address = address || customer.address;

  const updatedCustomer = await customer.save();

  res.status(200).json(updatedCustomer);
});

// @desc    Delete customer
// @route   DELETE /api/customers/:id
// @access  Private (admin)
exports.deleteCustomer = asyncHandler(async (req, res) => {
  const customer = await Customer.findById(req.params.id);

  if (!customer) {
    res.status(404);
    throw new Error('Customer not found');
  }

  await customer.deleteOne();

  res.status(200).json({ success: true, message: 'Customer deleted successfully' });
});
