const express = require("express");
const router = express.Router();

const {
  getProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct
} = require("../controllers/productController");

const { protect, adminOnly } = require("../middleware/authMiddleware");


// ----------------------------------
// PUBLIC ROUTES
// ----------------------------------

// GET all products
router.get("/", getProducts);

// GET single product by ID
router.get("/:id", getProductById);


// ----------------------------------
// PROTECTED ADMIN ROUTES
// ----------------------------------

// CREATE product (Admin only)
router.post("/", protect, adminOnly, createProduct);

// UPDATE product (Admin only)
router.put("/:id", protect, adminOnly, updateProduct);

// DELETE product (Admin only)
router.delete("/:id", protect, adminOnly, deleteProduct);


module.exports = router;
