const Product = require('../models/Product');
const asyncHandler = require('../utils/errorHandler');

// @desc    Get all products
// @route   GET /api/inventory
// @access  Private (all roles)
exports.getProducts = asyncHandler(async (req, res, next) => {
  const products = await Product.find().sort({ createdAt: -1 });
  res.status(200).json(products);
});

// @desc    Create a product
// @route   POST /api/inventory
// @access  Private (admin, manager)
exports.createProduct = asyncHandler(async (req, res, next) => {
  const { name, category, quantity, price, barcode } = req.body;

  const product = await Product.create({
    name,
    category,
    quantity,
    price,
    barcode
  });

  res.status(201).json(product);
});

// @desc    Get single product
// @route   GET /api/inventory/:id
// @access  Private (all roles)
exports.getProduct = asyncHandler(async (req, res, next) => {
  const product = await Product.findById(req.params.id);

  if (!product) {
    res.status(404);
    throw new Error('Product not found');
  }

  res.status(200).json(product);
});

// @desc    Update product
// @route   PUT /api/inventory/:id
// @access  Private (admin, manager)
exports.updateProduct = asyncHandler(async (req, res, next) => {
  const product = await Product.findById(req.params.id);

  if (!product) {
    res.status(404);
    throw new Error('Product not found');
  }

  const updatedProduct = await Product.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true
  });

  res.status(200).json(updatedProduct);
});

// @desc    Delete product
// @route   DELETE /api/inventory/:id
// @access  Private (admin)
exports.deleteProduct = asyncHandler(async (req, res, next) => {
  const product = await Product.findById(req.params.id);

  if (!product) {
    res.status(404);
    throw new Error('Product not found');
  }

  await product.remove();
  res.status(200).json({ success: true, data: {} });
});

// @desc    Update product stock
// @route   PATCH /api/inventory/:id/stock
// @access  Private (admin, manager)
exports.updateStock = asyncHandler(async (req, res, next) => {
  const { quantity } = req.body;
  const product = await Product.findById(req.params.id);

  if (!product) {
    res.status(404);
    throw new Error('Product not found');
  }

  product.quantity = quantity;
  await product.save();

  res.status(200).json(product);
});