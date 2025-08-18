const Product = require('../models/Product');
const { asyncHandler } = require('../utils/errorHandler');

// @desc    Get all products
exports.getProducts = asyncHandler(async (req, res) => {
  const products = await Product.find().sort({ createdAt: -1 });
  res.json(products);
});

// @desc    Get single product
exports.getProduct = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id);
  if (!product) {
    res.status(404);
    throw new Error('Product not found');
  }
  res.json(product);
});

// @desc    Create product
exports.createProduct = asyncHandler(async (req, res) => {
  const { name, category, quantity, price, description } = req.body;
  const product = new Product({ name, category, quantity, price, description });
  await product.save();
  res.status(201).json(product);
});

// @desc    Update product
exports.updateProduct = asyncHandler(async (req, res) => {
  const product = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true });
  if (!product) {
    res.status(404);
    throw new Error('Product not found');
  }
  res.json(product);
});

// @desc    Delete product
exports.deleteProduct = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id);
  if (!product) {
    res.status(404);
    throw new Error('Product not found');
  }
  await product.deleteOne();
  res.json({ message: 'Product removed' });
});

// @desc    Update stock only
exports.updateStockOnly = asyncHandler(async (req, res) => {
  const { quantity } = req.body;
  const product = await Product.findById(req.params.id);

  if (!product) {
    res.status(404);
    throw new Error('Product not found');
  }

  product.quantity = quantity;
  await product.save();

  res.json({ message: 'Stock updated', product });
});
