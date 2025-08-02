const express = require("express");
const router = express.Router();
const Product = require("../models/productModel");

// Get all products
router.get("/products", async (req, res) => {
  try {
    const products = await Product.find();
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
});

module.exports = router;