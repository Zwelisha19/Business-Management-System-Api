const Sale = require('../models/Sale');
const Product = require('../models/Product');
const Customer = require('../models/Customer');
const asyncHandler = require('../utils/errorHandler');

// @desc    Get all sales
// @route   GET /api/sales
// @access  Private (admin, manager, sales)
exports.getSales = asyncHandler(async (req, res, next) => {
  const sales = await Sale.find()
    .populate('customer', 'name contact')
    .populate('salesPerson', 'name')
    .populate('items.product', 'name price')
    .sort({ date: -1 });

  res.status(200).json(sales);
});

// @desc    Create a sale
// @route   POST /api/sales
// @access  Private (admin, manager, sales)
exports.createSale = asyncHandler(async (req, res, next) => {
  const { customer, items, paymentMethod, paymentStatus } = req.body;

  // Calculate total price and update product quantities
  let totalPrice = 0;
  const itemsWithDetails = [];

  for (const item of items) {
    const product = await Product.findById(item.product);

    if (!product) {
      res.status(404);
      throw new Error(`Product not found with ID: ${item.product}`);
    }

    if (product.quantity < item.quantity) {
      res.status(400);
      throw new Error(`Insufficient stock for product: ${product.name}`);
    }

    // Update product quantity
    product.quantity -= item.quantity;
    await product.save();

    const itemTotal = product.price * item.quantity;
    totalPrice += itemTotal;

    itemsWithDetails.push({
      product: item.product,
      quantity: item.quantity,
      price: product.price
    });
  }

  const sale = await Sale.create({
    customer: customer || null,
    items: itemsWithDetails,
    totalPrice,
    paymentMethod,
    paymentStatus,
    salesPerson: req.user._id
  });

  // Update customer's purchase history if customer exists
  if (customer) {
    await Customer.findByIdAndUpdate(customer, {
      $push: {
        purchaseHistory: {
          saleId: sale._id,
          date: sale.date,
          amount: sale.totalPrice
        }
      }
    });
  }

  res.status(201).json(sale);
});

// @desc    Get single sale
// @route   GET /api/sales/:id
// @access  Private (admin, manager, sales)
exports.getSale = asyncHandler(async (req, res, next) => {
  const sale = await Sale.findById(req.params.id)
    .populate('customer', 'name contact')
    .populate('salesPerson', 'name')
    .populate('items.product', 'name price');

  if (!sale) {
    res.status(404);
    throw new Error('Sale not found');
  }

  res.status(200).json(sale);
});

// @desc    Update sale payment status
// @route   PATCH /api/sales/:id/status
// @access  Private (admin, manager)
exports.updatePaymentStatus = asyncHandler(async (req, res, next) => {
  const { paymentStatus } = req.body;
  const sale = await Sale.findById(req.params.id);

  if (!sale) {
    res.status(404);
    throw new Error('Sale not found');
  }

  sale.paymentStatus = paymentStatus;
  await sale.save();

  res.status(200).json(sale);
});

// @desc    Generate invoice for sale
// @route   GET /api/sales/:id/invoice
// @access  Private (admin, manager, sales)
exports.generateInvoice = asyncHandler(async (req, res, next) => {
  const sale = await Sale.findById(req.params.id)
    .populate('customer', 'name contact address')
    .populate('salesPerson', 'name')
    .populate('items.product', 'name price');

  if (!sale) {
    res.status(404);
    throw new Error('Sale not found');
  }

  // In a real application, you would generate a PDF invoice here
  // For simplicity, we'll return the sale data as JSON
  res.status(200).json({
    message: 'Invoice generated successfully',
    invoice: {
      saleId: sale._id,
      date: sale.date,
      customer: sale.customer,
      items: sale.items,
      totalPrice: sale.totalPrice,
      paymentMethod: sale.paymentMethod,
      paymentStatus: sale.paymentStatus,
      salesPerson: sale.salesPerson
    }
  });
});