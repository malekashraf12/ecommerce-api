const express = require("express");

const {
  createOrder,
  getOrders,
  getOrder,
  updateOrderStatus,
} = require("../controllers/orderController");

const router = express.Router();

// Create Order & Get All Orders
router
  .route("/")
  .post(createOrder)
  .get(getOrders);

// Get Single Order
router
  .route("/:id")
  .get(getOrder);

// Update Order Status
router
  .route("/:id/status")
  .patch(updateOrderStatus);

module.exports = router;