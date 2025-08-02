const mongoose = require("mongoose");
const Product = require("./models/productModel");
require("dotenv").config();

const connectDB = async () => {
  await mongoose.connect(process.env.MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  });
  console.log("✅ MongoDB Connected!");
};

const seedProducts = async () => {
  await connectDB();
  await Product.insertMany([
    {
      name: "Gaming Keyboard",
      price: 49.99,
      description: "Mechanical keyboard with RGB lighting.",
      imageUrl: "https://example.com/keyboard.jpghttps://www.bing.com/images/search?q=wireless+mouse+images+for+website&id=7BCBA053B7F2882F75DE23B5244E1E196788E3E5&FORM=IACFIR"
    },
    {
      name: "Laptop Stand",
      price: 29.99,
      description: "Adjustable aluminum laptop stand for better ergonomics.",
      imageUrl: "https://example.com/stand.jpg"
    }
  ]);
  console.log("✅ Sample Products Inserted!");
  mongoose.connection.close();
};

seedProducts();