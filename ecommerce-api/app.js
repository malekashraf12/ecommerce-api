const express = require("express");
const dotenv = require("dotenv");
const errorHandler = require("./middleware/errorHandler");
const connectDB = require("./db/connectDB");
const categoryRoutes = require("./routes/categoryRoutes");
const productRoutes = require("./routes/productRoutes");
const cartRoutes = require("./routes/cartRoutes");
const orderRoutes = require("./routes/orderRoutes");

dotenv.config();

console.log(process.env.MONGO_URI);

connectDB();

const app = express();

app.use(express.json());

app.use("/api/categories", categoryRoutes);
app.use("/api/products", productRoutes);
app.use("/api/cart", cartRoutes);
app.use("/api/orders", orderRoutes);

app.get("/", (req, res) => {
  res.status(200).json({
    status: "success",
    message: "Welcome to E-Commerce API 🚀",
  });
});

app.get("/api", (req, res) => {
  res.status(200).json({
    status: "success",
    message: "API Working Successfully ✅",
  });

});
app.get("/", (req, res) => {
  res.status(200).json({
    status: "success",
    message: "E-Commerce API is Running 🚀",
  });
});

const PORT = process.env.PORT || 5000;

app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});