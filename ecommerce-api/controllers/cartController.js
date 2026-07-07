const Cart = require("../models/Cart");
const Product = require("../models/Product");
const asyncHandler = require("../utils/asyncHandler");
const AppError = require("../utils/AppError");


const calculateTotalPrice = (cart) => {
  cart.totalPrice = cart.items.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );
};


exports.getCart = asyncHandler(async (req, res) => {
  const cart = await Cart.findOne().populate("items.product");

  if (!cart) {
    return res.status(200).json({
      status: "success",
      data: {
        items: [],
        totalPrice: 0,
      },
    });
  }

  res.status(200).json({
    status: "success",
    data: cart,
  });
});

// @desc Add To Cart
// @route POST /api/cart
exports.addToCart = asyncHandler(async (req, res, next) => {
  const { product, quantity = 1 } = req.body;

  const existingProduct = await Product.findById(product);

  if (!existingProduct) {
    return next(new AppError("Product not found", 404));
  }

  if (existingProduct.stock < quantity) {
    return next(new AppError("Not enough stock", 400));
  }

  let cart = await Cart.findOne();

  if (!cart) {
    cart = await Cart.create({
      items: [],
      totalPrice: 0,
    });
  }

  const itemIndex = cart.items.findIndex(
    (item) => item.product.toString() === product
  );

  if (itemIndex > -1) {
    cart.items[itemIndex].quantity += quantity;
  } else {
    cart.items.push({
      product,
      quantity,
      price: existingProduct.price,
    });
  }

  calculateTotalPrice(cart);

  await cart.save();
  await cart.populate("items.product");

  res.status(200).json({
    status: "success",
    message: "Product added to cart",
    data: cart,
  });
});


exports.updateCartItem = asyncHandler(async (req, res, next) => {
  const cart = await Cart.findOne();

  if (!cart) {
    return next(new AppError("Cart not found", 404));
  }

  const item = cart.items.find(
    (item) => item.product.toString() === req.params.productId
  );

  if (!item) {
    return next(new AppError("Product not found in cart", 404));
  }

  item.quantity = req.body.quantity;

  calculateTotalPrice(cart);

  await cart.save();
  await cart.populate("items.product");

  res.status(200).json({
    status: "success",
    message: "Cart updated successfully",
    data: cart,
  });
});


exports.removeFromCart = asyncHandler(async (req, res, next) => {
  const cart = await Cart.findOne();

  if (!cart) {
    return next(new AppError("Cart not found", 404));
  }

  cart.items = cart.items.filter(
    (item) => item.product.toString() !== req.params.productId
  );

  calculateTotalPrice(cart);

  await cart.save();
  await cart.populate("items.product");

  res.status(200).json({
    status: "success",
    message: "Product removed from cart",
    data: cart,
  });
});


exports.clearCart = asyncHandler(async (req, res, next) => {
  const cart = await Cart.findOne();

  if (!cart) {
    return next(new AppError("Cart not found", 404));
  }

  cart.items = [];
  cart.totalPrice = 0;

  await cart.save();

  res.status(200).json({
    status: "success",
    message: "Cart cleared successfully",
    data: cart,
  });
});