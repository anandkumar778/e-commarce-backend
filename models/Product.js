const mongoose = require("mongoose");

const ratingSchema = new mongoose.Schema({
  rate: { type: Number, default: 0 },
  count: { type: Number, default: 0 }
});

// const productSchema = new mongoose.Schema(
//   {
//     title: { type: String, required: true, trim: true },
//     description: { type: String, default: "" },
//     price: { type: Number, required: true },
//     category: { type: String, default: "general" },
//     image: { type: [String], required: true, default: "" },
//     stock: { type: Number, default: 0 },
//     rating: { type: ratingSchema, default: {} }
//   },
//   { timestamps: true }
// );

const productSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true
  },

  description: {
    type: String,
    required: true
  },

  price: {
    type: Number,
    required: true
  },

  category: {
    type: String,
    required: true
  },

  image: {
    type: [String],      // multiple images (array)
    required: true,
    default: []          // array default (empty)
  },

  stock: {
    type: Number,
    required: true
  }
}, { timestamps: true });


// ⛔ Yaha sirf ek hi export hoga
const Product = mongoose.model("Product", productSchema);

module.exports = Product;
