const express = require("express");

const {
  getCart,
  addToCart,
  updateCartItem,
  removeFromCart,
  clearCart,
} = require("../controllers/cartController");

const router = express.Router();

router
  .route("/")
  .get(getCart)
  .post(addToCart)
  .delete(clearCart);

// Update quantity
router
  .route("/items/:productId")
  .patch(updateCartItem);

// Remove product
router
  .route("/:productId")
  .delete(removeFromCart);

module.exports = router;