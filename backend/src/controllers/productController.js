const Product = require("../models/Product");
const AppError = require("../utils/AppError");
const asyncHandler = require("../utils/asyncHandler");

const createProduct = asyncHandler(async (req, res) => {
  const product = await Product.create({ ...req.body, owner: req.user._id });

  res.status(201).json({
    status: "success",
    data: { product },
  });
});

const getProducts = asyncHandler(async (req, res) => {
  const filter = req.user.role === "admin" ? {} : { owner: req.user._id };
  const products = await Product.find(filter).populate("owner", "name email role").sort({ createdAt: -1 });

  res.status(200).json({
    status: "success",
    results: products.length,
    data: { products },
  });
});

const getProductById = asyncHandler(async (req, res, next) => {
  const product = await Product.findById(req.params.id).populate("owner", "name email role");

  if (!product) {
    throw new AppError("Product not found.", 404);
  }

  if (req.user.role !== "admin" && product.owner._id.toString() !== req.user._id.toString()) {
    return next(new AppError("You are not allowed to view this product.", 403));
  }

  res.status(200).json({
    status: "success",
    data: { product },
  });
});

const updateProduct = asyncHandler(async (req, res, next) => {
  const product = await Product.findById(req.params.id);

  if (!product) {
    throw new AppError("Product not found.", 404);
  }

  if (req.user.role !== "admin" && product.owner.toString() !== req.user._id.toString()) {
    return next(new AppError("You are not allowed to update this product.", 403));
  }

  const allowedUpdates = ["name", "description", "price"];
  allowedUpdates.forEach((field) => {
    if (req.body[field] !== undefined) {
      product[field] = req.body[field];
    }
  });

  await product.save();

  res.status(200).json({
    status: "success",
    data: { product },
  });
});

const deleteProduct = asyncHandler(async (req, res, next) => {
  const product = await Product.findById(req.params.id);

  if (!product) {
    throw new AppError("Product not found.", 404);
  }

  if (req.user.role !== "admin" && product.owner.toString() !== req.user._id.toString()) {
    return next(new AppError("You are not allowed to delete this product.", 403));
  }

  await product.deleteOne();

  res.status(204).json({
    status: "success",
    data: null,
  });
});

module.exports = {
  createProduct,
  getProducts,
  getProductById,
  updateProduct,
  deleteProduct,
};
