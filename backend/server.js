const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const dotenv = require("dotenv");

dotenv.config(); // Load environment variables


const orderRoutes = require("./routes/OrderRoutes");
const productRoutes = require("./routes/productRoutes");
const authRoutes = require("./routes/AuthRoutes");

const app = express();
app.use(express.json());
app.use(cors());

// Connect to MongoDB Atlas
mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log("MongoDB Atlas connected successfully"))
.catch((error) => console.error("MongoDB connection error:", error));

// API Routes

app.use("/api/orders", orderRoutes);
app.use("/api", productRoutes);
app.use("/api", authRoutes);
app.get("/", (req, res) => {
  res.send("E-Commerce API is running...");
});

// Start Server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));