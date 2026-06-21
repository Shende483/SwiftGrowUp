require('dotenv').config();

const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

console.log("MONGO_URI Loaded:", process.env.MONGODB_URI ? "✅ YES" : "❌ NO");

// MongoDB Connection
mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log("✅ MongoDB Connected Successfully"))
  .catch(err => console.log("❌ MongoDB Error:", err));

// Product Schema
const productSchema = new mongoose.Schema({
  name: { type: String, required: true },
  category: { type: String, required: true },
  price: { type: Number, required: true },
  mrp: Number,
  image: String,
  description: String,
  inStock: { type: Boolean, default: true }
});

const Product = mongoose.model('Product', productSchema);

// Routes
app.get('/', (req, res) => res.send("🚀 SwiftGrowUp Backend Running"));

app.get('/api/products', async (req, res) => {
  try {
    const products = await Product.find();
    res.json(products);
  } catch (err) {
    res.status(500).json({ error: "Server Error" });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Backend Server Running on http://localhost:${PORT}`);
});