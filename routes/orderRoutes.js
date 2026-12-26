const express = require("express");
const {
  createOrder,
  getOrderById,
  getUserOrders,
  getAllOrders,
  updateOrderToDelivered,
} = require("../controllers/orderController");
const { protect, adminOnly } = require("../middleware/authMiddleware");

const router = express.Router();

router.route("/").post(protect, createOrder).get(protect, adminOnly, getAllOrders);
router.route("/myorders").get(protect, getUserOrders);
router.route("/:id").get(protect, getOrderById);
router.route("/:id/deliver").put(protect, adminOnly, updateOrderToDelivered);

module.exports = router;
