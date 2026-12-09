 const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

// 🔗 MongoDB connection
mongoose.connect("mongodb://127.0.0.1:27017/nardisShop")
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.log("MongoDB error:", err));

// 📦 Order Schema
const OrderSchema = new mongoose.Schema({
  name: String,
  phone: String,
  product: String,
  qty: String,
  city: String,
  notes: String,
  date: { type: Date, default: Date.now }
});

const Order = mongoose.model("Order", OrderSchema);

// 🟢 Save order
app.post("/order", async (req, res) => {
  try {
    const newOrder = new Order(req.body);
    await newOrder.save();
    res.json({ message: "Order saved successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 🔵 Get all orders (Admin panel)
app.get("/orders", async (req, res) => {
  const orders = await Order.find();
  res.json(orders);
});

// 🌐 Start server
app.listen(3000, () => {
  console.log("Server running on port 3000");
});