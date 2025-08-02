const express = require("express");
const Order = require("../models/OrderModel");
const { verifyToken } = require("../middleware/authMiddleware");

const router = express.Router();

// Place an order (Protected Route)
router.post("/place-order", verifyToken, async (req, res) => {
  const { items } = req.body;

  if (!items.length) return res.status(400).json({ message: "Cart is empty!" });

  try {
    const newOrder = new Order({ userId: req.userId, items });
    await newOrder.save();
    res.json({ message: "Order placed successfully!", order: newOrder });
  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
});

// Get user orders (Protected Route)
router.get("/my-orders", verifyToken, async (req, res) => {
  try {
    const orders = await Order.find({ userId: req.userId });
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
});

// Get all orders (Admin Only)
router.get("/all-orders", verifyToken, async (req, res) => {
  try {
    if (req.userRole !== "admin") return res.status(403).json({ message: "Access denied!" });

    const orders = await Order.find();
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
});

module.exports = router;