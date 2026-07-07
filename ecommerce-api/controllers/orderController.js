const Order = require("../models/Order");
const Cart = require("../models/Cart");
const Product = require("../models/Product");
const asyncHandler = require("../utils/asyncHandler");
const AppError = require("../utils/AppError");

// @desc Create Order
// @route POST /api/orders
exports.createOrder = asyncHandler(async (req, res, next) => {
  const { shippingAddress } = req.body;

  const cart = await Cart.findOne().populate("items.product");

  if (!cart || cart.items.length === 0) {
    return next(new AppError("Cart is empty", 400));
  }

  let totalPrice = 0;

  // Check stock & calculate total
  for (const item of cart.items) {
    if (item.product.stock < item.quantity) {
      return next(
        new AppError(`Not enough stock for ${item.product.name}`, 400)
      );
    }

    totalPrice += item.product.price * item.quantity;
  }

  // Decrease stock
  for (const item of cart.items) {
    await Product.findByIdAndUpdate(item.product._id, {
      $inc: {
        stock: -item.quantity,
      },
    });
  }

  const order = await Order.create({
    orderNumber: `ORD-${Date.now()}`,
    items: cart.items.map((item) => ({
      product: item.product._id,
      quantity: item.quantity,
    })),
    shippingAddress,
    totalPrice,
    status: "Pending",
  });

  // Clear cart
  cart.items = [];
  cart.totalPrice = 0;
  await cart.save();

  res.status(201).json({
    status: "success",
    message: "Order created successfully",
    data: order,
  });
});

// @desc Get All Orders
// @route GET /api/orders
exports.getOrders = asyncHandler(async (req, res) => {
  const orders = await Order.find().populate("items.product");

  res.status(200).json({
    status: "success",
    results: orders.length,
    data: orders,
  });
});

// @desc Get Single Order
// @route GET /api/orders/:id
exports.getOrder = asyncHandler(async (req, res, next) => {
  const order = await Order.findById(req.params.id).populate("items.product");

  if (!order) {
    return next(new AppError("Order not found", 404));
  }

  res.status(200).json({
    status: "success",
    data: order,
  });
});

// @desc Update Order Status
// @route PATCH /api/orders/:id/status
exports.updateOrderStatus = asyncHandler(async (req, res, next) => {
  const order = await Order.findById(req.params.id);

  if (!order) {
    return next(new AppError("Order not found", 404));
  }

  order.status = req.body.status;

  await order.save();

  res.status(200).json({
    status: "success",
    message: "Order status updated successfully",
    data: order,
  });
});