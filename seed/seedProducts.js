require("dotenv").config();
const mongoose = require("mongoose");
const Product = require("../models/Product");

const products = [
  {
    title: "Red T-Shirt",
    description: "Comfortable cotton t-shirt",
    price: 499,
    category: "clothing",
    image: "https://placehold.co/600x400/png?text=Red+T-Shirt",
    stock: 120
  },
  {
    title: "Blue Jeans",
    description: "Slim fit jeans",
    price: 1299,
    category: "clothing",
    image: "https://placehold.co/600x400/png?text=Blue+Jeans",
    stock: 45
  },
  {
    title: "Wireless Headphones",
    description: "Noise cancelling Bluetooth headphones",
    price: 3999,
    category: "electronics",
    image: "https://placehold.co/600x400/png?text=Headphones",
    stock: 30
  }
];

const seed = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    await Product.deleteMany({});
    await Product.insertMany(products);
    console.log("Seed done");
    process.exit();
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

seed();
