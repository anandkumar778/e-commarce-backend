const User = require("../models/User");
const Product = require("../models/Product");
const Order = require("../models/Order");

const getDashboardStats = async (req, res) => {
  try {
    const usersCount = await User.countDocuments();
    const productsCount = await Product.countDocuments();
    const ordersCount = await Order.countDocuments();

    // Calculate total revenue
    const orders = await Order.find({ isPaid: true });
    const totalRevenue = orders.reduce((acc, order) => acc + order.totalPrice, 0);

    res.json({
      users: usersCount,
      products: productsCount,
      orders: ordersCount,
      revenue: totalRevenue,
    });
  } catch (error) {
    res.status(500).json({ message: "Error getting stats" });
  }
};

const getAllUsers = async (req, res) => {
  try {
    const users = await User.find({}).select("-password");
    res.json(users);
  } catch (error) {
    res.status(500).json({ message: "Error getting users" });
  }
};

const deleteUser = async (req, res) => {
    try {
        const user = await User.findById(req.params.id);
        if(user) {
            await User.findByIdAndDelete(req.params.id);
            res.json({ message: "User removed" });
        } else {
            res.status(404).json({ message: "User not found" });
        }
    } catch(error) {
        res.status(500).json({ message: "Error deleting user" });
    }
}

module.exports = { getDashboardStats, getAllUsers, deleteUser };
