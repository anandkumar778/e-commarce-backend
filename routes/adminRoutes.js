const express = require("express");
const { getDashboardStats, getAllUsers, deleteUser } = require("../controllers/adminController");
const { protect, adminOnly } = require("../middleware/authMiddleware");

const router = express.Router();

router.route("/stats").get(protect, adminOnly, getDashboardStats);
router.route("/users").get(protect, adminOnly, getAllUsers);
router.route("/users/:id").delete(protect, adminOnly, deleteUser);

module.exports = router;
