const asyncHandler = require('express-async-handler');
const Product = require('../models/productModel');
const productsData = require('../data/products');

const getProducts = asyncHandler(async (req, res) => {
  const count = await Product.countDocuments();
  const products = count ? await Product.find({}) : await Product.insertMany(productsData);
  res.json(products);
});

const getProductById = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id);
  if (product) {
    res.json(product);
  } else {
    res.status(404);
    throw new Error('Product not found');
  }
});

const createProduct = asyncHandler(async (req, res) => {
  const product = new Product({
    user: req.body.user || undefined,
    name: req.body.name || 'Sample Product',
    price: req.body.price || 0,
    image: req.body.image || '/images/sample.jpg',
    brand: req.body.brand || 'Brand',
    category: req.body.category || 'Category',
    countInStock: req.body.countInStock || 0,
    numReviews: 0,
    description: req.body.description || 'Sample description',
  });
  const createdProduct = await product.save();
  res.status(201).json(createdProduct);
});

const deleteProduct = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id);
  if (product) {
    await product.deleteOne();
    res.json({ message: 'Product removed' });
  } else {
    res.status(404);
    throw new Error('Product not found');
  }
});

const updateProduct = asyncHandler(async (req, res) => {
  const { name, price, image, brand, category, countInStock, description } = req.body;
  const product = await Product.findById(req.params.id);

  if (product) {
    product.name = name || product.name;
    product.price = price !== undefined ? price : product.price;
    product.image = image || product.image;
    product.brand = brand || product.brand;
    product.category = category || product.category;
    product.countInStock = countInStock !== undefined ? countInStock : product.countInStock;
    product.description = description || product.description;

    const updatedProduct = await product.save();
    res.json(updatedProduct);
  } else {
    res.status(404);
    throw new Error('Product not found');
  }
});

module.exports = { getProducts, getProductById, createProduct, deleteProduct, updateProduct };
